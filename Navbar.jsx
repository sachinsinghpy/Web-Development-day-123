import React from 'react'
import Link from 'next/link'

const Navbar = () => {
    return (
        <div>
            <ul className='flex gap-x-26 text-red-600 text-4xl justify-between p-4 px-5'>
            <Link href="/home"><li>Home</li></Link>
            <Link href="/about"><li>About</li></Link>
            <Link href="/contact"><li>Contact</li></Link>
            
            </ul>

            
        </div>
    )
}

export default Navbar