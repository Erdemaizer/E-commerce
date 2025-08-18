import type { FC } from "react";
import ArrowLeftIcon from "../../../assets/icons/arrow-left.svg?react";

import "./pagination.css";

type Pagination = {
    readonly classname?: string,
}

export const Pagination : FC<Pagination> = ({ classname }) => {

    const renderPageNumbers = () => {
        const pages = [];

        for(let i = 0; i < 10; i++){
            if(i === 3)
                pages.push(<a href="#" className="pagination__item pagination__j-page pagination__j-page_active">{i}</a>)
            else
                pages.push(<a href="#" className="pagination__item pagination__j-page">{i}</a>)
        }

        return pages;
    }

    return(
        <article className={`pagination ${classname}`}>
            <a href="#" className="pagination__item pagination__prev pagination__item_disabled">
                <ArrowLeftIcon />
                Previous page
            </a>
            {renderPageNumbers()}
            <a href="" className="pagination__item pagination__next">
                Next page
                <ArrowLeftIcon className="arrow-next"/>
            </a>
        </article>
    )
}