import type { FC, JSX } from "react";
import { ThemeProvider } from "../../entities/theme/index";

type ProvidersType = {
    readonly children: JSX.Element;
};

export const Providers: FC<ProvidersType> = ({ children }) => {
    return <ThemeProvider>{children}</ThemeProvider>;
};
