"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ChristmasTreeSvg,
  TetBlossomBranchSvg,
  FestiveTopSwag,
} from "./FestiveArtwork";

type ParticleKind =
  | "snow-dot"
  | "snowflake"
  | "flower-dao"
  | "flower-mai"
  | "petal"
  | "sparkle";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: ParticleKind;
  angle: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  twinkleSpeed: number;
  depth: number;
}

function createParticle(width: number, height: number, randomY: boolean): Particle {
  const r = Math.random();
  let kind: ParticleKind = "snow-dot";
  if (r < 0.36) kind = "snow-dot";
  else if (r < 0.62) kind = "snowflake";
  else if (r < 0.76) kind = "flower-dao";
  else if (r < 0.88) kind = "flower-mai";
  else if (r < 0.94) kind = "petal";
  else kind = "sparkle";

  const isMobile = width < 768;
  const depth = 0.65 + Math.random() * 0.75; // tạo chiều sâu 3D nhẹ

  const baseSize =
    kind === "snow-dot"
      ? (isMobile ? 2.6 : 3.2) + Math.random() * 3.4
      : kind === "snowflake"
        ? (isMobile ? 6.5 : 8) + Math.random() * 6.5
        : kind === "flower-dao" || kind === "flower-mai"
          ? (isMobile ? 5.5 : 6.8) + Math.random() * 4.5
          : kind === "petal"
            ? (isMobile ? 4.8 : 5.8) + Math.random() * 3.5
            : 4 + Math.random() * 3.8;

  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -24 - Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.28 * depth,
    vy:
      (kind === "sparkle" ? 0.35 + Math.random() * 0.4 : 0.65 + Math.random() * 0.95) *
      depth,
    size: baseSize * (0.85 + depth * 0.2),
    alpha:
      kind === "snow-dot"
        ? 0.58 + Math.random() * 0.32
        : kind === "snowflake"
          ? 0.62 + Math.random() * 0.32
          : 0.58 + Math.random() * 0.32,
    kind,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.022,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: (0.35 + Math.random() * 0.55) * depth,
    twinkleSpeed: 0.025 + Math.random() * 0.035,
    depth,
  };
}

/** Bông tuyết 6 nhánh có nhánh phụ, có viền băng xanh nhạt để nổi rõ trên nền trắng */
function drawBranchedSnowflake(ctx: CanvasRenderingContext2D, r: number) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const drawArms = () => {
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      ctx.moveTo(0, 0);
      ctx.lineTo(cos * r, sin * r);

      // Nhánh V ở 62% chiều dài cánh tuyết
      const bx = cos * r * 0.62;
      const by = sin * r * 0.62;
      const branchLen = r * 0.32;
      const leftA = a - Math.PI / 4;
      const rightA = a + Math.PI / 4;
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(leftA) * branchLen, by + Math.sin(leftA) * branchLen);
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + Math.cos(rightA) * branchLen, by + Math.sin(rightA) * branchLen);
    }
    ctx.stroke();
  };

  // Viền xanh băng mềm giúp tuyết hiện rõ trên nền trắng
  ctx.strokeStyle = "rgba(96, 165, 250, 0.58)";
  ctx.lineWidth = Math.max(1.8, r * 0.24);
  drawArms();

  // Lõi trắng tuyết sáng ở trên
  ctx.strokeStyle = "rgba(255, 255, 255, 0.96)";
  ctx.lineWidth = Math.max(1.0, r * 0.13);
  drawArms();
}

/** Bông Hoa Đào / Hoa Mai 5 cánh Tết */
function drawFivePetalFlower(
  ctx: CanvasRenderingContext2D,
  r: number,
  petalColor: string,
  edgeColor: string,
  centerColor: string
) {
  const petalR = r * 0.44;
  const dist = r * 0.52;

  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const px = Math.cos(a) * dist;
    const py = Math.sin(a) * dist;
    ctx.beginPath();
    ctx.arc(px, py, petalR, 0, Math.PI * 2);
    ctx.fillStyle = petalColor;
    ctx.fill();
    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = centerColor;
  ctx.fill();
}

function drawBlossomPetal(ctx: CanvasRenderingContext2D, r: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.9);
  ctx.bezierCurveTo(r * 0.8, -r * 0.65, r * 0.85, r * 0.45, 0, r * 0.9);
  ctx.bezierCurveTo(-r * 0.85, r * 0.45, -r * 0.8, -r * 0.65, 0, -r * 0.9);
  ctx.fill();
}

function drawSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fill();
}

/**
 * Hệ thống hiệu ứng nền lễ hội Giáng Sinh & Tết (Noel + Tết) cho toàn bộ trang User & Trang chủ.
 * - Hoàn toàn `pointer-events-none`, không ảnh hưởng click, cuộn hay nhập liệu.
 * - Tự động tắt ở `/admin/*` và `/go/*`.
 * - Tối ưu 60fps bằng Canvas + CSS transform, tự tạm dừng khi ẩn tab và tôn trọng `prefers-reduced-motion`.
 */
export function FestiveAmbientEffect() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  const isExcluded =
    !pathname || pathname.startsWith("/admin") || pathname.startsWith("/go");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || isExcluded) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const targetCount = () => (width < 768 ? 36 : width < 1280 ? 54 : 72);
    const particles: Particle[] = Array.from({ length: targetCount() }, () =>
      createParticle(width, height, true)
    );

    const handleResize = () => {
      resize();
      const desired = targetCount();
      while (particles.length < desired) {
        particles.push(createParticle(width, height, true));
      }
      if (particles.length > desired) {
        particles.length = desired;
      }
    };

    window.addEventListener("resize", handleResize);

    let rafId = 0;
    let frame = 0;
    let paused = document.visibilityState === "hidden";

    const handleVisibility = () => {
      paused = document.visibilityState === "hidden";
      if (!paused && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const tick = () => {
      if (paused) {
        rafId = 0;
        return;
      }

      frame += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += 0.02;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 26 || p.x < -36 || p.x > width + 36) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        const twinkle =
          p.kind === "sparkle"
            ? 0.45 + 0.55 * Math.abs(Math.sin(frame * p.twinkleSpeed + p.swayPhase))
            : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha * twinkle;

        if (p.kind === "snow-dot") {
          // Hạt tuyết tròn viền băng xanh nhẹ để thấy rõ trên nền trắng
          const r = p.size * 1.5;
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
          grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          grad.addColorStop(0.5, "rgba(186, 230, 253, 0.82)");
          grad.addColorStop(1, "rgba(125, 211, 252, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "snowflake") {
          drawBranchedSnowflake(ctx, p.size);
        } else if (p.kind === "flower-dao") {
          drawFivePetalFlower(ctx, p.size, "#FF9EBB", "#FF6D9E", "#E11D48");
        } else if (p.kind === "flower-mai") {
          drawFivePetalFlower(ctx, p.size, "#FDE047", "#F59E0B", "#EA580C");
        } else if (p.kind === "petal") {
          drawBlossomPetal(ctx, p.size, "#FF8AAF");
        } else {
          ctx.fillStyle = "#FBBF24";
          ctx.shadowColor = "rgba(245, 158, 11, 0.7)";
          ctx.shadowBlur = 7;
          drawSparkle(ctx, p.size * 1.35);
        }

        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!paused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [mounted, isExcluded]);

  if (!mounted || isExcluded) return null;

  const isCustomerApp = pathname === "/app" || pathname.startsWith("/app/");
  const isAuthPage =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname === "/reset-password";
  const isHomePage = pathname === "/";

  const swagTopClass = isAuthPage
    ? "top-0"
    : isCustomerApp
      ? "top-[56px] md:top-[100px]"
      : "top-[62px]";

  const treeBottomClass = isCustomerApp ? "bottom-[64px] md:bottom-0" : "bottom-1 md:bottom-0";

  return (
    <>
      {/* 1. Lớp nền trang trí cố định dưới Header & Modals */}
      <div
        className="fixed inset-0 pointer-events-none select-none overflow-hidden z-[28]"
        aria-hidden="true"
      >
        {/* Hào quang Noel & Tết ấm áp cực nhẹ ở 2 góc */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-sky-200/25 blur-3xl" />
        <div className="absolute -top-20 -right-24 w-80 h-80 rounded-full bg-amber-200/25 blur-3xl" />

        {/* Dải dây thông Noel, Đèn tiên & Đèn lồng Tết vắt ngang mép trên (trên trang chủ đã có HeroFestiveBackdrop nên không lặp lại ở đầu trang) */}
        {!isHomePage && (
          <div className={`fixed left-0 right-0 ${swagTopClass} opacity-95 z-[32]`}>
            <FestiveTopSwag hideLeftOrnament={isAuthPage} idPrefix="global-swag" />
          </div>
        )}

        {/* Cây thông Noel góc dưới trái (to & rõ hơn trên cả Mobile & PC) */}
        <div
          className={`fixed left-0 sm:left-2 xl:left-4 ${treeBottomClass} w-[114px] sm:w-[144px] md:w-[164px] xl:w-[216px] 2xl:w-[246px] ${
            isHomePage
              ? "opacity-[0.42] md:opacity-0 xl:opacity-[0.95]"
              : "opacity-[0.42] md:opacity-[0.65] xl:opacity-[0.95]"
          } z-[25] transition-opacity`}
        >
          <ChristmasTreeSvg idPrefix="global-corner-tree" className="w-full h-auto drop-shadow-md" />
        </div>

        {/* Cành Đào/Mai Tết & Đèn lồng góc phải (màn rộng PC, nằm trên nút hỗ trợ nổi) */}
        {!isHomePage && (
          <div className="hidden xl:block fixed right-2 bottom-24 w-[176px] 2xl:w-[204px] opacity-[0.92] z-[25]">
            <TetBlossomBranchSvg idPrefix="global-corner-tet" className="w-full h-auto drop-shadow-md" />
          </div>
        )}
      </div>

      {/* 2. Canvas tuyết rơi 6 cánh, hoa đào, hoa mai & sao lấp lánh 60fps trên toàn màn hình */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[42]"
        aria-hidden="true"
      />
    </>
  );
}
