import { Link } from "@tanstack/react-router";
import type { FooterMenu } from "../../constants/footer-menus";

interface FooterMenuColumnProps {
  menu: FooterMenu;
}

export const FooterMenuColumn = ({ menu }: FooterMenuColumnProps) => {
  const { title, items, categorySlug } = menu;

  return (
    <nav aria-label={title}>
      <ul className="flex flex-col gap-1">
        <li>
          {categorySlug ? (
            <Link
              to="/products/category/$category"
              params={{ category: categorySlug }}
              className="inline-block py-1 font-bold text-white text-xl hover:text-footer-hover transition-colors"
            >
              {title}
            </Link>
          ) : (
            <p className="py-1 font-bold text-white text-xl">{title}</p>
          )}
        </li>

        {items.map((item) => (
          <li key={item}>
            {categorySlug ? (
              <Link
                to="/products/category/$category"
                params={{ category: categorySlug }}
                className="inline-block py-1 text-gray-light hover:text-white transition-colors text-xl"
              >
                {item}
              </Link>
            ) : (
              <span className="inline-block py-1 text-gray-light text-xl">{item}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};