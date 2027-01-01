import IconMenu from "@/assets/images/icone-menu.png";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { PiSignOutLight } from "react-icons/pi";

import type { NavLink } from "../Header";
import { useAuth } from "../../contexts/AuthContext/AuthContext";
import { useDialogBehavior } from "../../hooks/useDialogBehavior";

interface MenuMobileProps {
  navLinks: NavLink[];
}

const itemClassName = "flex min-h-11 items-center text-lg hover:text-primary transition-colors";

export const MenuMobile = ({ navLinks }: MenuMobileProps) => {
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false);

  const { isAuthenticated, user, signOut } = useAuth();

  const closeMenu = () => setMenuIsOpen(false);
  const drawerRef = useDialogBehavior<HTMLDivElement>(menuIsOpen, closeMenu);

  const handleSignOut = async () => {
    await signOut();
    closeMenu();
  };

  return (
    <>
      <button
        type="button"
        className="cursor-pointer flex items-center justify-center w-11 h-11 rounded-full hover:bg-surface transition-colors"
        onClick={() => setMenuIsOpen(true)}
        aria-label="Abrir menu"
        aria-haspopup="dialog"
        aria-expanded={menuIsOpen}
      >
        <img src={IconMenu} alt="" aria-hidden="true" className="block w-5 h-5 object-contain" />
      </button>

      <div
        className={`${menuIsOpen ? "bg-black/70 visible" : "bg-transparent invisible"} fixed inset-0 z-30 transition-all duration-300 ease-in-out`}
        onClick={closeMenu}
      >
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          tabIndex={-1}
          className={`${menuIsOpen ? "translate-x-0" : "-translate-x-full"} absolute top-0 bottom-0 left-0 bg-white text-text transition-transform duration-300 ease-out w-full max-w-sm outline-none`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-black py-4 px-5 text-white flex items-center justify-between gap-3">
            {isAuthenticated ? (
              <p className="flex items-center gap-3 min-h-11">
                <FaRegUserCircle className="h-6 w-6" aria-hidden="true" />
                Olá, {user?.firstName || "cliente"}
              </p>
            ) : (
              <Link to="/sign-in" className="flex items-center gap-3 min-h-11" onClick={closeMenu}>
                <FaRegUserCircle className="h-6 w-6" aria-hidden="true" />
                Olá! Faça seu login
              </Link>
            )}

            <button
              type="button"
              className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"
              onClick={closeMenu}
              aria-label="Fechar menu"
            >
              <IoMdClose className="text-2xl" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu principal">
            <ul className="p-5 overflow-y-auto flex flex-col gap-1">
              <li>
                <Link to="/products" className={itemClassName} onClick={closeMenu}>
                  Todos os produtos
                </Link>
              </li>

              {navLinks.map((link) => (
                <li key={link.slug}>
                  <Link
                    to="/products/category/$category"
                    params={{ category: link.slug }}
                    className={itemClassName}
                    onClick={closeMenu}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              <li>
                <Link to="/our-stores" className={itemClassName} onClick={closeMenu}>
                  Nossas lojas
                </Link>
              </li>
              <li>
                <Link to="/about" className={itemClassName} onClick={closeMenu}>
                  Sobre
                </Link>
              </li>

              {isAuthenticated ? (
                <li className="mt-4 border-t border-surface-alt pt-4">
                  <button type="button" onClick={handleSignOut} className={`${itemClassName} cursor-pointer gap-2`}>
                    Sair
                    <PiSignOutLight className="w-6 h-6" aria-hidden="true" />
                  </button>
                </li>
              ) : (
                <li className="mt-4 border-t border-surface-alt pt-4">
                  <Link to="/sign-up" className={itemClassName} onClick={closeMenu}>
                    Criar conta
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};
