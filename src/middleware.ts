import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    if (!token) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    const role = token.role as string;

    // Cashiers are strictly redirected to POS
    if (role === 'Cashier' && path.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/pos', req.url));
    }

    // Example of preventing other roles from POS if we wanted to
    // if (role !== 'Cashier' && role !== 'Owner/Admin' && path.startsWith('/pos')) {
    //   return NextResponse.redirect(new URL('/dashboard', req.url));
    // }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  // Protect the dashboard and pos routes
  matcher: ['/dashboard/:path*', '/pos/:path*'],
};
