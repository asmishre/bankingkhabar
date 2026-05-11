"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { CiGlobe } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";

function Header() {
     let [data, setData]=useState([])
    useEffect(()=>{
fetch(`https://bankingkhabar.com/wp-json/wp/v2/categories`).then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
    <>
    <section className='bg-black py-2 text-sm items-center'>
         <div className="container mx-auto flex justify-between text-white ">
                  <div>वि सं २०८३ बैशाख २४ बिहिवार</div>
                  <div className="flex gap-3 items-center">
                    <CiGlobe /> English <FaFacebookF /></div>
             </div>
    </section>
       <header className='py-6'>
           <div className="container mx-auto flex justify-between">
           <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2022/11/banking-logo.jpg" alt="" />
            <img className='w-250' src="https://bankingkhabar.com/wp-content/uploads/2026/03/subisu.jpeg" alt="" />
           </div>
        </header>

             
<nav className=' bg-blue-950 text-white py23 '>
    <div className="container mx-auto">
<ul className='flex gap-4 justify-between'>
<li><Link href="/">मुख्य पेज</Link></li>
 {data.map(a=><li key={a.name}><Link href={`/cat/${a.name}`}>{a.name}</Link></li>)}
 
</ul></div>
      </nav>
    </>
  )
}

export default Header
