import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "../../pages/home/index";
import { useContext } from "react";
import { Layout } from "../layout/index";
import { ThemeContext } from "../../entities/theme/index";

import '../styles/index.css';

const router = createBrowserRouter([
    {
        Component: Layout,
        children: [
            {   
                index: true,
                Component: HomePage,
            },
        ]
        
    }
]);

export const AppRouter = () => {
    const { theme } = useContext(ThemeContext);

    return(
        <section className={`app app_${theme}`}>
            <RouterProvider router={router}/>
        </section>
    )
}