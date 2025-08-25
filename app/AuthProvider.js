'use client';
import { SessionProvider } from "next-auth/react";

// Uygulamanın her yerinde oturum bilgisine erişebilmek için
export default function AuthProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
