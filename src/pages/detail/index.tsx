import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {useContext} from 'react'
import { FaArrowsRotate } from "react-icons/fa6";
import { ProductsContext } from '../../features/products/context/ProductsContext';
import { ImageContainer } from './components/ImagesContainer';
import { ProductDetails } from './components/ProductDetails';
import { SimilarShoes } from './components/similarShoes';

export function Detail(){
 
    const {route, id }= useParams();
    const navigate = useNavigate(); 
    const {getProduct, product }=useContext(ProductsContext);
    const [path, setPath] = useState<string| null>(null);


    useEffect(()=>{
        function loadProducts (){
            if(!id || !route ){
                return navigate('/');
            }

            setPath(route);
            getProduct(id);
            
        }

        loadProducts()
    },[id]);

    if(!product){
        
       return (
       <div className='w-full h-screen text-2xl text-secondary flex flex-col items-center justify-center gap-4'>
            <h1>Cargando Producto</h1>

            <div className='container-rotate'>
                <FaArrowsRotate size={30} className='arrow-rotate' />
            </div>       
        </div>
       )
    }


    return(
        <div className='w-full  flex '>
            <div className='flex flex-col w-full  max-w-7xl '>
                <section  className=" flex items-center justify-center w-full ">
                    <div className='flex flex-col justify-between w-full rounded-lg' >
                        
                        <section className=' w-full flex-1 mb-8 lg:mb-2  '>
                            <div >
                            <ImageContainer product={product} />
                            </div>
                        </section>

                        <section className='w-full flex-1 '>
                            <ProductDetails product={product} path={path}/>
                        </section>    
                    </div>
                </section>
                
                {SimilarShoes && (
                    <section className='px-3.5 lg:hidden'>
                        <SimilarShoes modelo={product.modelo} path={path} />
                    </section>                    
                )}
            </div>

        </div>

    )
} 