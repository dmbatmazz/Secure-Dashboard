'use client';

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Form gönderildiğinde login işlemi yapan fonksiyon
  const handleLogin = async (e) => {
    e.preventDefault();

    // next-auth 'credentials' provider ile login yapıyoruz, redirect false
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res.ok) {
      // Eğer login başarılıysa:

      // localStorage'dan loginCount sayısını al (eğer yoksa 0)
      const currentCount = parseInt(localStorage.getItem('loginCount') || '0', 10);

      // Şu anki zamanı ISO formatında al (YYYY-MM-DD HH:mm)
      const now = new Date();
      const formatted = now.toISOString().replace('T', ' ').slice(0, 16);

      // loginCount'u 1 artır ve localStorage'a kaydet
      localStorage.setItem('loginCount', currentCount + 1);

      // Son login zamanını da kaydet
      localStorage.setItem('lastLogin', formatted);

      // Dashboard sayfasına yönlendir
      router.push("/dashboard");
    } else {
      // Eğer login başarısızsa hata mesajı göster
      if (res.error === "CredentialsSignin") {
        setError("Email or password is incorrect.");
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  return (
    <>
      <style jsx>{`
        /* Sayfa genel tasarım */
        .wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(to right, #e0f2fe, #f0fdf4);
          padding: 16px;
        }

        /* Form kutusu stili */
        .formBox {
          background-color: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          max-width: 400px;
          width: 100%;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        /* Başlık */
        .formBox h1 {
          font-size: 28px;
          font-weight: bold;
          margin-top: 0;
          margin-bottom: 40px;
          text-align: center;
          color: #111827;
        }

        /* Input alanları */
        .input {
          width: 300px;
          margin: 0 auto 16px auto;
          display: block;
          padding: 12px;
          font-size: 15px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
        }

        /* Focus durumu */
        .input:focus {
          outline: none;
          border-color: #16a34a;
        }

        /* Giriş butonu */
        .button {
          width: 50%;
          margin: 24px auto 0 auto;
          display: block;
          background-color: #16a34a;
          color: white;
          padding: 12px;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        /* Buton hover efekti */
        .button:hover {
          background-color: #15803d;
        }

        /* Hata mesajı */
        .error {
          color: red;
          font-size: 14px;
          margin-bottom: 10px;
          text-align: center;
        }
      `}</style>

      <div className="wrapper">
        <form className="formBox" onSubmit={handleLogin}>
          <h1>Login</h1>

          {error && <p className="error">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="button">
            Login
          </button>
        </form>
      </div>
    </>
  );
}
