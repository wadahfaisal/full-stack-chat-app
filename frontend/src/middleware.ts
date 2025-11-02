import { NextRequest, NextResponse } from "next/server";

// const publicRoutes = ["/"];
// const protectedRoutes = [
//   "/dashboard",
//   "/dashboard/add-friend",
//   "/dashboard/chat/*",
//   "/dashboard/friend-requests",
// ];

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const path = request.nextUrl.pathname;

  console.log({
    path,
    token,
  });
  //   const isProtectedRoute = protectedRoutes.includes(path);
  //   const isPublicRoute = publicRoutes.includes(path);

  if (!token) {
    if (path !== "/login") {
      const loginUrl = new URL("/login", request.nextUrl);
      return NextResponse.redirect(loginUrl);
    }
    // if (path === "/") {
    //   const loginUrl = new URL("/login", request.url);
    //   return NextResponse.redirect(loginUrl);
    // }

    // if ( path.startsWith("/dashboard")) {
    //   const loginUrl = new URL("/login", request.url);
    //   return NextResponse.redirect(loginUrl);
    // }
  }

  if (token) {
    // if (user && isPublicRoute) {
    //   const dashbaordUrl = new URL("/dashboard", request.nextUrl);
    //   return NextResponse.redirect(dashbaordUrl);
    // }

    if (path === "/login") {
      const dashbaordUrl = new URL("/dashboard", request.url);
      return NextResponse.redirect(dashbaordUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/dashboard/:path*", "/"],
};
