import { useEffect, useState } from 'react'
import { Navbar } from '../navbar'
import { Outlet } from 'react-router-dom'

export function Layout() {
    // 1. Inicializa el estado directamente con el ancho actual para evitar parpadeos al cargar
    const [isIpad, setIsIpad] = useState(window.innerWidth > 639)

    useEffect(() => {
        function handleResize() {
            // 2. Lee window.innerWidth DENTRO de la función para obtener el valor actualizado
            setIsIpad(window.innerWidth > 639)

        }

        // 3. Ejecuta la comprobación inmediatamente al montar el componente
        handleResize()

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return (
        <div className='flex flex-col sm:flex-row'>
            {isIpad && <Navbar />}

            <div className=' flex w-full  '>
                <Outlet />
            </div>


        </div>
    )
}
