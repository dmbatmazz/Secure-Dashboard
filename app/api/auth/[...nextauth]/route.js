import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

// Sahte kullanıcı listemiz
const users = [
  {
    id: "1",
    email: "dmb@example.com",
    password: "123456",
    name: "Defne Melis Batmaz",
  },
];

// NextAuth yapılandırması
const handler = NextAuth({
// giriş sağlayıcısı --> "credentials" (email + şifre) 
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
      // kullanıcıyı email ve şifre ile kontrol etme
        const user = users.find(
          (u) =>
            u.email === credentials.email &&
            u.password === credentials.password
        );
        if (user) return user;
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login", // özel login sayfası
  },

// JWT ile session stratejisi (JSON Web Token) notlarda ne olduğu 
  session: {
    strategy: "jwt",
  },

// Kullanıcıyı JWT token'a ve session'a aktarıyoruz
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.user = user;
      return token;
    },
    async session({ session, token }) {
      session.user = token.user;
      return session;
    },
  },
});

// API route olarak hem GET hem POST desteklenir
export { handler as GET, handler as POST };
