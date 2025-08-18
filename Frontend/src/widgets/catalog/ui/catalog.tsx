import { ProductCard } from "../../../entities/productCard/index";
import { DropdownFilter } from "../../../features/dropdown-filter/index";
import { Pagination } from "../../../shared/ui/pagination/index";

import "./catalog.css";

export const Catalog = () => {
    const renderProducts = () => {
        const products = []

        for(let i = 0; i < 30; i++){
            products.push(
                <ProductCard id={`${i}`} title={"Banana"} price={"$15,99"} />
            )
        }
        
        return products;
    }

    return(
        <section className="catalog">
            <section className="filters-block">
                <DropdownFilter />
            </section>
            <section className="products-table">
                {renderProducts()}
            </section>
            <Pagination classname="catalog__pagination"/>
        </section>
        
    )
}