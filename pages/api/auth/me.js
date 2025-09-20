import { jwtVerify } from 'jose'

const JWT_SECRET = new TextEncoder().encode('your-secret-key-change-this-in-production')

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const token = req.cookies['auth-token']

    if (!token) {
      return res.status(401).json({ 
        error: 'No authentication token provided',
        code: 'NO_TOKEN'
      })
    }

    // Verify JWT token
    const { payload } = await jwtVerify(token, JWT_SECRET)

    // Return user info from token
    res.status(200).json({
      success: true,
      user: {
        id: payload.userId,
        email: payload.email,
        role: payload.role,
        name: payload.name
      }
    })

  } catch (error) {
    console.error('Token verification error:', error)
    res.status(401).json({ 
      error: 'Invalid or expired token',
      code: 'INVALID_TOKEN'
    })
  }
}
