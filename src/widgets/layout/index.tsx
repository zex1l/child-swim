import { PropsWithChildren } from "react";

export const Layout = ({children}: PropsWithChildren) => {
  return <div className="px-3 w-full xl:max-w-300 mx-auto lg:px-6">{children}</div>;
};