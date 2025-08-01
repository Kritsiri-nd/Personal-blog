import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Camera } from 'lucide-react';
import { Button } from "@/components/ui/button"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import myPhoto from "@/assets/myphoto1.jpg";


function App() {
  return (
    <>
    <NavBar/>
    <HeroSection/>
    </>
  )
}
function NavBar(){
  return (
    <div className="bg-white  border-gray-300 border-2">
      <nav className="flex justify-between items-center lg:py-8 flex-row py-3">
        <div className="flex items-center">
          <h1 className="lg:text-3xl text-2xl font-bold text-gray-1000 lg:ml-30 ml-5">
            Kritsiri<span className="text-green-500">.</span>
          </h1>
        </div>
        <div className="flex items-center space-x-2 lg:space-x-3 lg:mr-25 mr-5">
          <Button variant="outline" className="text-[16px] bg-white border-gray-300 text-gray-700 hover:bg-[#26231E] hover:text-white rounded-3xl px-8">
            Log in
          </Button>
          <Button variant="outline" className="text-[16px] bg-white border-gray-300 text-gray-700 hover:bg-[#26231E] hover:text-white rounded-3xl px-8">
            Sign up
          </Button>
        </div>
      </nav>
    </div>
  )
}
function HeroSection(){
  return (
    <section className=" bg-white flex flex-col lg:flex-row items-center mx-10 my-10">
      <div className="max-w-7xl mx-auto w-full flex flex-col ">
        <p className='flex flex-col lg:text-[52px] text-[40px] font-bold lg:text-right text-center mr-5 text-[#26231E]'>
          <span >Stay</span>
          <span >Informed,</span>
          <span >Stay Inspired</span>
        </p>
        <p className='mr-5 mt-5 text-[#26231E] lg:text-right text-center text-[16px] text-[#75716B] mb-10'>
          Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
        </p>
      </div>
    <div>
      <img className="lg:w-160 w-80 lg:h-90 h-120 object-cover lg:rounded-lg rounded-full shadow-lg" src = {myPhoto} alt="James. playing guitar"/>
    </div>
    <div className="lg:ml-5 lg:text-left text-center max-w-7xl mx-auto w-full flex flex-col mt-10">
      <p className=' text-[#26231E] text-[12px] text-[#75716B]'>-Author</p>
      <p className='  text-[#26231E] text-[24px] font-bold'>Kritsiri N.</p>
      <p className=' mt-5 text-[#26231E] text-[16px] text-[#75716B]'>I am a pet enthusiast and freelance writer who specializes in animal behavior and care. With a deep love for cats, I enjoy sharing insights on feline companionship and wellness. </p>
      <p className=' mt-5 text-[#26231E] text-[16px] text-[#75716B]'>When i’m not writing, I spends time volunteering at my local animal shelter, helping cats find loving homes.</p>
    </div>
    </section>
  )
}
export default App
