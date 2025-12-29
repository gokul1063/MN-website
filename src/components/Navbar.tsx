import Container from "../layout/Container";

const Navbar = () => {
  return (
    <header className="w-full bg-background border-b border-border z-50">
      <Container>
        <div className="h-16 flex items-center justify-between">
          <div className="text-xl font-semibold text-primary">
            ElectroCore
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a className="text-text-light hover:text-primary">Products</a>
            <a className="text-text-light hover:text-primary">Features</a>
            <a className="text-text-light hover:text-primary">About</a>
          </nav>

          <button className="hidden md:block bg-primary text-text-inverse px-5 py-2 rounded-md">
            Contact
          </button>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;

