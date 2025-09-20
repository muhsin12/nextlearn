import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose'

// Secret key for JWT verification (in production, use environment variable)
const JWT_SECRET = new TextEncoder().encode('your-secret-key-change-this-in-production')

export async function middleware(request) {
  const { pathname } = request.nextUrl
  const timestamp = new Date().toISOString()
  const userAgent = request.headers.get('user-agent') || 'Unknown'
  const ip = request.ip || request.headers.get('x-forwarded-for') || 'localhost'
  
  // Enhanced logging for all requests
  console.log('\n=== MIDDLEWARE DEBUG ===')
  console.log(`🕐 Time: ${timestamp}`)
  console.log(`📍 Method: ${request.method}`)
  console.log(`🛤️  Path: ${pathname}`)
  console.log(`🌐 IP: ${ip}`)
  console.log(`🖥️  User-Agent: ${userAgent.substring(0, 100)}...`)
  console.log(`🍪 Cookies: ${request.headers.get('cookie') || 'None'}`)
  
  // Skip middleware for static files and API routes we want to keep public
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api/auth') ||
    pathname.startsWith('/static') ||
    pathname === '/favicon.ico' ||
    pathname === '/login' ||
    pathname === '/register'
  ) {
    console.log('⏭️  Skipping middleware (public route)')
    console.log('========================\n')
    return NextResponse.next()
  }
  
  // Protected routes that require authentication
  const protectedRoutes = ['/dashboard', '/admin', '/profile']
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  
  if (isProtectedRoute) {
    console.log('🔒 PROTECTED ROUTE DETECTED')
    
    // Check for authentication token
    const token = request.cookies.get('auth-token')?.value
    console.log(`🎫 Token present: ${token ? 'YES' : 'NO'}`)
    
    if (!token) {
      console.log('❌ No token found - redirecting to login')
      console.log('========================\n')
      
      // Redirect to login if no token
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      return NextResponse.redirect(loginUrl)
    }
    
    try {
      // Verify JWT token
      const { payload } = await jwtVerify(token, JWT_SECRET)
      console.log('✅ Token verified successfully')
      console.log(`👤 User: ${payload.name} (${payload.email})`)
      console.log(`🎭 Role: ${payload.role}`)
      
      // Add user info to request headers for use in pages/API routes
      const requestHeaders = new Headers(request.headers)
      requestHeaders.set('x-user-id', payload.userId)
      requestHeaders.set('x-user-role', payload.role)
      requestHeaders.set('x-user-email', payload.email)
      
      // Check role-based access for admin routes
      if (pathname.startsWith('/admin') && payload.role !== 'admin') {
        console.log('❌ Access denied - Admin role required')
        console.log('========================\n')
        return new NextResponse('Access Denied: Admin role required', { status: 403 })
      }
      
      console.log('✅ Access granted - proceeding to page')
      console.log('========================\n')
      
      // Continue with modified headers
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      })
    } catch (error) {
      // Invalid token - redirect to login
      console.log('❌ JWT verification failed:', error.message)
      console.log('🔄 Redirecting to login page')
      console.log('========================\n')
      
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('redirect', pathname)
      loginUrl.searchParams.set('error', 'invalid-token')
      
      // Clear invalid token
      const response = NextResponse.redirect(loginUrl)
      response.cookies.delete('auth-token')
      return response
    }
  }
  
  // Rate limiting example (simple in-memory store - use Redis in production)
  const clientIp = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
  const rateLimitKey = `rate-limit:${clientIp}`
  
  // In production, you'd use a proper rate limiting solution
  // This is just for demonstration
  if (pathname.startsWith('/api/')) {
    const response = NextResponse.next()
    response.headers.set('X-RateLimit-Limit', '100')
    response.headers.set('X-RateLimit-Remaining', '99')
    return response
  }
  
  console.log('⏭️  Non-protected route - proceeding normally')
  console.log('========================\n')
  
  return NextResponse.next()
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
