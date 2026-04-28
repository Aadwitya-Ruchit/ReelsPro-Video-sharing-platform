import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

function proxy() {
  return NextResponse.next();
}

export default withAuth(proxy, {
  callbacks: {
    authorized: ({ token, req }) => {
      const { pathname } = req.nextUrl;

      // Allow auth-related routes
      if (
        pathname.startsWith("/api/auth") ||
        pathname === "/login" ||
        pathname === "/register"
      ) {
        return true;
      }

      // Public routes
      if (pathname === "/" || pathname.startsWith("/api/videos")) {
        return true;
      }

      // Everything else needs login
      return !!token;
    },
  },
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};