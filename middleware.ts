import { NextRequest, NextResponse } from "next/server";
import {
  ACCESS_TOKEN_COOKIE,
  REFRESH_TOKEN_COOKIE,
  ACCESS_TOKEN_TTL_SECONDS,
  REFRESH_TOKEN_TTL_SECONDS,
  createAccessToken,
  createRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
} from "./lib/session";

export const config = {
  matcher: ["/admin/:path*", "/app/:path*", "/register", "/login", "/"],
};

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;

  let session = await verifyAccessToken(req.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
  let refreshedAccessToken: string | null = null;
  let refreshedRefreshToken: string | null = null;

  // Access token hết hạn nhưng refresh token còn hiệu lực — tự cấp lại access
  // token mới ngay tại request này, đồng thời đưa vào request.headers để các
  // Server Component render sau middleware đọc được session mới ngay lập tức.
  if (!session) {
    const refreshPayload = await verifyRefreshToken(req.cookies.get(REFRESH_TOKEN_COOKIE)?.value);
    if (refreshPayload) {
      session = refreshPayload;
      refreshedAccessToken = await createAccessToken(refreshPayload);
      refreshedRefreshToken = await createRefreshToken(refreshPayload);
      req.cookies.set(ACCESS_TOKEN_COOKIE, refreshedAccessToken);
      req.cookies.set(REFRESH_TOKEN_COOKIE, refreshedRefreshToken);
    }
  }

  let response = NextResponse.next({ request: { headers: req.headers } });
  const refCode = searchParams.get("ref");

  const loginUrl = new URL("/login", req.url);
  loginUrl.searchParams.set("next", pathname);

  if (pathname.startsWith("/admin") || pathname.startsWith("/app")) {
    if (!session) {
      response = NextResponse.redirect(loginUrl);
    } else if (pathname.startsWith("/admin") && session.role !== "admin") {
      response = NextResponse.redirect(new URL("/app", req.url));
    }
  }

  // Nếu đã đăng nhập mà truy cập /login hoặc /register thì tự động chuyển vào đúng role
  if (session && (pathname === "/login" || pathname === "/register")) {
    const next = searchParams.get("next");
    if (session.role === "admin") {
      const destination = next && (next.startsWith("/admin") || next.startsWith("/app")) ? next : "/admin";
      response = NextResponse.redirect(new URL(destination, req.url));
    } else {
      const destination = next && next.startsWith("/app") ? next : "/app";
      response = NextResponse.redirect(new URL(destination, req.url));
    }
  }

  // Dựa theo giao thức THỰC của request (x-forwarded-proto do Nginx set),
  // không ép cứng theo NODE_ENV — tránh cookie bị trình duyệt âm thầm từ
  // chối lưu khi domain chưa có SSL.
  const isHttps = (req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "")) === "https";

  if (refreshedAccessToken) {
    response.cookies.set(ACCESS_TOKEN_COOKIE, refreshedAccessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: ACCESS_TOKEN_TTL_SECONDS,
    });
  }

  if (refreshedRefreshToken) {
    response.cookies.set(REFRESH_TOKEN_COOKIE, refreshedRefreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: REFRESH_TOKEN_TTL_SECONDS,
    });
  }

  // Set referral cookie if present on any route matched
  if (refCode) {
    response.cookies.set("ref_code", refCode, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }

  return response;
}
