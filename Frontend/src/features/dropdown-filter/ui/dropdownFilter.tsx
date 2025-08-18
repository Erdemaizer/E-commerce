import type { FC } from "react";
import "./dropdownFilter.css";

type DropdownFilterType = {
    readonly classname?: string,
}

export const DropdownFilter : FC<DropdownFilterType> = ({ classname }) => {
    return (
        <article className={`dropdown-filter ${classname}`}>
            By popularity
            <section className="dropdown-filter__content">
                <input type="radio" id="radio1" />
                <label htmlFor="checkbox1">By popularity</label>
                <input type="radio" id="radio2" />
                <label htmlFor="checkbox2">By rating</label>
            </section>
        </article>
    );
};
