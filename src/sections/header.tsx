import type { LinkProps } from '@/configuration/types/link-props';

interface HeaderProps {
  logo?: string;
  title?: string;
  links?: Record<string, LinkProps>;
}

const Header: React.FC<HeaderProps> = ({ logo, title, links }) => {
  return (
    <header className="sticky top-0 w-full shadow-md flex flex-row items-center gap-4 z-100">
      <div className="flex flex-row items-center gap-2 px-4 py-2">
        {logo && <img src={logo} alt="Logo" className="h-12 mx-auto my-4" />}
        {title && <h1 className="font-bold">{title}</h1>}
      </div>
      <div className="flex flex-row items-center justify-center w-full">
        {links &&
          Object.entries(links).map(([key, link]) => (
            <a key={key} href={link.href} className="px-4 py-2 hover:underline">
              {link.text}
            </a>
          ))}
      </div>
    </header>
  );
};

export default Header;
