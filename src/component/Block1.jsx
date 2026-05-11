"use client"
import Link from 'next/link';
import React, { useEffect, useState } from 'react'

function Block1(props) {
     let [data, setData]=useState([])
        useEffect(()=>{
    fetch(`https://bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`).then(a=>a.json()).then(b=>setData(b))
        },[props.id])
  return (
    <>
      <section>
        <div className="container mx-auto">
<div className="bg-red-200 p-5">
    <h4 className='text-2xl font-bold'>{props.title}</h4>
    <div className="grid grid-cols-4 gap-5">
{data.slice(0,4).map(a=>(
    <div className='border p-2 bg-white'>  
        <h2 className=' font-bold py-4'>{a.title.rendered}</h2>
        <img className='inline hover:scale-105 duration-300 ease-in' src={a.featured_image_src} alt="" />
        </div>
))}
    </div>
</div>
        </div>
      </section>
    </>
  )
}

export default Block1
