import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

// Match all routes under /swipe and /dashboard, including root and nested subpaths
export const config = {
  matcher: [
    "/swipe",
    "/swipe/:path*",
    "/dashboard",
    "/dashboard/:path*",
  ],
};

// LIBRARIES USED: next-auth
