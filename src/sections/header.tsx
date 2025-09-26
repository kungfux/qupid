import { ThemeToggle } from '@/components/ui/theme-toggle';
import type { LinkProps } from '@/configuration/types/link-props';

interface HeaderProps {
  logo?: string;
  title?: string;
  links?: Record<string, LinkProps>;
}

const Header: React.FC<HeaderProps> = ({ logo, title, links }) => {
  return (
    <header className="sticky top-0 w-full shadow-md flex flex-row items-center gap-4 z-100 bg-background text-foreground">
      <div className="flex flex-row items-center gap-2 mx-4 my-2">
        {logo && <img src={logo} alt="Logo" className="h-12 mx-auto my-4" />}
        {title && <h1 className="font-bold">{title}</h1>}
      </div>
      <div className="flex flex-row items-center justify-center w-full">
        {links &&
          Object.entries(links).map(([key, link]) => (
            <a key={key} href={link.href} className="mx-4 my-2 hover:underline">
              {link.text}
            </a>
          ))}
      </div>
      <ThemeToggle className="mx-4" />
    </header>
  );
};

export default Header;
