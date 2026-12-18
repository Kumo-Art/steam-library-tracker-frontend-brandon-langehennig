"use client"

import Link from "next/link"

const SiteNav = () => {
  return (
    <nav className="grid grid-cols-1 underline text-bold">
        <Link href="/" className=" text-white hover:text-red-900">Home</Link>
        <Link href="/steamlibrary" className=" text-white hover:text-red-900">Library</Link>
        <Link href="/addgame" className=" text-white hover:text-red-900">Add Game</Link>
        
    </nav>
  )
}

export default SiteNav