'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900 text-white">

      <nav className='mx-auto py-2.5 flex max-w-6xl items-center md:px-6 bg-slate-900 justify-between px-3 text-white'>
        <Link href="/" onClick={closeMenu} className="flex shrink-0 items-center gap-2 font-bold text-xl md:text-2xl whitespace-nowrap">
          <div className="logo font-bold text-2xl flex">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 48 48"
              width="32"
              height="32"
              fill="none"
              aria-label="BitLinks Logo"
            >
              <defs>
                <linearGradient id="bitlinkGrad" x1="6" y1="42" x2="42" y2="6" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>

              <path
                d="M20.5 27.5a7.5 7.5 0 0 0 10.6 0l5.4-5.4a7.5 7.5 0 0 0-10.6-10.6l-2.6 2.6"
                stroke="url(#bitlinkGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M27.5 20.5a7.5 7.5 0 0 0-10.6 0l-5.4 5.4a7.5 7.5 0 0 0 10.6 10.6l2.6-2.6"
                stroke="url(#bitlinkGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>BitLinks</span></div></Link>
        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5 font-bold text-sm">
            <li><Link href="/" className="hover:text-slate-300">Home</Link></li>
            <li><Link href="/shorten" className="hover:text-slate-300">Shorten</Link></li>
          </ul>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/yash-jaiswaldev/BitLinks.git"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold text-slate-800 shadow-sm hover:bg-slate-200 whitespace-nowrap"
            >
              <Image src="/github.svg" alt="GitHub Logo" width={18} height={18} />
              <span>Github</span>
            </a>

            <Link
              href="/shorten"
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700 whitespace-nowrap"
            >
              Try Now
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="rounded-md border border-slate-700 px-3 py-1.5 text-lg leading-none md:hidden"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </nav>
      {isOpen && (
        <div className="border-t border-slate-800 bg-slate-900 px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-3 font-bold text-sm">
            <li><Link href="/" onClick={closeMenu} className="block py-1">Home</Link></li>
            <li><Link href="/shorten" onClick={closeMenu} className="block py-1">Shorten</Link></li>
          </ul>

          <div className="mt-4 flex flex-col gap-2.5">
            <a
              href="https://github.com/yash-jaiswaldev/BitLinks.git"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-800"
            >
              <Image src="/github.svg" alt="GitHub Logo" width={18} height={18} />
              <span>Github</span>
            </a>

            <Link
              href="/shorten"
              onClick={closeMenu}
              className="rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-bold text-white"
            >
              Try Now
            </Link>
          </div>
        </div>
      )}
    </header >
  )
}

export default Navbar