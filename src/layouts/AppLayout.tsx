
import { Link, Outlet } from "react-router"
import { Button } from "../components/ui/button";

interface Props {
  title: string;
}

export const AppLayout = ({ title }: Props) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      
      <header className="bg-indigo-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight">{title}</span>

          <nav className="flex gap-4 text-sm text-indigo-200">
            <Button variant={"default"}><Link to="/login" className="hover:text-white w-12">Log In</Link></Button>
            <Button variant={"secondary"}><Link to="/register" className="hover:text-gray-800 w-12">Register</Link></Button>
          </nav>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 text-slate-500 text-sm py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          Created by{" "}
          <a
            href="https://github.com/DiEmmal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800"
          >
            Diego De La Cruz
          </a>
        </div>
      </footer>
    </div>
  );
};
