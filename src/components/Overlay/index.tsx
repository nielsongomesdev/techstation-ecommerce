interface OverlayProps {
  children: React.ReactNode;
  title?: string;
  subtitle: string;
  className?: string;
  headingLevel?: "h1" | "h2";
}

export const Overlay = ({ children, title, subtitle, className, headingLevel = "h2" }: OverlayProps) => {
  const Heading = headingLevel;

  return (
    <div className={`absolute w-full flex items-center text-center ${className}`}>
      <div className="flex flex-col items-center text-white w-full max-w-97 px-3 md:px-0">
        {title && (
          <p className="text-xl font-medium leading-normal tracking-wider mb-2.5">
            {title}
          </p>
        )}
        <Heading className="text-lg md:text-2xl leading-tight md:leading-9 tracking-wide md:tracking-widest mb-6 md:mb-10">
          {subtitle}
        </Heading>

        <div className="flex gap-3.5">{children}</div>
      </div>
    </div>
  );
};
