interface HeaderLink {
  href: string;
  label: string;
}

interface HeaderProps {
  links: HeaderLink[];
  title: string;
}

export type { HeaderLink, HeaderProps };
