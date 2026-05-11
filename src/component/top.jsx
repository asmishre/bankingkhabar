import React from 'react'
import { CiGlobe } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
function Top() {
  return (
    <>
       <section className='bg-[#1A1A2E]  py-6'>
             <div className="container flex justify-between text-white text-center"> 
                <div>वि सं २०८३ बैशाख २४ बिहिवार</div>
               <div className='flex gap-2 text-center'><CiGlobe />English<FaFacebookF /></div>
             </div>
    </section>
    </>
  )
}

export default Top
