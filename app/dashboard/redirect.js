'use client';
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import DashboardCards from "../components/DashboardCards";

export default function RedirectPage(props) {
  const router = useRouter();

  // Giriş yapılmamışsa kullanıcıyı login sayfasına yönlendiren ekran
  if (!props.session) {
    return (
      <div className="unauthorized">
        <div className="unauthorized-box">
          <h1>🚫 Access Denied</h1>
          <p>You must be logged in to access the dashboard.</p>
          <button onClick={() => router.push("/login")}>Go to Login Page</button>
        </div>

        <style jsx>{`
          .unauthorized {
            height: 100vh;
            background: linear-gradient(to right, #f87171, #fecaca);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          .unauthorized-box {
            background-color: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            text-align: center;
          }

          .unauthorized-box h1 {
            font-size: 32px;
            color: #dc2626;
            margin-bottom: 16px;
          }

          .unauthorized-box p {
            font-size: 18px;
            margin-bottom: 24px;
            color: #374151;
          }

          .unauthorized-box button {
            background-color: #16a34a;
            color: white;
            padding: 12px 24px;
            font-size: 16px;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }

          .unauthorized-box button:hover {
            background-color: #15803d;
          }
        `}</style>
      </div>
    );
  }

  // Kullanıcı giriş yaptıysa dashboard gösterilir
  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        <h1>Welcome, {props.session.user.name} </h1>
        <p className="subtitle">Secure Admin Panel</p>

        <DashboardCards />

        <button onClick={handleLogout}>Log Out</button>
      </div>

      <style jsx>{`
        .dashboard-container {
          height: 100vh;
          background: linear-gradient(to right, #e0f2fe, #f0fdf4);
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 20px;
        }

        .dashboard-box {
          background-color: #ffffff;
          padding: 40px 60px;
          border-radius: 16px;
          text-align: center;
          color: #1f2937;
        }

        h1 {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .subtitle {
          font-size: 16px;
          color: #6b7280;
          margin-bottom: 32px;
        }

        button {
          margin-top: 36px;
          padding: 12px 24px;
          background-color: #ef4444;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: background-color 0.3s ease;
        }

        button:hover {
          background-color: #dc2626;
        }
      `}</style>
    </div>
  );
}
