import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useLocation } from 'react-router-dom';

export function Layout() {
  const location = useLocation();
  const noFooter = ['/login', '/signup'];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {!noFooter.includes(location.pathname) && <Footer />}
    </div>
  );
}
