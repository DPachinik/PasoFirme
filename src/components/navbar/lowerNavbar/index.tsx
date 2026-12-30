import { HeartIcon, HouseIcon, UserIcon } from "@phosphor-icons/react";
import { LiaCartArrowDownSolid } from "react-icons/lia";
import { NavLink } from "react-router-dom";
import type { CartProps } from "../../../features/cart/CartContext";

export function LowerMobileNavbar({
  cart,
  signed,
  loadingAdmin,
}: {
  cart: CartProps[];
  signed: boolean;
  loadingAdmin: boolean;
}) {
  return (
    <nav className="w-full flex bg-fondo justify-around mx-auto  items-end p-1 ">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `flex items-center  rounded-xl  hover:cursor-pointer h-12 ${
            isActive ? "bg-active text-white px-2" : "bg-fondo text-gray"
          }`
        }
      >
        {({ isActive }) => (
          <div className="rounded-full">
            <HouseIcon size={30} weight={isActive ? "fill" : "regular"} />
          </div>
        )}
      </NavLink>

      <NavLink
        to="/favoritos"
        className={({ isActive }) =>
          `flex items-center  rounded-xl  hover:cursor-pointer h-12 ${
            isActive ? "bg-active text-white px-2" : "bg-fondo text-gray"
          }`
        }
      >
        {({ isActive }) => (
          <div className="rounded-full p-1">
            <HeartIcon size={30} weight={isActive ? "fill" : "regular"} />
          </div>
        )}
      </NavLink>

      <NavLink
        to="/cart"
        className={({ isActive }) =>
          `flex items-center   rounded-xl  hover:cursor-pointer ${
            isActive ? "bg-active text-white" : "bg-fondo text-gray"
          }`
        }
      >
        <div className="relative bg-fondo rounded-full p-1">
          <LiaCartArrowDownSolid size={34} strokeWidth={0} />
          {cart.length > 0 && (
            <span className="absolute -right-1 -top-1 px-2.5 bg-rose-500 w-5 h-5 rounded-full flex justify-center items-center text-white">
              {cart.length}
            </span>
          )}
        </div>
      </NavLink>

      <NavLink
        to="/login"
        className={({ isActive }) =>
          `flex items-center  py-2 rounded-xl  hover:cursor-pointer ${
            isActive ? "bg-active text-white" : "bg-fondo text-gray"
          }`
        }
      >
        <div className="flex items-center justify-center transition-all">
          {!loadingAdmin && !signed && (
            <div className="flex  items-center">
              <div className="flex items-baseline justify-center">
                <UserIcon
                  size={30}
                  className="text-gray hover:text-white transition-all"
                />
              </div>
            </div>
          )}

          {!loadingAdmin && signed && (
            <strong className="text-white bg-active px-2 py-1 rounded-md font-semibold text-lg">Admin</strong>
          )}
        </div>
      </NavLink>
    </nav>
  );
}