import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const Navbar = () => {
  return (
    <nav className='h-15 flex items-center bg-slate-900 justify-between px-3 text-white'>
      <Link href="/"><div className="logo font-bold text-2xl flex">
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
      <ul className='flex justify-center gap-4 items-center font-bold'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/shorten"><li>Shorten</li></Link>
        <div className='flex gap-3'>
          <Link href="/github"><button className='bg-white cursor-pointer text-slate-800 border border-slate-300 hover:bg-slate-200 p-3 shadow-lg rounded-lg py-1 font-bold flex items-center gap-2'>
            <Image
              src="/github.svg"
              alt="Company Logo"
              width={20}
              height={20} />
            Github</button></Link>
          <Link href="/shorten"><button className='bg-indigo-600 cursor-pointer hover:bg-indigo-700 text-white p-3 shadow-lg rounded-lg py-1 font-bold'>Try Now</button></Link>
        </div>
      </ul>
    </nav>
  )
}

export default Navbar