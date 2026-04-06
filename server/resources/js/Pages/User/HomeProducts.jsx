import React from "react";
import ProductCard from "Components/atoms/ProductCard";

export default function HomeProducts({ products = [] }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {products.length > 0 ? (
                products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))
            ) : (
                <div className="col-span-full py-40 text-center opacity-30 tracking-[0.5em] uppercase text-[10px]">
                    Collection being curated...
                </div>
            )}
        </div>
    );
}
