import {  useEffect, useContext, useState } from 'react'
import { ProductsContext } from '../../features/products/context/ProductsContext';
import { ShoesCard } from './components/shoesCard';
import { ButtonMore } from './components/buttonMore';
import { ButtonProducts } from './components/buttonProducts';

// import CartHome from './components/carthome';
import { CartContext } from '../../features/cart/CartContext';
import {  Outlet, useMatch, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Header } from '../../components/header';
import { Skeleton } from './components/shoesCard/skeleton';
import { CaretRightIcon } from '@phosphor-icons/react';
import { LowerMobileNavbar } from '../../components/navbar/lowerNavbar';
import { AuthContext } from '../../features/auth/authContext';
import { CardDesktop } from './components/desktopCard';

export function Home(){

    const { route }= useParams();
    const [searchParams]=useSearchParams();
    const busqueda = searchParams.get('busqueda');
    
    const navigate = useNavigate();  
    const { products,isFiltered, loadInitialProducts, lastDoc, loading ,empty, searchProducts, cached} = useContext(ProductsContext);
    const {cart} = useContext(CartContext);
    const {signed, loadingAdmin} = useContext(AuthContext);
    const [path, setPath]=useState<string |null>(null);
    const [isMobile, setIsMobile] = useState<boolean>(!!(window.innerWidth<1024)); 

    const matchRootDetail = useMatch('/detail/:route/:id');
    const matchCategoryDetail = useMatch('/:route/detail/:route/:id');
    const isDetailOpen = Boolean(matchRootDetail || matchCategoryDetail);
    
    useEffect(()=>{

        function routes(route:string | undefined, busqueda:string | null) {
            if(!route){
                return navigate('/');
            }
            
            //llamar la variable para ambos casos
            setPath(route);

            if(busqueda){
                console.log(`Buscando por parametro:${busqueda}`)
                searchProducts(busqueda);
                
            }else{
                console.log(`llamando a los productos en la ruta:${route}`)
                loadInitialProducts(route);
            }
        }

        routes(route, busqueda);


    },[ route, busqueda, cached])

    useEffect(()=>{

        function handleResize(){
            setIsMobile(window.innerWidth<1024);
            
        }

        window.addEventListener('resize', handleResize);

        return ()=>window.removeEventListener('resize',handleResize);
    },[])



    return(
        <div className='flex flex-col w-full  sm:ml-[210px] sm:max-w-[calc(100%-210px)] lg:max-w-[calc(100%-210px)] lg:w-full h-100dvh lg:px-3.5 lg:flex-row bg-fondo '>

            {isDetailOpen? (
                <section className="sticky top-0 w-full lg:max-w-[300px] xl:max-w-[380px]  lg:bg-[#E3DEDE] lg:rounded-2xl lg:shadow lg:px-3.5 h-dvh">
                    <Outlet />
                </section >
            ):( 
                <section className="hidden lg:block sticky top-0 w-full lg:max-w-[300px] xl:max-w-[380px]  lg:bg-[#E3DEDE] lg:rounded-2xl lg:shadow h-dvh">
                    <CardDesktop/>
                </section>

            )
            
            }

            <section className=' w-full px-3.5 '>
                {  (!isDetailOpen || !isMobile) && (  
                    <div className={`sticky top-0 w-full  mx-auto lg:mx-0 z-50 bg-fondo `}>
                        <Header />
                    </div>
            )}


                <main className={`w-full  mx-auto  lg:mx-0  mt-2 flex flex-col flex-1 ${isDetailOpen?'hidden lg:flex':'flex'}`} >
                    <section className='grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-x-[9px] gap-y-3  '>
                        {loading && products.length===0 ?(
                        <Skeleton />
                            ):(
                            <ShoesCard products ={products} path={path} />
                        )}

                    </section>

                    
                    <div className='w-full flex items-center justify-center '>
                        { lastDoc && path && <ButtonMore path={path} />}
                    </div>

                    <div className='w-full flex items-center'>
                                { isFiltered && path && (
                                    <ButtonProducts  />
                                )}

                                { empty && (
                                    <div className='flex mb-4'>

                                        <p className='flex text-title text-lg font-bebas mb-4 items-center mt-4 pl-4 '>
                                            <CaretRightIcon size={16} className='text-title' />
                                            no quedan más productos!
                                        </p>
                                        <button></button>
                                    </div>

                                )}
                    </div>

                </main>

            </section>



            {!isDetailOpen && (
                <div className=' w-full sm:max-w-[480px] bg-fondo fixed bottom-0 px-3.5  mx-auto sm:hidden'>
                    <LowerMobileNavbar cart={cart} signed={signed} loadingAdmin={loadingAdmin}   />
                </div>
            )}


        </div>
    )
}