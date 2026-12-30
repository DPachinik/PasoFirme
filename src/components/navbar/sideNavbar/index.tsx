import logo from '/logotipo.png';
import mapa from '/maps.png'
import calzado from '/images.png'
import { NavLink } from "react-router-dom";
import {  HeartIcon, HouseIcon, UserIcon } from "@phosphor-icons/react";
import { LiaCartArrowDownSolid } from "react-icons/lia";
import { FaTruck } from 'react-icons/fa6';

import type {  CartProps } from "../../../features/cart/CartContext";



export function SideNavbar({ cart, signed, loadingAdmin}:{cart:CartProps[],signed:boolean, loadingAdmin: boolean}){


    return(
        <div className=" fixed h-screen w-full sm:max-w-[210px]   flex flex-col  justify-around bg-desktop shadow">


            <div className=" flex flex-col items-center  scale-90 mt-4 ">
                <img 
                src={logo} 
                alt="tenis verde, logotipo"
                className="h-12 -rotate-3"
                />
                <p className="absolute top-9 font-Montserrat text-title font-semibold text-lg">
                    <span className="text-xl text-title">P</span>aso<span className="text-xl text-title">F</span>irme
                </p>
            </div>     

            <section className={`  w-full flex flex-col    `}>
                <div className="rel flex flex-col  justify-evenly items-start   text-white ">
                    <div className="h-px w-full bg-[#F1EFE7]"></div>    

                    <section className="flex flex-col space-y-4 pt-4  pl-4 w-full text-title font-medium ">

                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                            `flex items-center  rounded-xl  hover:cursor-pointer h-12 w-[90%]  ${
                                isActive ? "bg-active px-2" : "bg-desktop"
                            }`
                            }
                        >
                            {({ isActive }) => (
                            <div className={`pl-2 rounded-full flex gap-4 ${isActive?'text-white':'text-title'}`}>
                                <HouseIcon size={30} weight={isActive ? "fill" : "regular"} />
                                <p className="text-lg">Inicio</p> 
                            </div>
                            )}
                        </NavLink>

                        <NavLink
                            to="/favoritos"
                            end
                            className={({ isActive }) =>
                            `pl-2 flex items-center  rounded-xl  hover:cursor-pointer h-12 w-[90%]  ${
                                isActive ? "bg-active px-2" : "bg-desktop"
                            }`
                            }
                        >
                            {({ isActive }) => (
                            <div className={`rounded-full flex gap-4 ${isActive?'text-white':'text-title'}`}>
                                <HeartIcon size={30} weight={isActive ? "fill" : "regular"} />
                                <p className="text-lg">favoritos</p> 
                            </div>
                            )}
                        </NavLink>

                        <NavLink
                            to="/cart"
                            className={({ isActive }) =>
                            `pl-1 flex items-center   rounded-xl  hover:cursor-pointer h-12 w-[90%] ${
                                isActive ? "bg-active text-white" : "bg-desktop text-title"
                            }`
                            }
                        >   
                            {({isActive})=>(
                                <div className="  rounded-full p-1 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <LiaCartArrowDownSolid size={34} strokeWidth={0} />
                                        <p className='text-nowrap'>Mi Carrito</p>
                                    </div>

                                    {cart.length > 0 && (
                                        <div className={`  px-2.5  w-5 h-5 rounded-full flex justify-center items-center text-white ${isActive?'bg-white text-olive':'bg-active'}`} >
                                        {cart.length}
                                        </div>
                                    )}  
                                </div>
                            )}
                           
                        </NavLink>

                        <NavLink
                            to="/login"
                            className={({ isActive }) =>
                            `flex items-center  py-2 rounded-xl  hover:cursor-pointer w-[90%] ${
                                isActive ? "bg-active text-white" : "bg-desktop text-gray"
                            }`
                            }
                        >

                                <div className="flex items-center justify-center ">
                                    {!loadingAdmin && !signed && (
                                        <div className="pl-3 flex  items-center gap-4">
                                            <div className="flex items-baseline justify-center">
                                                <UserIcon
                                                size={30}
                                                className="text-title "
                                                />
                                            </div>
                                            
                                            <p className="text-title">Administrar</p>
                                        </div>
                                    )}

                                    {!loadingAdmin && signed && (
                                        <strong className="px-4 text-white bg-active  py-1 rounded-md font-semibold text-lg">Admin</strong>
                                    )}
                                </div>
                        </NavLink>        
                    </section>

                </div>

            </section>
            
            <div className="relative w-[70%]  bg-secondary rounded-lg mx-auto overflow-hidden ">
                <img 
                src={mapa} 
                alt="mapa del Paraguay"
                className='absolute top-0 -left-5' 
                />
                <img 
                src={calzado} 
                className='h-20 w-full object-cover  scale-110 -rotate-6 z-40 pt-4'
                />
                <p className='text-center font-Montserrat font-semibold text-title  px-8 text-[12px]  '>Envíos a todo el país</p>
                <FaTruck className='text-[#74771C] text-2xl ml-auto pr-2 '/>
            </div>

        </div>
    )
}