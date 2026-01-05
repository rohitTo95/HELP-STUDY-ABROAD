import NextAuth, { type NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { post } from '@/app/src/utils/api-request';
import { JWT } from 'next-auth/jwt';
import { Session } from 'next-auth';

interface CustomUser {
  id: string;
  email?: string;
  name?: string;
  image?: string;
  accessToken: string;
  user: any;
}

interface CustomJWT extends JWT {
  accessToken?: string;
  user?: any;
}

interface CustomSession extends Session {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    accessToken?: string;
    userData?: any;
  };
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        username: { label: 'Username', type: 'text', placeholder: 'username' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        try {
          // Call DummyJSON auth API
          const response = await post('https://dummyjson.com/auth/login', {
            username: credentials.username,
            password: credentials.password,
          });

          const userData = response.data;

          return {
            id: userData.id?.toString() || '',
            email: userData.email || '',
            name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
            image: userData.image || '',
            accessToken: userData.accessToken || '',
            user: userData,
          } as CustomUser;
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      const customToken = token as CustomJWT;
      const customUser = user as CustomUser | undefined;
      
      if (customUser) {
        customToken.accessToken = customUser.accessToken;
        customToken.user = customUser.user; // Store complete user object in token
      }
      return customToken;
    },

    /**
     * Session Callback: Return token data in session object
     * This is what useSession() returns to the client
     * Ensures ALL user data is available in the session
     */
    async session({ session, token }) {
      const customToken = token as CustomJWT;
      const customSession = session as CustomSession;
      
      if (customSession.user) {
        customSession.user.accessToken = customToken.accessToken;
        customSession.user.userData = customToken.user; // Complete user object
      }
      return customSession;
    },
  },

  pages: {
    signIn: '/', 
  },

  session: {
    strategy: 'jwt',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },

  jwt: {
    maxAge: 7 * 24 * 60 * 60, // 7 days
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
