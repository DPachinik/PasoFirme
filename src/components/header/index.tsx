import { InputSearch } from "../InputSearch/InputSearch";
import logo from '/logotipo.png'
import { Category } from "../category";

export function Header(){
    return(
        <header className=" w-full pb-4 pt-5 px-3.5   lg:rounded-lg ">

            <div className="flex justify-between  min-h-[42px] pb-3.5 md:pb-0 font-Poppins  ">
                <div className="flex flex-col  gap-px pt-2">
                    <span className="text-[16px] text-olive font-semibold  leading-3.5 ">
                    Hola, Bienvenido a
                    </span>
                    <span className="text-[20px] font-semibold text-title">Nuestra Tienda! 👋</span>
                </div>

                <div className="relative flex flex-col items-center scale-90 sm:hidden">
                    <img 
                    src={logo} 
                    alt="tenis verde, logotipo"
                    className="h-10 -rotate-3"
                    />
                    <p className="absolute top-8 font-Montserrat text-title font-semibold text-lg">
                        <span className="text-xl text-title">P</span>aso<span className="text-xl text-title">F</span>irme
                    </p>
                </div>


            </div>

            <div className=' w-full  flex  items-center justify-center mx-auto gap-8  z-50  mt-6 '>              
                    <InputSearch />
            </div>

            <div className="mt-8 lg:mt-4 gap-2 flex flex-col">
                <p className="text-lg font-Montserrat font-semibold text-title">Categorías</p>
                <Category />
            </div>

        </header>
    )
}