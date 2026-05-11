"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

function Latest() {
       let [data, setData]=useState([])
        useEffect(()=>{
    fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts`).then(a=>a.json()).then(b=>setData(b))
        },[])
       
  return (
    <>
      <section>
        <div className="container mx-auto py-6 text-center overflow-hidden">
            {data.slice(0,4).map(a=>(
                <div className='my-7'>
                    <h2 className='text-3xl font-bold py-4'>{a.title.rendered}</h2>
                    <img className='inline hover:scale-105 duration-300 ease-in' src={a.featured_image_src} alt="" />
                    </div>
            ))}
        </div>
      </section>
    </>
  )
}

export default Latest
