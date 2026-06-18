import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell, Search, User, Plus, LayoutDashboard, Compass } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../ui';
import { useAuth } from '../../context/AuthContext';
import { Dropdown, DropdownItem, DropdownSeparator } from '../ui/Dropdown';

type NavLink = {
  href: string;
  label: string;
  icon?: ReactNode;
};

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const publicLinks: NavLink[] = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const authLinks: NavLink[] = [
    { href: '/home', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    // Explore option removed from here
    // Bookmarks pushed to profile page
  ];

  const activeLinks = isAuthenticated ? authLinks : publicLinks;

  return (
    <motion.header
      initial={{ y: -20 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-semibold text-lg text-neutral-900 dark:text-white">
              OpenSource Nexus
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {activeLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                  location.pathname === link.href
                    ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                    : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
                )}
              >
                {link.icon && link.icon}
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" className="hidden sm:flex text-neutral-600 dark:text-neutral-300">
                  <Search className="w-5 h-5" />
                </Button>

                {/* Opened up Notification Icon via Dropdown */}
                <Dropdown
                  align="end"
                  trigger={
                    <Button variant="ghost" size="sm" className="relative text-neutral-600 dark:text-neutral-300">
                      <Bell className="w-5 h-5" />
                      <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full" />
                    </Button>
                  }
                >
                  <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Notifications</p>
                  </div>
                  <DropdownItem onClick={() => {}}>New pull request assigned</DropdownItem>
                  <DropdownItem onClick={() => {}}>Pipeline failed in facebook/react</DropdownItem>
                  <DropdownSeparator />
                  <DropdownItem onClick={() => {}}>View all notifications</DropdownItem>
                </Dropdown>

                <Link to="/repository/new">
                  <Button variant="primary" size="sm" className="hidden sm:flex">
                    <Plus className="w-4 h-4" />
                    <span className="hidden lg:inline">New</span>
                  </Button>
                </Link>

                <Dropdown
                  align="end"
                  trigger={
                    <Button variant="ghost" size="sm">
                      <img src={user?.avatar} alt={user?.username} className="w-7 h-7 rounded-full" />
                    </Button>
                  }
                >
                  <div className="px-3 py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{user?.username}</p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">{user?.email}</p>
                  </div>
                  {/* Assuming ID is 'me' for current user */}
                  <Link to="/profile/me">
                    <DropdownItem onClick={() => {}} icon={<User className="w-4 h-4" />}>Profile</DropdownItem>
                  </Link>
                  <DropdownSeparator />
                  <DropdownItem onClick={logout}>Sign Out</DropdownItem>
                </Dropdown>
              </>
            ) : (
              <Link to="/login"><Button variant="primary" size="sm">Get Started</Button></Link>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
}