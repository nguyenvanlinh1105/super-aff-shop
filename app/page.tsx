import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LandingPage } from "@/components/marketing/LandingPage";
import { safeJsonLdString } from "@/lib/jsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const activeRule = await prisma.commissionRule.findFirst({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });
  const rate = activeRule?.customerRate != null ? Number(activeRule.customerRate) : 80;

  return {
    title: `MeowBuy — Hoàn Tiền Đến ${rate}% Shopee, TikTok Shop & Lazada`,
    description: `Hoàn tiền đến ${rate}% hoa hồng khi mua sắm Shopee, Lazada & TikTok Shop. Dán link nhận hoàn tiền tự động vào ví MeowBuy, rút tiền từ 10.000đ về ngân hàng và MoMo.`,
    alternates: { canonical: "/" },
    keywords: [
      "MeowBuy",
      "meowbuy",
      "meowbuy site",
      "meowbuy.site",
      `hoàn tiền ${rate}%`,
      `hoàn tiền ${rate}% shopee`,
      `hoàn tiền shopee ${rate}%`,
      `hoàn tiền tiktok ${rate}%`,
      "hoàn tiền meowbuy",
      "hoàn tiền shopee",
      "hoàn tiền lazada",
      "hoàn tiền tiktok shop",
      "affiliate hoàn tiền",
    ],
    openGraph: {
      title: `MeowBuy — Hoàn Tiền Đến ${rate}% Shopee, TikTok Shop & Lazada`,
      description: `Nền tảng hoàn tiền affiliate uy tín hàng đầu cho Shopee, TikTok Shop và Lazada. Nhận lại đến ${rate}% hoa hồng, rút tiền từ 10.000đ về ngân hàng và MoMo.`,
      type: "website",
      locale: "vi_VN",
      url: "/",
      siteName: "MeowBuy",
      images: [
        {
          url: "/icon-512.png",
          width: 512,
          height: 512,
          alt: `MeowBuy - Hoàn Tiền Đến ${rate}% Shopee, Lazada & TikTok Shop`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `MeowBuy — Hoàn Tiền Đến ${rate}% Shopee, TikTok Shop & Lazada`,
      description: `Nền tảng hoàn tiền affiliate uy tín hàng đầu cho Shopee, TikTok Shop và Lazada. Nhận lại đến ${rate}% hoa hồng, rút tiền từ 10.000đ về ngân hàng và MoMo.`,
      images: ["/icon-512.png"],
    },
  };
}

function buildJsonLd(rate: number) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://meowbuy.site/#website",
        url: "https://meowbuy.site",
        name: "MeowBuy",
        alternateName: ["MeowBuy", "Meow Buy", "meowbuy.site"],
        description: `Nền tảng affiliate hoàn tiền đến ${rate}% cho Shopee, TikTok Shop và Lazada tại Việt Nam.`,
        inLanguage: "vi-VN",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://meowbuy.site/uu-dai?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://meowbuy.site/#organization",
        name: "MeowBuy",
        url: "https://meowbuy.site",
        logo: {
          "@type": "ImageObject",
          "@id": "https://meowbuy.site/#logo",
          url: "https://meowbuy.site/icon-512.png",
          contentUrl: "https://meowbuy.site/icon-512.png",
          caption: "MeowBuy",
          width: 512,
          height: 512,
        },
        image: "https://meowbuy.site/icon-512.png",
        sameAs: [
          "https://www.facebook.com/meowbuy.official",
          "https://www.tiktok.com/@meowbuy.official",
          "https://www.instagram.com/meowbuy.official",
          "https://youtube.com/@meowbuy.official",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "MeowBuy hoàn tiền bao nhiêu % khi mua Shopee, TikTok Shop?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `MeowBuy hoàn trả lên tới ${rate}% số tiền hoa hồng mà sàn Shopee, TikTok Shop hoặc Lazada chi trả cho đơn hàng của bạn trực tiếp về tài khoản ngân hàng hoặc ví MoMo.`,
            },
          },
          {
            "@type": "Question",
            name: "Hệ thống hoàn tiền MeowBuy hoạt động như thế nào?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Khi bạn dán link sản phẩm qua MeowBuy để mua hàng, sàn thương mại điện tử sẽ trả một khoản hoa hồng affiliate. MeowBuy hoàn trả lại đến ${rate}% khoản này cho bạn dưới dạng tiền hoàn vào ví.`,
            },
          },
          {
            "@type": "Question",
            name: "Rút tiền hoàn tối thiểu bao nhiêu?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mức rút tối thiểu chỉ từ 10.000đ. Bạn có thể nhận về tài khoản ngân hàng hoặc ví MoMo nhanh chóng sau khi đơn hàng được sàn đối soát thành công.",
            },
          },
          {
            "@type": "Question",
            name: "Sử dụng MeowBuy có mất phí không?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Hoàn toàn miễn phí 100% — không thu phí đăng ký, không thu phí tạo link hay chiết khấu phí rút tiền.",
            },
          },
          {
            "@type": "Question",
            name: "MeowBuy hỗ trợ những sàn thương mại điện tử nào?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `Hiện tại MeowBuy hỗ trợ hoàn tiền cho Shopee, TikTok Shop và Lazada với tỷ lệ hoàn tiền lên tới ${rate}% hoa hồng.`,
            },
          },
        ],
      },
    ],
  };
}

export default async function RootPage() {
  const session = await getSession();

  if (session) {
    redirect(session.role === "admin" ? "/admin" : "/app");
  }

  // Social proof thật trên trang chủ — dùng orderStatus: "approved" (tiền
  // đã về ví khách, hiển thị "💰 Tiền đã về" ở mọi nơi khác trong hệ thống)
  // chứ KHÔNG dùng payoutStatus: "paid" (đã chuyển khoản ngân hàng thật) —
  // toàn hệ thống hiện chưa có đơn nào payoutStatus=paid nên dùng field đó
  // sẽ luôn hiện 0đ, sai lệch với số tiền khách thực sự đã nhận vào ví.
  const [approvedSumAgg, distinctApprovedCustomers, activeRule] = await Promise.all([
    prisma.order.aggregate({
      where: { orderStatus: "approved" },
      _sum: { customerRewardAmount: true },
    }),
    prisma.order.findMany({
      where: { orderStatus: "approved" },
      distinct: ["customerId"],
      select: { customerId: true },
    }),
    prisma.commissionRule.findFirst({
      where: { active: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  const totalPaidOut = Number(approvedSumAgg._sum.customerRewardAmount ?? 0);
  const totalCustomers = distinctApprovedCustomers.length;
  const customerRate = activeRule?.customerRate != null ? Number(activeRule.customerRate) : 80;
  const taxRate = activeRule?.taxRate != null ? Number(activeRule.taxRate) : 10.98;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdString(buildJsonLd(customerRate)) }}
      />
      <LandingPage
        totalPaidOut={totalPaidOut}
        totalCustomers={totalCustomers}
        customerRate={customerRate}
        taxRate={taxRate}
      />
    </>
  );
}
