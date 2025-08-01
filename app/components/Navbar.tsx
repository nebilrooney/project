'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#0070f3', color: '#fff' }}>
      <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none', margin: 0 }}>
        <li>
          <Link href="/" style={{ color: '#fff', textDecoration: 'none' }}>
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" style={{ color: '#fff', textDecoration: 'none' }}>
            About
          </Link>
        </li>
        <li>
          <Link href="/help" style={{ color: '#fff', textDecoration: 'none' }}>
            Help
          </Link>
        </li>
      </ul>
    </nav>
  );
}
