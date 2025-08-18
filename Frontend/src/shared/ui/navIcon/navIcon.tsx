import type { FC } from 'react';

import './navIcon.css';

type NavIconType = {
    readonly Href: string,
    readonly Icon: React.FunctionComponent<
        React.SVGProps<SVGSVGElement> & {
            title?: string | undefined
        }
    >,
    readonly Title: string
}

export const NavIcon : FC<NavIconType>= ({ Href, Icon, Title }) => {
    return (
        <a className="nav-link" href={Href}>
            <Icon className='nav-link__icon'/>
            <p className='nav-link__title'>{Title}</p>
        </a>
    );
};
