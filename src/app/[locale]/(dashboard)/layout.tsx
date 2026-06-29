"use client";

import { useState } from "react";
import { useSession, signOut } from "@/features/auth/auth-client";
import { usePathname, useRouter, Link } from "@/i18n/routing";
import {
  LayoutDashboard, Users, CreditCard, FileText, Settings,
  Newspaper, Menu, X, Moon, Sun, LogOut, Shield,
  BarChart3, MessageSquare, Lightbulb, Clock,
} from "lucide-react";
import { Button } from "@/shared/ui/Button";
import { useTranslations } from "next-intl";

const navItems = [
  { href: "/dashboard", label: "dashboard", icon: LayoutDashboard },
  { href: "/customers", label: "customers", icon: Users },
  { href: "/debts", label: "debts", icon: CreditCard },
  { href: "/reports", label: "reports", icon: FileText },
  { href: "/settings", label: "settings", icon: Settings },
  { href: "/blog", label: "blog", icon: Newspaper },
];

const adminItems = [
  { href: "/admin", label: "admin", icon: Shield },
  { href: "/admin/analytics", label: "analytics", icon: BarChart3 },
  { href: "/admin/feedback", label: "feedback", icon: Lightbulb },
  { href: "/admin/contact", label: "contact", icon: MessageSquare },
  { href: "/admin/audit", label: "audit", icon: Clock },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof document === "undefined") return false;
    const stored = localStorage.getItem("theme");
    const isDark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", isDark);
    return isDark;
  });

  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  function switchLang() {
    const dir = document.documentElement.dir;
    const newLocale = dir === "rtl" ? "fr" : "ar";
    const path = pathname.replace(/^\/(ar|fr)/, `/${newLocale}`);
    window.location.href = path;
  }

  async function handleLogout() {
    await signOut();
    router.push("/");
  }

  if (!session) return null;

  const isRtl = document.documentElement.dir === "rtl";

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className={`fixed inset-y-0 ${isRtl ? "right-0" : "left-0"} z-50 w-64 bg-card border-l transform transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : isRtl ? "translate-x-full" : "-translate-x-full"} lg:relative lg:translate-x-0`}>
        <div className="flex items-center justify-between p-4 border-b">
                  <Link href="/dashboard" className="text-xl font-bold">{(session.user as { storeName?: string }).storeName || t("appName")}</Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden"><X className="h-5 w-5" /></button>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(`/${item.href.split("/").filter(Boolean)[0]}`);
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon className="h-4 w-4" />
                {t(item.label)}
              </Link>
            );
          })}
          {(session.user as { role?: string }).role === "admin" && (
            <>
              <div className="pt-4 pb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {t("admin")}
              </div>
              {adminItems.map((item) => {
                const Icon = item.icon;
                const active = pathname.startsWith(`/${item.href.split("/").filter(Boolean)[0]}`);
                return (
                  <Link key={item.href} href={item.href}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${active ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    {t(item.label)}
                  </Link>
                );
              })}
            </>
          )}
        </nav>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-4 py-3 border-b bg-card gap-2">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 mr-auto">
            <span className="text-sm font-medium truncate">{session.user.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={toggleDark}>
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={switchLang}>
              {isRtl ? "FR" : "AR"}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
