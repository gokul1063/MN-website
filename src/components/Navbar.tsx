import Container from "../layout/Container";


const Navbar = () => {
  return (
    <header className="w-full bg-background border-b border-border z-50">
      <Container>
        <div className="w-full h-16 flex items-center justify-between">
          <div className="text-xl font-semibold text-primary">
            FPIP LIMITED
          </div>
            <nav className="flex gap-6">
              <a className="relative group cursor-pointer text-text">
                Home
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[2px]
                    w-0
                    bg-black
                    transition-all duration-300 ease-out
                    group-hover:w-full
                  "
                />
              </a>

              <a className="relative group cursor-pointer text-text">
                Products
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[2px]
                    w-0
                    bg-black
                    transition-all duration-300 ease-out
                    group-hover:w-full
                  "
                />
              </a>

              <a className="relative group cursor-pointer text-text">
                Features
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[2px]
                    w-0
                    bg-black
                    transition-all duration-300 ease-out
                    group-hover:w-full
                  "
                />
              </a>

              <a className="relative group cursor-pointer text-text">
                About
                <span
                  className="
                    absolute left-0 -bottom-1
                    h-[2px]
                    w-0
                    bg-black
                    transition-all duration-300 ease-out
                    group-hover:w-full
                  "
                />
              </a>
            </nav>

        </div>
      </Container>
    </header>
  );
};

export default Navbar;

