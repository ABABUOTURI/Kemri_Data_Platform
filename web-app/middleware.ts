import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { canAccessRoute } from '@/lib/permissions'

const PUBLIC_PATHS = ['/auth/login', '/auth/forgot-password', '/auth/reset-password', '/login', '/unauthorized']

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (
    PUBLIC_PATHS.some((path) => pathname.startsWith(path)) ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon')
  ) {
    return NextResponse.next()
  }

  const isAuthenticated = req.cookies.get('kemri_auth')?.value
  if (!isAuthenticated) {
    const loginUrl = req.nextUrl.clone()
    loginUrl.pathname = '/auth/login'
    return NextResponse.redirect(loginUrl)
  }

  const role = req.cookies.get('kemri_role')?.value
  if (!canAccessRoute(role, pathname)) {
    const unauthorizedUrl = req.nextUrl.clone()
    unauthorizedUrl.pathname = '/unauthorized'
    return NextResponse.redirect(unauthorizedUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|.*\\..*).*)'],
}
