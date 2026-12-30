import caballero from '/caballero.png'

export function CardDesktop(){
      return(
                <div className='flex flex-col w-full  pt-1'>
                    <section  className=" flex items-center justify-center w-full  ">
                        <div className='flex flex-col justify-between w-full rounded-lg' >
                            
                            <section className='relative pt-4 w-full flex-1 mb-8 lg:mb-2 bg-active  rounded-2xl '>
                                <div >
                                    <img
                                    src={caballero}
                                    alt='hombre saludando'
                                    className="h-[350px] w-full object-contain  rounded-2xl "
                                    />
                                </div>

                                <div className="absolute top-10 left-8 text-center leading-tight text-base font-Montserrat font-semibold text-white animate-bounce">
                                    <p className="text-lg">CLÁSICOS</p>
                                    <span className='text-xl'>40% OFF</span>
                                </div>

                                <div className="absolute top-10 right-4 text-center leading-tight text-base font-Montserrat font-semibold text-white animate-bounce">
                                    <p className="text-lg">DEPORTIVOS</p>
                                    <span className='text-xl'>20% OFF</span>
                                </div>


                            </section>
    
                            <div className='w-full h-full flex-1 font-Montserrat  text-center mt-10  flex flex-col items-center'>
                                <p className='font-semibold text-xl'>Selecciona Productos</p>
                                <p className='text-base text-wrap w-60  mx-auto mt-4'>Únete y descubre el mejor estilo según tu moda</p>
                            </div>

                                <button> Empezar</button>
                        </div>
                    </section>
                    

                </div>
    
  
        )
}