import type { FC, InputHTMLAttributes } from "react"

import './input.css';

type InputType = {
    readonly classname?: string,
} & InputHTMLAttributes<HTMLInputElement>

export const Input : FC<InputType> = ({ placeholder = "Type here...", className }) => {
    return(
        <input className={`input ${className}`} type="text" placeholder={placeholder}/>
    )
}