import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="max-w-full mx-auto px-6 lg:px-8">
      {children}
    </div>
  );
};

export default Container;

