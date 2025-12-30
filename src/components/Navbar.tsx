import Container from "../layout/Container";


const Navbar = () => {
  return (
    <header className="w-full bg-background border-b border-border z-50">
      <Container>
        <div className="w-full h-16 flex items-center justify-between">
          <div className="text-xl font-semibold text-[#8A3A3A] ">
            FPIP LIMITED
          </div>
            <nav className="flex gap-6">
              <a className="p-2 relative group cursor-pointer text-[#8A3A3A] font-semibold">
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

              <a className="p-2 relative group cursor-pointer text-[#8A3A3A] font-semibold">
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

              <a className="p-2 relative group cursor-pointer text-[#8A3A3A] font-semibold">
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

              <a className="p-2 relative group cursor-pointer text-[#8A3A3A] font-semibold">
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

