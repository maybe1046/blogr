"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();
  const isActive: (pathname: string) => boolean = (path) => path === pathname;

  const left = (
    <div className="flex items-center gap-6">
      <span className="text-xl font-bold tracking-tight text-gray-900">Blogr</span>
      <Link
        href="/"
        className={`text-sm font-medium no-underline transition-colors ${isActive("/") ? "text-gray-400" : "text-gray-600 hover:text-gray-900"}`}
      >
        Feed
      </Link>
    </div>
  );

  const right = null;

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {left}
      {right}
    </nav>
  );
};

export default Header;
