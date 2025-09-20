import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import GoogleProvider from 'next-auth/providers/google'
import GitHubProvider from 'next-auth/providers/github'
import bcrypt from 'bcryptjs'

// Mock user database (same as our custom auth)
const users = [
  {
    id: 1,
    email: 'admin@example.com',
    password: '$2b$12$lEZYPY4Uvs/GmPJuncuoV.oS5Z63e.S5Lvz87MSyvoFOC99hz5UZq', // 'admin123'
    role: 'admin',
    name: 'Admin User',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 2,
    email: 'user@example.com',
    password: '$2b$12$Y9cOi/te1eJOXscqDvbSGu6PREmy3Zez3hZnDREwOBt9jXd1cSSfm', // 'password'
    role: 'user',
    name: 'Regular User',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
  }
]

export default NextAuth({
  // Configure authentication providers
  providers: [
    // Credentials provider (email/password)
    CredentialsProvider({
      id: 'credentials',
      name: 'Email and Password',
      credentials: {
        email: { 
          label: 'Email', 
          type: 'email', 
          placeholder: 'admin@example.com' 
        },
        password: { 
          label: 'Password', 
          type: 'password' 
        }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password are required')
        }

        // Find user by email
        const user = users.find(u => u.email === credentials.email)
        if (!user) {
          throw new Error('Invalid credentials')
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(credentials.password, user.password)
        if (!isValidPassword) {
          throw new Error('Invalid credentials')
        }

        // Return user object (will be stored in JWT)
        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image
        }
      }
    }),

    // Google OAuth provider (requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET)
    // GoogleProvider({
    //   clientId: process.env.GOOGLE_CLIENT_ID,
    //   clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    // }),

    // GitHub OAuth provider (requires GITHUB_ID and GITHUB_SECRET)
    // GitHubProvider({
    //   clientId: process.env.GITHUB_ID,
    //   clientSecret: process.env.GITHUB_SECRET,
    // })
  ],

  // Database adapter (optional - for persistent sessions)
  // adapter: MongoDBAdapter(clientPromise),

  // Session configuration
  session: {
    strategy: 'jwt', // Use JWT tokens (default for credentials)
    maxAge: 24 * 60 * 60, // 24 hours
  },

  // JWT configuration
  jwt: {
    maxAge: 24 * 60 * 60, // 24 hours
    // secret: process.env.NEXTAUTH_SECRET, // Auto-generated in development
  },

  // Callback functions
  callbacks: {
    // Called when JWT is created
    async jwt({ token, user, account }) {
      // Add custom fields to JWT token
      if (user) {
        token.role = user.role
        token.userId = user.id
      }
      return token
    },

    // Called when session is accessed
    async session({ session, token }) {
      // Add custom fields to session object
      if (token) {
        session.user.id = token.userId
        session.user.role = token.role
      }
      return session
    },

    // Called on successful sign in
    async signIn({ user, account, profile }) {
      // You can add custom logic here
      // Return true to allow sign in, false to deny
      return true
    },

    // Called when user is redirected
    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith('/')) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url
      return baseUrl
    }
  },

  // Custom pages (optional)
  pages: {
    signIn: '/auth/signin',     // Custom sign-in page
    // signOut: '/auth/signout', // Custom sign-out page
    // error: '/auth/error',     // Error page
    // verifyRequest: '/auth/verify-request', // Email verification
  },

  // Events (for logging, analytics, etc.)
  events: {
    async signIn({ user, account, profile }) {
      console.log(`NextAuth: User ${user.email} signed in with ${account.provider}`)
    },
    async signOut({ session, token }) {
      console.log(`NextAuth: User signed out`)
    },
    async createUser({ user }) {
      console.log(`NextAuth: New user created: ${user.email}`)
    },
  },

  // Enable debug messages in development
  debug: process.env.NODE_ENV === 'development',

  // Theme configuration
  theme: {
    colorScheme: 'auto', // "auto" | "dark" | "light"
    brandColor: '#0070f3', // Hex color code
    logo: '/logo.png', // Absolute URL to image
  }
})
