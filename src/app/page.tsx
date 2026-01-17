import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import { redirect } from 'next/navigation';
import FileDashboardPage from './(hydrogen)/page';

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    // No user logged in — render public landing page (or auth pages like login/register)
    return (
      <main>
        <h1>Welcome to the Public Landing Page</h1>
        {/* Add your public content here or redirect to /login */}
      </main>
    );
  }

  // Redirect user based on their role
  if (session.user.role === 'admin') {
    redirect('/admin');
  } else if (session.user.role === 'user') {
   redirect('/dashboard');
  }

  // Fallback to public landing page if role unknown
  return (
    <main>
      <h1>Welcome to the Public Landing Page</h1>
    </main>
  );
}

// export default function HomePage() {
//   return (
//     <main>
//       <h1>Welcome to the Public Landing Page</h1>
//       {/* Add public marketing or login link here */}
//     </main>
//   );
// }