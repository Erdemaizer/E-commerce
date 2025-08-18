import { useContext } from "react"
import { ThemeContext } from "../context/themeContext"

import './themeIcon.css';

export const ThemeIcon = () => {
    const { toggleTheme } = useContext(ThemeContext);

    return(
        <article className="theme-icon" onClick={() => toggleTheme!()}> 
        </article>
    )
}