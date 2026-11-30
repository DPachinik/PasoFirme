import { BaseballCapIcon, SneakerIcon, SneakerMoveIcon } from "@phosphor-icons/react";
import { HiFire } from "react-icons/hi";
import { NavLink } from "react-router-dom";

const CATEGORIES = [
  {
    id: "popular", // Identificador limpio sin tildes para view-transition-name
    to: "/popular",
    label: "Popular",
    icon: HiFire,
    iconSize: 22,
    hasCircleBg: true,
  },
  {
    id: "clasicos",
    to: "/clásicos",
    label: "Clásicos",
    icon: SneakerIcon,
    iconSize: 26,
  },
  {
    id: "accesorios",
    to: "/accesorios",
    label: "Accesorios",
    icon: BaseballCapIcon,
    iconSize: 26,
  },
  {
    id: "deportivos",
    to: "/deportivos",
    label: "Deportivos",
    icon: SneakerMoveIcon,
    iconSize: 26,
  },
];

export function Category() {
  return (
    <section className="flex mt-8 justify-end gap-2 ">
      {CATEGORIES.map((category) => {
        const Icon = category.icon;

        return (
          <NavLink
            key={category.to}
            to={category.to}
            viewTransition // 👈 Activa la transición nativa del navegador al navegar
            style={{ viewTransitionName: `cat-${category.id}` }} // 👈 Identifica cada botón para animar su posición
            className={({ isActive }) =>
              `flex items-center py-2 rounded-xl hover:cursor-pointer ${
                isActive
                  ? "bg-active text-white px-4 order-first mr-auto"
                  : "bg-defuse text-gray px-2.5 order-2"
              }`
            }
          >
            {({ isActive }) => (
              <div className="flex items-center">
                {/* Ícono */}
                <div
                  className={
                    category.hasCircleBg
                      ? "bg-fondo rounded-full p-1 shrink-0"
                      : "shrink-0 flex items-center justify-center"
                  }
                >
                  <Icon
                    size={category.iconSize}
                    className={
                      category.hasCircleBg
                        ? isActive
                          ? "text-olive"
                          : "text-gray"
                        : ""
                    }
                  />
                </div>

                {/* Texto */}
                {isActive && (
                  <p className="whitespace-nowrap font-medium ml-2">
                    {category.label}
                  </p>
                )}
              </div>
            )}
          </NavLink>
        );
      })}
    </section>
  );
}
