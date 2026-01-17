import { type NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { env } from '@/env.mjs';
import { pagesOptions } from './pages-options';

interface LoginResponse {
  errors?: unknown;
  data?: {
    login?: {
      accessToken: string;
      user: {
        _id: string;
        name: string;
        email: string;
        role: string;
        permissions: string[];
      };
    };
  };
}

export const authOptions: NextAuthOptions = {
  pages: {
    ...pagesOptions,
  },
  session: {
    strategy: 'jwt',
    // maxAge will now be dynamic per JWT, fallback to 30 days
    maxAge: 30 * 24 * 60 * 60,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.permissions = user.permissions;
        token.accessToken = user.accessToken;

        // ✅ set a dynamic expiration (e.g., 7 days from now)
        const now = Math.floor(Date.now() / 1000);
        token.exp = now + 7 * 24 * 60 * 60; // 7 days
      }
      return token;
    },
    async session({ session, token }) {
       // token.exp comes from the JWT itself
      const now = Math.floor(Date.now() / 1000);
      const tokenExp = token.exp ? Number(token.exp) : now + 30 * 24 * 60 * 60; // fallback
      const maxAge = tokenExp - now;


      return {
        ...session,
        user: {
          id: token.id,
          name: token.name,
          email: token.email,
          role: token.role,
          permissions: token.permissions,
          accessToken: token.accessToken,
        },
        maxAge,
      };
    },
    async redirect({ url, baseUrl }) {
      return baseUrl;
    },
  },
  providers: [
    CredentialsProvider({
      id: 'credentials',
      name: 'Credentials',
      credentials: {},
      async authorize(credentials: any) {
        try {
          const res = await fetch(`${env.BACKEND_URL}/graphql`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              query: `
                mutation Login($email: String!, $password: String!) {
                  login(email: $email, password: $password) {
                    accessToken
                    user {
                      _id
                      name
                      email
                      role
                      permissions
                    }
                  }
                }
              `,
              variables: {
                email: credentials?.email,
                password: credentials?.password,
              },
            }),
          });

          if (!res.ok) return null;

          const json = (await res.json()) as LoginResponse;

          if (json.errors || !json.data?.login) {
            return null;
          }

          const { user, accessToken } = json.data.login;

          return {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            permissions: user.permissions,
            accessToken,
          };
        } catch (error) {
          console.error('Login error:', error);
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: env.GOOGLE_CLIENT_ID || '',
      clientSecret: env.GOOGLE_CLIENT_SECRET || '',
      allowDangerousEmailAccountLinking: true,
    }),
  ],
};