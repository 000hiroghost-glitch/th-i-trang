"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/tai-khoan/quan-tri", adminPath: "/admin", label: "Tổng quan" },
  { href: "/tai-khoan/quan-tri?section=products", adminPath: "/admin/products", label: "Quản lý sản phẩm" },
  { href: "/tai-khoan/quan-tri?section=banners", adminPath: "/admin/banners", label: "Banner & khuyến mãi" },
  { href: "/tai-khoan/quan-tri?section=orders", adminPath: "/admin/orders", label: "Quản lý đơn hàng" },
  { href: "/tai-khoan/quan-tri?section=users", adminPath: "/admin/users", label: "Quản lý người dùng" },
];

export default function AdminNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Quản trị">
      {links.map(link => {
        const active = link.adminPath === "/admin"
          ? pathname === "/admin"
          : pathname.startsWith(link.adminPath);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={active ? "is-active" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
