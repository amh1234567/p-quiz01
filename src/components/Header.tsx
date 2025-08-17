"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="text-xl font-bold">性格診断アプリ</div>
        <ul className="flex gap-6">
          <li>
            <Link href="/">トップ</Link>
          </li>
          <li>
            <Link href="/question/1">診断開始</Link>
          </li>
          <li>
            <Link href="/result">結果</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
