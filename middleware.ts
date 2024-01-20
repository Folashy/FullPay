import { NextRequest, NextResponse } from "next/server";
import { APP_TOKENS } from "./app/utils/constants";

export function middleware(request: NextRequest) {
    // let cookie = request.cookies.get("nextjs")?.value;
  const userPaths = [
    "/dashboard",
    "/dashboard/airtime",
    "//dashboard/airtime",
    "/dashboard/data",
    "/dashboard/education",
    "/dashboard/electricity",
    "/dashboard/fund-wallet",
    "/dashboard/referral",
    "/dashboard/tv",
  ];

  const publicPaths = [
    "/",
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
    "/privacy-policy",
  ];

  const isAuthenticated = request.cookies.has(APP_TOKENS.ACCESS_TOKEN);
  const nextUrl = request.nextUrl;

  // if not isAuthenticated, only allow visiting public paths
  if (!isAuthenticated && !publicPaths.includes(nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

    if (userPaths.some((path) => nextUrl.pathname.startsWith(path))) {
      // if (apiClientPaths.includes(nextUrl.pathname)) {
      return NextResponse.rewrite(new URL(nextUrl.pathname, request.url));
    } else {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }



export const config = {
  matcher: [
    // Match all request paths except for the ones starting with dashboard
    '/dashboard/:id*',
],
};