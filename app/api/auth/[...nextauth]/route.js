
import clientPromise from '@/lib/mongoConnect';
import connectDB from '@/lib/mongoose';
import User from '@/models/User';
import { MongoDBAdapter } from '@auth/mongodb-adapter';
import NextAuth from 'next-auth';
import bcrypt from "bcryptjs";
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
export const authOptions = {

  adapter: MongoDBAdapter(clientPromise),

  session: {
    strategy: 'jwt'
  },

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      id: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },

      async authorize(credentials) {
        await connectDB();
        const user = await User.findOne({ email: credentials.email }).select('+password');
        if (!user) {
          return null;
        }

        const passwordOk = bcrypt.compareSync(credentials.password, user.password);

        if (passwordOk) {
          return {
            id: user._id.toString(),
            email: user.email,
          };
        }
        return null;
      }
    })

  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
      }
      return session;
    }
  }
};


const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
