import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Results" },
  { to: "/demos", label: "Try it" },
  { to: "/inspector", label: "Details" },
];

export function AppLayout() {
  const activeLinkStyles = "bg-inspector-accent/20 text-inspector-accent";
  const inactiveLinkStyles =
    "text-inspector-muted hover:bg-inspector-border/30 hover:text-white";

  return (
    <div className="min-h-screen bg-inspector-bg font-sans text-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-inspector-border bg-inspector-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-inspector-accent/20">
              <span className="text-inspector-accent font-mono text-lg">
                ⚡
              </span>
            </div>
            <div>
              <h1 className="font-mono text-lg font-semibold text-white">
                React Performance Inspector
              </h1>
              <p className="font-mono text-xs text-inspector-muted hidden sm:block">
                See how often your components re-render
              </p>
            </div>
          </div>
          <nav className="flex gap-1">
            {navItems.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive, isPending }) =>
                  `rounded-md px-3 py-2 font-mono text-sm font-medium transition-colors ${isPending ? "opacity-50 " : isActive ? activeLinkStyles : inactiveLinkStyles}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
