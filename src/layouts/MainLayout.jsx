import { Link, Outlet, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import Button from '../components/ui/Button';

function NavLink({ to, children, end = false }) {
  const { pathname } = useLocation();
  const isActive = end ? pathname === to : pathname.startsWith(to);

  return (
    <Link
      to={to}
      className={[
        'text-sm font-medium transition-colors duration-200',
        isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-slate-900',
      ].join(' ')}
    >
      {children}
    </Link>
  );
}

export default function MainLayout() {
  const location = useLocation();
  const isLeadsList = location.pathname === '/leads';
  const isCreatePage = location.pathname === '/leads/new';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-8">
            <Link
              to="/leads"
              className="flex items-center gap-3 transition-opacity hover:opacity-90"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm shadow-indigo-200">
                L
              </span>
              <span className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">
                Mini Lead CRM
              </span>
            </Link>

            <div className="hidden items-center gap-6 sm:flex">
              <NavLink to="/leads" end>
                Leads
              </NavLink>
              <NavLink to="/leads/new">New Lead</NavLink>
            </div>
          </div>

          {(isLeadsList || isCreatePage) && (
            <Link to="/leads/new" className="hidden sm:block">
              <Button size="md">
                <Plus size={16} strokeWidth={2} />
                Add Lead
              </Button>
            </Link>
          )}
        </nav>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
