'use client';

import InfoCard from './InfoCard';
import { useEffect, useState } from 'react';

export default function DashboardCards() {
  const [loginCount, setLoginCount] = useState(0); // Login sayısı
  const [lastLoginTime, setLastLoginTime] = useState(''); // Son giriş zamanı
  const isOnline = true; // Online durumu (statik, istersen dinamik yapılabilir)

  useEffect(() => {
    // Dashboard yüklendiğinde localStorage’dan verileri al
    const count = parseInt(localStorage.getItem('loginCount') || '0', 10);
    const lastLogin = localStorage.getItem('lastLogin') || '';

    setLoginCount(count);
    setLastLoginTime(lastLogin);
  }, []);

  return (
    <div style={cardContainerStyle}>
      {/* Her biri reusable InfoCard bileşeni */}
      <InfoCard title="Login Count" value={`${loginCount} times`} />
      <InfoCard title="Last Login" value={lastLoginTime} />
      <InfoCard title="Online Status" value={isOnline ? '🟢 Online' : '🔴 Offline'} />
    </div>
  );
}

// Kartların dikey olarak alt alta ve ortalı görünmesi için stil
const cardContainerStyle = {
  display: 'flex',
  flexDirection: 'column', // alt alta sıralama
  gap: '24px',
  alignItems: 'center',
};
