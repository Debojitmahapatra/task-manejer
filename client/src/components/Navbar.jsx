import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-2 text-customPrimary font-bold text-xl">
              <LayoutDashboard className="h-6 w-6" />
              <span>TaskFlow</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600 text-sm hidden sm:block">
              Welcome, <span className="font-semibold text-gray-800">{user.name}</span>
            </span>
            {user.role === 'admin' && (
              <span className="bg-purple-100 text-purple-700 text-xs font-semibold px-2 py-1 rounded">Admin</span>
            )}
            <button
              onClick={logout}
              className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span className="hidden sm:inline text-sm font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
