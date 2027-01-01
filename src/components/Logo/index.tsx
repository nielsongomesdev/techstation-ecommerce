import { Link } from "@tanstack/react-router";
import LogoImage from "@/assets/images/logo.png";

export const Logo = () => {
  return (
    <Link to="/" className="self-center" aria-label="TechStation, página inicial">
      <span
        aria-hidden="true"
        className="block h-10 w-40 bg-primary"
        style={{
          WebkitMaskImage: `url(${LogoImage})`,
          maskImage: `url(${LogoImage})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
        }}
      />
    </Link>
  );
};
