import React from "react";

function ProductCard({ product, setCart }) {

    const addToCart = async () => {
        try {
            const response = await fetch("https://ekart-backend-5.onrender.com/cart");
            const cart = await response.json();

            const existingProduct = cart.find(
                item => String(item.productId) === String(product.id)
            );

            if (existingProduct) {

                await fetch(
                    `https://ekart-backend-5.onrender.com/cart/${existingProduct.id}`,
                    {
                        method: "PATCH",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            quantity: Number(existingProduct.quantity) + 1
                        })
                    }
                );

            } else {

                await fetch("https://ekart-backend-5.onrender.com/cart", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        productId: product.id,
                        title: product.title,
                        price: product.price,
                        image: product.image,
                        quantity: 1
                    })
                });
            }

            const updatedResponse = await fetch(
                "https://ekart-backend-5.onrender.com/cart"
            );

            const updatedCart = await updatedResponse.json();

            setCart(updatedCart);

        } catch (error) {
            console.log("Cart error:", error);
        }
    };

    return (
        <div className="card h-100 shadow-sm">

            <div
                className="d-flex justify-content-center align-items-center p-2"
                style={{ height: "150px" }}
            >
                <img
                    src={product.image}
                    alt={product.title}
                    style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "contain"
                    }}
                />
            </div>

            <div className="card-body p-2 d-flex flex-column">

                <h6
                    className="card-title small"
                    style={{
                        height: "38px",
                        overflow: "hidden"
                    }}
                >
                    {product.title}
                </h6>

                <p
                    className="card-text text-muted small"
                    style={{
                        height: "42px",
                        overflow: "hidden"
                    }}
                >
                    {product.description}
                </p>

                <h6 className="text-success small mb-2">
                    ${product.price}
                </h6>

                <button
                    className="btn btn-primary btn-sm mt-auto"
                    onClick={addToCart}
                >
                    Add to Cart
                </button>

            </div>
        </div>
    );
}

export default ProductCard;