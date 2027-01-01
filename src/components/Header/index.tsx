import Logo from "@/assets/images/logo.png";
import IconUser from "@/assets/images/icon-user.png";
import { Link } from "@tanstack/react-router";
import { MenuMobile } from "../MenuMobile";
import { CartButton } from "../CartButton";
import { CartDrawer } from "../CartDrawer";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext/AuthContext";
import { PiSignOutLight } from "react-icons/pi";

export interface NavLink {
  name: string;
  slug: string;
}

const navLinks: NavLink[] = [
  { name: "Teclados", slug: "teclados" },
  { name: "Mouses", slug: "mouses" },
  { name: "Monitores", slug: "monitores" },
];

const linkClassName = "transition-colors hover:text-accent";
const activeLinkProps = { className: "text-primary font-medium", "aria-current": "page" as const };

export const Header = () => {
  const [cartIsOpen, setCartIsOpen] = useState<boolean>(false);
  const { isAuthenticated, isLoading, user, signOut } = useAuth();

  return (
    <div className="relative">
      <header className="fixed top-5 left-0 right-0 z-10 mx-3 md:mx-10">
        <div className="bg-white text-text max-w-330 mx-auto flex justify-between items-center gap-4 py-3 px-5 md:px-7 rounded-2xl mt-5 shadow-sm">
          <Link to="/" className="flex items-center shrink-0" aria-label="TechStation, página inicial">
            <span
              aria-hidden="true"
              className="block h-10 w-36 bg-primary"
              style={{
                WebkitMaskImage: `url(${Logo})`,
                maskImage: `url(${Logo})`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}
            />
          </Link>

          <nav className="hidden lg:block" aria-label="Categorias">
            <ul className="flex gap-6 xl:gap-10">
              <li>
                <Link
                  to="/products"
                  className={linkClassName}
                  activeOptions={{ exact: true }}
                  activeProps={activeLinkProps}
                >
                  Produtos
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.slug}>
                  <Link
                    to="/products/category/$category"
                    params={{ category: link.slug }}
                    className={linkClassName}
                    activeProps={activeLinkProps}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Institucional e conta">
            <ul className="flex gap-2 md:gap-6 xl:gap-8 items-center">
              <li className="hidden lg:block">
                <Link to="/our-stores" className={linkClassName} activeProps={activeLinkProps}>
                  Nossas lojas
                </Link>
              </li>
              <li className="hidden lg:block">
                <Link to="/about" className={linkClassName} activeProps={activeLinkProps}>
                  Sobre
                </Link>
              </li>
              <li className="lg:hidden flex items-center">
                <MenuMobile navLinks={navLinks} />
              </li>
              <li className="hidden lg:flex items-center min-w-11 justify-end">
                {isLoading ? null : isAuthenticated ? (
                  <div className="flex items-center gap-4">
                    <span className="max-w-40 truncate">Olá, {user?.firstName || "cliente"}</span>
                    <button
                      type="button"
                      onClick={signOut}
                      className="cursor-pointer hover:text-accent transition-colors flex items-center gap-2 min-h-11"
                    >
                      Sair
                      <PiSignOutLight className="w-6 h-6" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/sign-in"
                    className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface transition-colors"
                    aria-label="Entrar ou criar conta"
                  >
                    <img src={IconUser} alt="" aria-hidden="true" />
                  </Link>
                )}
              </li>
              <li className="flex items-center">
                <CartButton onClick={() => setCartIsOpen(true)} />
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <CartDrawer isOpen={cartIsOpen} onClose={() => setCartIsOpen(false)} />
    </div>
  );
};
