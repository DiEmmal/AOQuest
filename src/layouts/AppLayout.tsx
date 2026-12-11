import { useState } from "react";
import { Link, Outlet } from "react-router";
import {
  ClipboardCheck,
  Home,
  Search,
  PlusSquare,
  Users,
  User,
  LogIn,
  UserPlus,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";

// Component props definition
interface AppLayoutProps {
  title: string;
}

// Navigation item structure shared between desktop sidebar and mobile bottom bar
interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIcon;
}

// Mock user profile data for authenticated UI preview
interface MockUserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  initials: string;
}

const MOCK_USER: MockUserProfile = {
  name: "Diego De La Cruz",
  email: "diego.delacruz@example.com",
  avatarUrl: "https://github.com/DiEmmal.png",
  initials: "DC",
};

// Primary navigation items ordered cleanly for desktop sidebar
const DESKTOP_NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", path: "/", icon: Home },
  { id: "search", label: "Search", path: "/search", icon: Search },
  { id: "create", label: "Create", path: "/surveys/create", icon: PlusSquare },
  { id: "groups", label: "Groups", path: "/groups", icon: Users },
  { id: "profile", label: "Profile", path: "/profile", icon: User },
];

export const AppLayout = ({ title }: AppLayoutProps) => {
  // Visual-only state to toggle between Guest and Authenticated header views
  // TODO: Replace with real auth store/context state
  const [isAuthenticatedMock, setIsAuthenticatedMock] = useState<boolean>(false);

  // Visual-only state to highlight the active navigation item across desktop & mobile
  // TODO: Replace with useLocation() from react-router when routes are wired
  const [activeNavId, setActiveNavId] = useState<string>("home");

  // ============================================================================
  // Function calls / Temporary mock handlers (no real logic)
  // ============================================================================

  const handleSignInClickMock = () => {
    console.log("[Mock Action] Sign In button clicked -> Navigate to /sign-in");
    // Toggles mock auth state so you can preview both header states immediately
    setIsAuthenticatedMock(true);
  };

  const handleSignUpClickMock = () => {
    console.log("[Mock Action] Sign Up button clicked -> Navigate to /sign-up");
    window.alert("Mock Action: Redirecting to Sign Up page (/sign-up)");
  };

  const handleProfileAvatarClickMock = () => {
    console.log(
      "[Mock Action] Profile avatar clicked -> Navigate to /profile",
      MOCK_USER
    );
    setActiveNavId("profile");
  };

  const handleSignOutPreviewMock = () => {
    console.log("[Mock Action] Switched header back to Guest preview mode");
    setIsAuthenticatedMock(false);
  };

  const handleNavigationClickMock = (navId: string, routePath: string) => {
    console.log(
      `[Mock Action] Navigation "${navId}" clicked -> Navigate to ${routePath}`
    );
    setActiveNavId(navId);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-950">
      {/* ====================================================================
          TOP HEADER BAR (Clean white surface with emerald top border & accents)
         ==================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-xs border-t-4 border-t-emerald-600 border-b border-slate-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Left: Generic Brand Logo + Large Title */}
          <Link
            to="/"
            onClick={() => handleNavigationClickMock("home", "/")}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            {/* Generic Brand Mark in Emerald */}
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs ring-4 ring-emerald-50 transition-transform group-hover:scale-105">
              <ClipboardCheck className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>

            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-none">
                {title}
              </span>
              <span className="hidden sm:inline-block text-xs font-medium text-emerald-700 mt-1">
                Smart Surveys & Insights
              </span>
            </div>
          </Link>

          {/* Right: Auth Actions (Sign In / Sign Up) OR Authenticated Avatar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {!isAuthenticatedMock ? (
              <>
                {/* Guest State: Sign In & Sign Up Buttons */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSignInClickMock}
                  className="text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 font-medium"
                >
                  <LogIn className="h-4 w-4 mr-1.5 text-emerald-600" />
                  <span>Sign In</span>
                </Button>

                <Button
                  size="sm"
                  onClick={handleSignUpClickMock}
                  className="bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow-xs"
                >
                  <UserPlus className="h-4 w-4 mr-1.5" />
                  <span>Sign Up</span>
                </Button>
              </>
            ) : (
              <>
                {/* Temporary helper button to switch back to Guest state during UI testing */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOutPreviewMock}
                  className="hidden sm:inline-flex text-xs border-slate-200 text-slate-600 hover:bg-slate-100"
                >
                  Preview Guest Mode
                </Button>

                {/* Authenticated State: Direct Link to /profile with User Avatar */}
                <Link
                  to="/profile"
                  onClick={handleProfileAvatarClickMock}
                  title="Go to Profile"
                  className="flex items-center gap-2.5 rounded-full p-1 pr-2 sm:pr-3 border border-emerald-200 bg-emerald-50/60 hover:border-emerald-400 hover:bg-emerald-100/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-emerald-600">
                    <AvatarImage
                      src={MOCK_USER.avatarUrl}
                      alt={MOCK_USER.name}
                    />
                    <AvatarFallback className="bg-emerald-100 text-emerald-800 text-xs font-semibold">
                      {MOCK_USER.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline-block text-sm font-medium text-slate-800">
                    {MOCK_USER.name}
                  </span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ====================================================================
          BODY WRAPPER: Desktop Left Sidebar + Main Content Area
         ==================================================================== */}
      <div className="flex-1 flex w-full">
        {/* DESKTOP LEFT SIDEBAR (Visible on md and larger screens) */}
        <aside
          aria-label="Primary sidebar navigation"
          className="hidden md:flex md:w-60 lg:w-64 shrink-0 flex-col justify-between bg-white border-r border-slate-200 sticky top-20 h-[calc(100vh-5rem)] p-4"
        >
          <nav className="flex flex-col gap-1.5">
            {DESKTOP_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNavId === item.id;
              const isCreateAction = item.id === "create";

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => handleNavigationClickMock(item.id, item.path)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200/80 shadow-2xs"
                      : "text-slate-600 font-medium hover:bg-slate-100/80 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      isActive || isCreateAction
                        ? "text-emerald-600"
                        : "text-slate-400"
                    }`}
                  />
                  <span>{item.label}</span>

                  {/* Emerald indicator dot for active route */}
                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-emerald-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Subtle emerald-tinted sidebar tip card */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Quick Survey Tip</span>
            </div>
            <p className="text-xs text-emerald-900/80 mt-1 leading-relaxed">
              Keep surveys under 5 questions to boost completion rates.
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT & DESKTOP FOOTER COLUMN */}
        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8">
            {/* Placeholder Outlet where child routes will render */}
            <Outlet />
          </main>

          {/* DESKTOP FOOTER */}
          <footer className="hidden md:block bg-white border-t border-slate-200 text-slate-500 text-sm py-4">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
              <span>
                &copy; {new Date().getFullYear()} {title}. All rights reserved.
              </span>
              <div>
                Created by{" "}
                <a
                  href="https://github.com/DiEmmal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-600 hover:text-emerald-700 hover:underline underline-offset-4"
                >
                  Diego De La Cruz
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* ====================================================================
          MOBILE BOTTOM NAVIGATION BAR (Instagram-style, Home centered)
          Visible only below md breakpoint (< 768px)
          Order: Search | Create | [HOME] | Groups | Profile
         ==================================================================== */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-sm"
      >
        <div className="grid grid-cols-5 items-center h-16 px-2">
          {/* 1. Search */}
          <Link
            to="/search"
            onClick={() => handleNavigationClickMock("search", "/search")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium transition-colors ${
              activeNavId === "search"
                ? "text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Search className="h-5 w-5" />
            <span>Search</span>
          </Link>

          {/* 2. Create */}
          <Link
            to="/surveys/create"
            onClick={() => handleNavigationClickMock("create", "/surveys/create")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium transition-colors ${
              activeNavId === "create"
                ? "text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <PlusSquare className="h-5 w-5" />
            <span>Create</span>
          </Link>

          {/* 3. Home (Centered & Visually Highlighted in Emerald) */}
          <Link
            to="/"
            onClick={() => handleNavigationClickMock("home", "/")}
            className="flex flex-col items-center justify-center -mt-4"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full shadow-md border-2 border-white transition-transform active:scale-95 ${
                activeNavId === "home"
                  ? "bg-emerald-600 text-white ring-4 ring-emerald-100"
                  : "bg-emerald-600/90 text-white hover:bg-emerald-700"
              }`}
            >
              <Home className="h-5 w-5" />
            </div>
            <span
              className={`text-[11px] font-semibold mt-0.5 ${
                activeNavId === "home" ? "text-emerald-700" : "text-slate-500"
              }`}
            >
              Home
            </span>
          </Link>

          {/* 4. Groups */}
          <Link
            to="/groups"
            onClick={() => handleNavigationClickMock("groups", "/groups")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium transition-colors ${
              activeNavId === "groups"
                ? "text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>Groups</span>
          </Link>

          {/* 5. Profile */}
          <Link
            to="/profile"
            onClick={() => handleNavigationClickMock("profile", "/profile")}
            className={`flex flex-col items-center justify-center gap-1 py-1 text-xs font-medium transition-colors ${
              activeNavId === "profile"
                ? "text-emerald-600"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <User className="h-5 w-5" />
            <span>Profile</span>
          </Link>
        </div>
      </nav>
    </div>
  );
};