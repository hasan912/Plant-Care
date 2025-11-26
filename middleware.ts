import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow login and signup pages
  if (pathname === "/login" || pathname === "/signup") {
    return NextResponse.next()
  }

  // Protect dashboard and other routes - note: actual auth check happens client-side via useAuth
  if (pathname === "/dashboard" || pathname === "/plants" || pathname === "/stats") {
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
