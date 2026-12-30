import {AuthContext} from '../../features/auth/authContext'
import { useContext } from 'react'
import { SideNavbar } from './sideNavbar';
import { CartContext } from '../../features/cart/CartContext';



export function Navbar(){

    const {signed, loadingAdmin} = useContext(AuthContext)
    const {cart} =useContext(CartContext)


    return(
        <div>
            <SideNavbar cart={cart} signed={signed} loadingAdmin={loadingAdmin} />
        </div>
    )
}