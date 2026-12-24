const Footer = () => (
  <footer className="border-t border-secondary-foreground/10 bg-secondary px-6 py-6">
    <p className="text-center text-sm text-secondary-foreground/60">
      Dimitrije Stamenković <span className="px-2 text-primary">·</span> © {new Date().getFullYear()}
    </p>
  </footer>
);

export default Footer;
