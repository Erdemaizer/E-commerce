import type { FC } from "react";
import BananaImg from "../../../shared/assets/images/banana.webp";

import "./productCard.css";

type ProductCardType = {
    readonly id: string,
    readonly title: string,
    readonly price: string,
}

export const ProductCard : FC<ProductCardType> = ({ title, price }) => {
    return(
        <article className="product-card">
            <img className="product-card__img" src={BananaImg} alt="product-card-image" />
            <section className="product-card__text">
                <p>{title}</p>
                <p>{price}</p>
            </section>
        </article>
    )
}