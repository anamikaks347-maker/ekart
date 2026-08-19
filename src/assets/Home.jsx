import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard.jsx";

function Home({ setCart }) {
    const [products, setproducts] = useState([]);

    useEffect(() => {
        fetch(" https://ekart-backend-5.onrender.com/products")
            .then(response => response.json())
            .then(data => {
                setproducts(data);
            });
    }, []);

    return (
        <>
            <div className="container py-3">

                <h2 className="text-center mb-4">Products</h2>

                <div className="row g-3">
                    {products.map(item => (
                        <div
                            className="col-6 col-sm-4 col-md-4 col-lg-3"
                            key={item.id}
                        >
                            <ProductCard
                                product={item}
                                setCart={setCart}
                            />
                        </div>
                    ))}
                </div>

            </div>
        </>
    );
}

export default Home;