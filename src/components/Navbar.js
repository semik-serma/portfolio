"use client"

import React, { useEffect, useState } from "react"
import NepaliDate from "nepali-date-converter"
import Image from "next/image"
import Link from "next/link"
import { FaSearch, FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa"
import { usePathname } from "next/navigation"

const Navbar = () => {
    const pathname = usePathname()

    // ❌ Never put new Date() in useState()
    const [time, setTime] = useState(null)
    const [nepaliDate, setNepaliDate] = useState("")

    useEffect(() => {
        const update = () => {
            const now = new Date()
            setTime(now)

            const np = new NepaliDate(now)
            setNepaliDate(np.format("DD MMMM YYYY"))
        }

        update() // run immediately
        const timer = setInterval(update, 1000)

        return () => clearInterval(timer)
    }, [])

    const getEnglishDateTime = () => {
        if (!time) return ""   // Prevent hydration mismatch
        return time.toLocaleString("en-US", {
            timeZone: "Asia/Kathmandu",
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        })
    }

    return (
        <div className="flex items-center justify-between flex-col overflow-hidden font-bold top-0 sticky">

            {/* Top Bar */}
            <div className="flex justify-between bg-yellow-400 w-full h-10 items-center sticky px-40 top-0 overflow-hidden">
                <div className="flex gap-20">
                    <span>{nepaliDate}</span>
                    <span>{getEnglishDateTime()}</span>
                </div>

                <div className="font-bold text-xl">
                    ✨ WELCOME TO SEMIK.IO ✨
                </div>

                <div>flag detect</div>
            </div>

            {/* Main Navbar */}
            <div className="bg-slate-50 w-full h-20 flex justify-between items-center px-40 overflow-hidden">

                <div>
                    <Image src="/logo.png" width={150} height={100} alt="logo" />
                </div>

                <div className="flex gap-5 font-bold">
                    <Link href="/" className={pathname === "/" ? "text-red-700" : ""}>Home</Link>
                    <Link href="/services" className={pathname === "/services" ? "text-red-700" : ""}>Services</Link>
                    <Link href="/portfolio" className={pathname === "/portfolio" ? "text-red-700" : ""}>Portfolio</Link>
                    <Link href="/blog" className={pathname === "/blog" ? "text-red-700" : ""}>Blog</Link>
                    <Link href="/contact" className={pathname === "/contact" ? "text-red-700" : ""}>Contact</Link>
                </div>

                <div className="flex items-center">
                    <div className="rounded-[20px] border-2 px-4 flex items-center">
                        <input
                            type="text"
                            placeholder="Search"
                            className="px-5 h-9 outline-none"
                        />
                        <button type="submit">
                            <FaSearch />
                        </button>
                    </div>
                </div>

                <div>
                    <Link href="/login" className={pathname === "/login" ? "text-red-700" : ""}>Login</Link>
                </div>

                <div>
                    views 100
                </div>

                <div className="flex gap-2">
                    <Link href=""><FaLinkedin className="text-blue-700" /></Link>
                    <Link href=""><FaInstagram className="text-purple-700" /></Link>
                    <Link href=""><FaFacebook className="text-blue-500" /></Link>
                    <Link href=""><FaGithub /></Link>
                </div>

            </div>
        </div>
    )
}

export default Navbar
