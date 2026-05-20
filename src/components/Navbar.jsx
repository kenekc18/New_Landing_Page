import { Menu } from 'lucide-react'
import {X} from 'lucide-react'
import { useState } from 'react';
import logo from '../components/logo.png'

export default function Navbar(){
    const [mobileMenuIsOpen, setmobileMenuIsOpen] = useState(false)
    return(
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                    {/* Logo_Div */}
                    <div className="flex items-center space-x-1 group cursor-pointer">
                        <div>
                            <img src={logo} alt="new"className="w-6 h-6 sm:w-8 sm:h-8"/>
                        </div>
                        <span className="text-lg sm:text-xl md:text-2xl font-medium">
                            <span className="text-white">New</span><span className="text-blue-400">Age</span>
                        </span>
                    </div>
                    {/* Nav Links */}
                    <div className="hidden md:flex items-center space-x-6 lg:space-x-8 group cursor-pointer">
                        <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base">
                            Features
                        </a>
                        <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base">
                            Pricing
                        </a>
                        <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base">
                            Testimonials
                        </a>
                    </div>
                    {/* Hamburger Menu Btn */}
                    <button className="md:hidden p-2 text-gray-300 hover:text-white"
                    onClick={()=> setmobileMenuIsOpen((prev) => !prev)}>
                        {mobileMenuIsOpen ? (
                            <X/>) :(
                            <Menu className="w-5 h-5 sm:w-6 sm:h-6"/>
                        )}
                    </button>
                </div>
            </div>
            {mobileMenuIsOpen && (
                <div>
                    {/* Open Mobile Nav Menu */}
                    <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
                        <div className='px-4 py-4 space-y-3 sm:space-y-4'>
                            <a href="#features" className="block text-gray-300 hover:text-white text-sm lg:text-base"
                            onClick={()=> setmobileMenuIsOpen(false)}>
                                Features
                            </a>
                            <a href="#pricing" className="block text-gray-300 hover:text-white text-sm lg:text-base"
                             onClick={()=> setmobileMenuIsOpen(false)}>
                                Pricing
                            </a>
                            <a href="#testimonials" className="block text-gray-300 hover:text-white text-sm lg:text-base"
                             onClick={()=> setmobileMenuIsOpen(false)}>
                                Testimonials
                            </a>
                        </div>
                    </div>
                </div>)}
        </nav>
    ); 
}