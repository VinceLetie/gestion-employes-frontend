"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Menu() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <header className="topbar">
      <nav className="menu">
        <Link
          href="/dashboard/employees"
          className={
            pathname === "/dashboard/employees" ? "menuItem active" : "menuItem"
          }
        >
          EMPLOYEES
        </Link>

        <Link
          href="/dashboard/add"
          className={
            pathname === "/dashboard/add" ? "menuItem active" : "menuItem"
          }
        >
          AJOUT
        </Link>

        <Link
          href="/dashboard/stats"
          className={
            pathname === "/dashboard/stats" ? "menuItem active" : "menuItem"
          }
        >
          STATISTIQUE
        </Link>
      </nav>

      <div className="rightBox">
        {!isLoggedIn && (
          <Link href="/login" className="loginLink">
            LOGIN
          </Link>
        )}

        <Image
          src="/images/business-and-finance.png"
          alt="Logo app"
          width={60}
          height={60}
          className="logoApp"
        />
      </div>
    </header>
  );
}
