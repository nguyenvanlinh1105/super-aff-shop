import { Prisma } from "@prisma/client";
import { prisma } from "./prisma";

export type CommissionSplit = {
  customerRewardAmount: Prisma.Decimal;
  systemProfitAmount: Prisma.Decimal;
  customerRate: Prisma.Decimal;
  systemRate: Prisma.Decimal;
};

// Shopee bao "Hoàn thành" ngay khi đơn giao xong, nhưng hoa hồng thực tế còn
// nằm trong thời gian đối soát của Shopee — chỉ chắc chắn nhận được sau
// khoảng thời gian này kể từ ngày hoàn thành. Trước mốc này đơn ở trạng thái
// "processing" (đang đối soát), chưa tính là "tiền đã về" và chưa cho rút.
export const SETTLEMENT_DAYS = 15;

export function isSettlementReady(completedAt: Date | null | undefined, referenceDate: Date = new Date()): boolean {
  if (!completedAt) return false;
  const readyAt = new Date(completedAt);
  readyAt.setDate(readyAt.getDate() + SETTLEMENT_DAYS);
  return referenceDate.getTime() >= readyAt.getTime();
}

const DEFAULT_TAX_RATE = new Prisma.Decimal(10.98);

export const MEMBERSHIP_TIERS = [
  { id: "bronze", name: "Đồng", minOrders: 0, rate: 80 },
  { id: "silver", name: "Bạc", minOrders: 10, rate: 80 },
  { id: "gold", name: "Vàng", minOrders: 20, rate: 80 },
];

export function getCustomerTierRate(approvedOrdersCount?: number, ruleCustomerRate?: Prisma.Decimal | number | null): Prisma.Decimal {
  // Giá trị thật cài đặt ở admin, code mặc định là 80%
  if (ruleCustomerRate != null) {
    return new Prisma.Decimal(ruleCustomerRate);
  }
  return new Prisma.Decimal(80);
}

export async function getActiveCommissionRule() {
  return prisma.commissionRule.findFirst({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });
}

/**
 * Trước khi chia tỷ lệ cho khách/hệ thống, phải trừ thuế thu nhập (mặc định 10.98%) trên hoa
 * hồng gộp. Khách hàng sẽ nhận số tiền chia theo customerRateOverride (động theo hạng),
 * nếu không truyền sẽ lấy default từ rule (dự phòng). Hệ thống giữ phần còn lại.
 */
export function splitCommission(
  commissionAmount: Prisma.Decimal | number,
  rule?: { taxRate?: Prisma.Decimal | null; customerRate: Prisma.Decimal; systemRate: Prisma.Decimal } | null,
  customerRateOverride?: Prisma.Decimal
): CommissionSplit {
  const amount = new Prisma.Decimal(commissionAmount);
  const taxRate = rule?.taxRate != null ? new Prisma.Decimal(rule.taxRate) : DEFAULT_TAX_RATE;
  
  // Ưu tiên rate động theo hạng của khách, nếu không truyền mới fallback về rule (mặc định luôn 80%)
  const customerRate = customerRateOverride ?? (rule ? new Prisma.Decimal(rule.customerRate) : new Prisma.Decimal(80));

  const afterTaxAmount = amount.mul(new Prisma.Decimal(100).sub(taxRate)).div(100);
  const customerRewardAmount = afterTaxAmount.mul(customerRate).div(100);
  const systemProfitAmount = afterTaxAmount.sub(customerRewardAmount);

  // systemRate thực tế là phần còn lại sau khi chia cho khách
  const actualSystemRate = new Prisma.Decimal(100).sub(customerRate);

  return { customerRewardAmount, systemProfitAmount, customerRate, systemRate: actualSystemRate };
}

/**
 * Chia hoa hồng sau thuế theo trạng thái gắn khách của đơn hàng:
 * - Đơn đã map khách (`hasCustomer = true`): chia theo tỷ lệ khách (mặc định 80%) và phần hệ thống giữ (20%).
 * - Đơn CHƯA map khách (`hasCustomer = false`): khách nhận 0đ, Admin/hệ thống giữ 100% hoa hồng sau thuế.
 */
export function splitCommissionForOrder(
  commissionAmount: Prisma.Decimal | number,
  rule?: { taxRate?: Prisma.Decimal | null; customerRate: Prisma.Decimal; systemRate: Prisma.Decimal } | null,
  options?: { hasCustomer?: boolean; customerRateOverride?: Prisma.Decimal }
): CommissionSplit {
  const hasCustomer = options?.hasCustomer ?? true;
  if (!hasCustomer) {
    return splitCommission(commissionAmount, rule, new Prisma.Decimal(0));
  }
  return splitCommission(commissionAmount, rule, options?.customerRateOverride);
}

/**
 * Kiểm tra một mốc thời gian (ngày đơn hàng thực sự phát sinh) có còn nằm
 * trong hạn hoa hồng giới thiệu (N tháng kể từ khi F1 đăng ký) hay không.
 * Dùng cộng tháng "an toàn" (clamp về ngày cuối tháng đích) để tránh lỗi
 * tràn ngày của Date.setMonth thô — vd 31/8 + 6 tháng phải là 28/2 (hoặc
 * 29/2 năm nhuận), không phải bị tràn thành 2-3/3.
 */
export function isWithinReferralWindow(
  customerCreatedAt: Date,
  validMonths: number,
  referenceDate: Date
): boolean {
  const start = new Date(customerCreatedAt);
  const targetMonthIndex = start.getMonth() + validMonths;
  const daysInTargetMonth = new Date(start.getFullYear(), targetMonthIndex + 1, 0).getDate();

  const expirationDate = new Date(start);
  expirationDate.setDate(1);
  expirationDate.setMonth(targetMonthIndex);
  expirationDate.setDate(Math.min(start.getDate(), daysInTargetMonth));

  return referenceDate.getTime() <= expirationDate.getTime();
}

export const PARTNER_RATE_PRESETS = [
  { value: 0.03, percent: 3, label: "3%" },
  { value: 0.05, percent: 5, label: "5%" },
  { value: 0.07, percent: 7, label: "7%" },
  { value: 0.10, percent: 10, label: "10%" },
] as const;

/**
 * Tra cứu tỷ lệ hoa hồng đối tác hiệu lực tại thời điểm đơn hàng phát sinh (referenceDate).
 * Bảo đảm tính toàn vẹn lịch sử (Temporal Point-in-Time rate resolution):
 * - Đơn phát sinh ở giai đoạn nào sẽ hưởng đúng % của giai đoạn đó.
 * - Ví dụ: 01/10-01/11 là 7%, 01/11-01/12 là 10% -> đơn tháng 10 vẫn nhận đúng 7%, không bị ghi đè.
 * - Nếu đối tác chưa cấu hình khoảng riêng hoặc nằm ngoài các khoảng, fallback về tỷ lệ mặc định.
 */
export async function getEffectivePartnerRate(
  partnerCustomerId: string,
  referenceDate: Date = new Date(),
  fallbackRate: Prisma.Decimal | number = new Prisma.Decimal(0.05)
): Promise<Prisma.Decimal> {
  const fallback = typeof fallbackRate === "number" ? new Prisma.Decimal(fallbackRate) : fallbackRate;

  try {
    const period = await prisma.partnerRatePeriod.findFirst({
      where: {
        customerId: partnerCustomerId,
        startsAt: { lte: referenceDate },
        OR: [
          { endsAt: null },
          { endsAt: { gte: referenceDate } },
        ],
      },
      orderBy: { startsAt: "desc" },
    });

    if (period) {
      return new Prisma.Decimal(period.rate);
    }
  } catch (error) {
    console.error("Lỗi khi tra cứu partnerRatePeriod:", error);
  }

  return fallback;
}

/**
 * Tự động phát hiện và sửa chữa các đơn hàng import trong DB bị nhân 1.000 lần hoa hồng
 * (do lỗi dấu chấm thập phân đối với các đơn có hoa hồng < 1.000đ như 932.275 -> 932275).
 * Chỉ áp dụng cho các đơn chưa thanh toán (payoutStatus !== "paid") có commissionAmount > orderAmount.
 */
export async function healInflatedImportedOrders(): Promise<number> {
  try {
    const candidates = await prisma.order.findMany({
      where: {
        sourceType: "import",
        payoutStatus: { not: "paid" },
      },
      select: {
        id: true,
        platformId: true,
        orderExternalId: true,
        customerId: true,
        orderAmount: true,
        commissionAmount: true,
        grossCommissionAmount: true,
        netCommissionAmount: true,
        referralBonusDeducted: true,
      },
    });

    const inflated = candidates.filter((o) => {
      const orderAmt = Number(o.orderAmount ?? 0);
      const commAmt = Number(o.commissionAmount ?? 0);
      const grossAmt = Number(o.grossCommissionAmount ?? 0);
      if (orderAmt <= 0) return false;
      return (
        (commAmt > orderAmt && commAmt / 1000 <= orderAmt) ||
        (grossAmt > orderAmt && grossAmt / 1000 <= orderAmt)
      );
    });

    if (inflated.length === 0) return 0;

    const rule = await getActiveCommissionRule();
    let healedCount = 0;

    for (const o of inflated) {
      const orderAmt = new Prisma.Decimal(o.orderAmount ?? 0);
      let commAmt = new Prisma.Decimal(o.commissionAmount ?? 0);
      let grossAmt = new Prisma.Decimal(o.grossCommissionAmount ?? 0);
      let netAmt = new Prisma.Decimal(o.netCommissionAmount ?? 0);

      if (commAmt.gt(orderAmt) && commAmt.div(1000).lte(orderAmt)) {
        commAmt = commAmt.div(1000);
      }
      if (grossAmt.gt(orderAmt) && grossAmt.div(1000).lte(orderAmt)) {
        grossAmt = grossAmt.div(1000);
      }
      if (netAmt.gt(orderAmt) && netAmt.div(1000).lte(orderAmt)) {
        netAmt = netAmt.div(1000);
      }

      const split = splitCommissionForOrder(commAmt, rule, {
        hasCustomer: Boolean(o.customerId),
      });
      let systemProfit = split.systemProfitAmount;
      let refDeducted = o.referralBonusDeducted ? new Prisma.Decimal(o.referralBonusDeducted) : null;

      if (refDeducted && refDeducted.gt(split.systemProfitAmount)) {
        refDeducted = refDeducted.div(1000).toDecimalPlaces(0);
        systemProfit = split.systemProfitAmount.sub(refDeducted);
      }

      await prisma.order.update({
        where: { id: o.id },
        data: {
          commissionAmount: commAmt,
          grossCommissionAmount: grossAmt,
          netCommissionAmount: netAmt,
          customerRewardAmount: split.customerRewardAmount,
          systemProfitAmount: systemProfit,
          ...(refDeducted !== null ? { referralBonusDeducted: refDeducted } : {}),
        },
      });

      if (refDeducted !== null) {
        const refOrder = await prisma.order.findUnique({
          where: {
            platformId_orderExternalId: {
              platformId: o.platformId,
              orderExternalId: `REF-${o.orderExternalId}`,
            },
          },
        });
        if (refOrder && refOrder.payoutStatus !== "paid") {
          await prisma.order.update({
            where: { id: refOrder.id },
            data: { customerRewardAmount: refDeducted },
          });
        }
      }

      healedCount++;
    }

    return healedCount;
  } catch (err) {
    console.error("[healInflatedImportedOrders] Error:", err);
    return 0;
  }
}

/**
 * Tự động đồng bộ các đơn hàng chưa map khách (`customerId = null`) trong DB:
 * Nếu đơn chưa gắn cho khách nào mà vẫn đang chia `customerRewardAmount > 0`,
 * chuyển toàn bộ 100% hoa hồng sau thuế về `systemProfitAmount` và đặt `customerRewardAmount = 0`.
 */
export async function healUnmappedOrdersCommission(): Promise<number> {
  try {
    const candidates = await prisma.order.findMany({
      where: {
        customerId: null,
        payoutStatus: { not: "paid" },
        sourceType: { notIn: ["referral", "clawback"] },
        orderStatus: { notIn: ["cancelled", "rejected", "clawback"] },
        customerRewardAmount: { gt: 0 },
      },
      select: {
        id: true,
        commissionAmount: true,
        customerRewardAmount: true,
        systemProfitAmount: true,
      },
    });

    if (candidates.length === 0) return 0;

    const rule = await getActiveCommissionRule();
    let healedCount = 0;

    for (const o of candidates) {
      const commAmt = new Prisma.Decimal(o.commissionAmount ?? 0);
      const split = splitCommissionForOrder(commAmt, rule, { hasCustomer: false });
      const fallbackTotal = new Prisma.Decimal(o.customerRewardAmount ?? 0).add(
        new Prisma.Decimal(o.systemProfitAmount ?? 0)
      );
      const retainedAmount = commAmt.gt(0) ? split.systemProfitAmount : fallbackTotal;

      await prisma.order.update({
        where: { id: o.id },
        data: {
          customerRewardAmount: new Prisma.Decimal(0),
          systemProfitAmount: retainedAmount,
        },
      });
      healedCount++;
    }

    return healedCount;
  } catch (err) {
    console.error("[healUnmappedOrdersCommission] Error:", err);
    return 0;
  }
}

