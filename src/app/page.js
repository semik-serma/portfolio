'use client';
import React from 'react'
import Navbar from '@/components/Navbar'
import Image from 'next/image'

const home = () => {
  return (
    <div>
      <Navbar />
      <div className='bg-blue-700 h-200 flex items-center justify-between'>
        <div className='flex jusitfy-between items-center gap-70 px-40'>
          <div className='text-white text-3xl  p-20 rounded-[40px] bg-slate-900 shadow-[10px_10px_5px_0px_rgba(0,148,255,0.75)]
'>
            <div>
              Hello I am semik and i am a webdeveloper
            </div>
            <div>
              I build websites with django,nextjs etc.You can hire me
              <div>
                <button type='submit' className='border-2 border-blue-500 p-5 rounded-[10px] '>Readmore</button>
              </div>
            </div>
          </div>
          <div>
            <Image src='/myphoto.jpeg' width={400} height={400} alt='myphoto' className='rounded-full'></Image>
          </div>
        </div>
      </div>
    </div>
  )
}

export default home
