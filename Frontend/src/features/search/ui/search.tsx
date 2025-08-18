import MenuBurgerIcon from "../../../shared/assets/icons/menu-burger.svg?react";
import SearchIcon from "../../../shared/assets/icons/search.svg?react";
import { Input } from "../../../shared/ui/input/index";

import "./search.css";

export const Search = () => {
    return (
        <article className="search-form">
            <SearchIcon />
            <Input className="search-form__input"/>
            <MenuBurgerIcon />
        </article>
    );
};
