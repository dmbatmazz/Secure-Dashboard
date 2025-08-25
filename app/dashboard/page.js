import { getServerSession } from "next-auth"; // sunucu tarafında session kontrolü
import { authOptions } from "../api/auth/[...nextauth]/route"; // next-auth ayarlarını almak için
import RedirectPage from './redirect';

export default async function DashboardPage() {
  // Kullanıcının oturum bilgisi alınır
  const session = await getServerSession(authOptions);
  // Eğer oturum yoksa yani giriş yapılmamışsa uyarı gösterilir
    return (
      <RedirectPage session={session}/>
    );
}
