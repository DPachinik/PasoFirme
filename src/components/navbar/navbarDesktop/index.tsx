
import { Link } from "react-router-dom";
import { InputSearch } from "../../InputSearch/InputSearch";
import type { CartProps } from "../../../features/cart/CartContext";
import {  UserIcon } from "@phosphor-icons/react";
import { LiaCartArrowDownSolid } from "react-icons/lia";



export function NavbarDesktop({cart, signed, loadingAdmin}:{cart:CartProps[], signed:boolean, loadingAdmin: boolean}){
    return(
        <div className="hidden sm:block sticky top-0 w-full h-18  z-30 border ">

            <nav className=" bg-fondo flex  h-full md:flex items-center justify-between px-2 sm:px-4 mx-auto ">

                <div className='hidden lg:flex'>
                    <InputSearch />
                </div>

                <div className='flex  items-center justify-center gap-3 md:gap-6'>

                    <Link className="relative pr-2" to='/cart'>
                        <LiaCartArrowDownSolid size={34} strokeWidth={0} className="text-gray" />
                        { cart.length >0 && (
                            <span className="absolute -right-3 -top-3 px-2.5 bg-[#C00000] w-5 h-5 rounded-full flex justify-center items-center text-white ">{ cart.length}</span>
                        )}
                    </Link>

                    
                    <Link to='/login' className='hidden sm:flex'>
                        <button 
                        className='flex items-center justify-center   cursor-pointer'
                        >
                           {!loadingAdmin && !signed && (
                            
                                <UserIcon size={28} className='text-gray '/>
                           
                            
                           )}

                           {!loadingAdmin && signed && (
                            <strong className="text-white text-sm">Admin</strong>
                           )}
                        </button>
                    </Link>
                </div>
                
            </nav>

            
        </div>
    )
}