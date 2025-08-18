import MenuIcon from '../../../shared/assets/icons/menu.svg?react';
import Logo  from '../../../shared/assets/icons/logo.svg?react';
import { Search } from '../../../features/search/index';
import LocationIcon from '../../../shared/assets/icons/location.svg?react';
import CartIcon from '../../../shared/assets/icons/cart.svg?react';
import LogoutIcon from '../../../shared/assets/icons/logout.svg?react';
import LineIcon from '../../../shared/assets/icons/line.svg?react'
import { NavIcon } from '../../../shared/ui/navIcon/index';

import './header.css';

export const Header = () => {
    return (
        <article className="header">
            <section className="menu">
                <button className="menu__button">
                    <MenuIcon className="menu__icon"/>
                </button>
                <Logo />
            </section>
            <Search />
            <nav className='nav'>
                <ul className='nav__content'>
                    <li className='nav__elem'>
                        <NavIcon Href={'#'} Icon={LocationIcon} Title={'Address'} />
                    </li>
                    <LineIcon />
                    <li className='nav__elem'>
                        <NavIcon Href={'#'} Icon={CartIcon} Title={'Cart'} />
                    </li>
                    <LineIcon />
                    <li className='nav__elem'>
                        <NavIcon Href={'#'} Icon={LogoutIcon} Title={'Sign out'} />
                    </li>
                </ul>
            </nav>
        </article>
    )
}