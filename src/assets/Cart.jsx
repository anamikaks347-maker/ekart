import React from "react";
import { FaRegTrashAlt } from "react-icons/fa";

function Cart({ cart, setCart }) {

    // Grand Total
    const grandTotal = cart.reduce(
        (sum, item) => sum + Number(item.price) * Number(item.quantity),
        0
    );


    // Increase Quantity
    const increaseQuantity = async (item) => {

        try {

            const response = await fetch(
                `https://ekart-backend-5.onrender.com/cart/${item.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        quantity: Number(item.quantity) + 1
                    })
                }
            );

            const updatedItem = await response.json();

            setCart(
                cart.map(product =>
                    product.id === item.id
                        ? updatedItem
                        : product
                )
            );

        } catch (error) {
            console.log(error);
        }
    };


    // Decrease Quantity
    const decreaseQuantity = async (item) => {

        if (Number(item.quantity) <= 1) {
            return;
        }

        try {

            const response = await fetch(
                `https://ekart-backend-5.onrender.com/cart/${item.id}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        quantity: Number(item.quantity) - 1
                    })
                }
            );

            const updatedItem = await response.json();

            setCart(
                cart.map(product =>
                    product.id === item.id
                        ? updatedItem
                        : product
                )
            );

        } catch (error) {
            console.log(error);
        }
    };


    // Delete Product
    const deleteProduct = async (item) => {

        try {

            await fetch(
                `https://ekart-backend-5.onrender.com/cart/${item.id}`,
                {
                    method: "DELETE"
                }
            );

            setCart(
                cart.filter(product =>
                    product.id !== item.id
                )
            );

        } catch (error) {
            console.log(error);
        }
    };


    return (
        <div className="container py-4">

            {/* Heading */}
            <h2 className="text-center fw-bold mb-4">
                Cart Summary
            </h2>


            {/* Empty Cart */}
            {cart.length === 0 ? (

                <div className="text-center py-5">

                    <h5 className="text-muted">
                        Your cart is empty
                    </h5>

                </div>

            ) : (

                <>

                    {/* Cart Items */}

                    {cart.map((item, index) => {

                        const itemTotal =
                            Number(item.price) *
                            Number(item.quantity);

                        return (

                            <div
                                className="card shadow-sm mb-3"
                                key={item.id}
                            >

                                <div className="card-body">

                                    <div className="row align-items-center g-3">


                                        {/* SL NO */}
                                        <div className="col-6 col-md-1">

                                            <small className="text-muted">
                                                SL.NO
                                            </small>

                                            <div className="fw-bold">
                                                {index + 1}
                                            </div>

                                        </div>


                                        {/* IMAGE */}
                                        <div className="col-6 col-md-2 text-center">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                style={{
                                                    width: "75px",
                                                    height: "75px",
                                                    objectFit: "contain"
                                                }}
                                            />

                                        </div>


                                        {/* PRODUCT */}
                                        <div className="col-12 col-md-3">

                                            <small className="text-muted">
                                                Product
                                            </small>

                                            <h6 className="mb-0 mt-1">
                                                {item.title}
                                            </h6>

                                        </div>


                                        {/* QUANTITY */}
                                        <div className="col-6 col-md-2">

                                            <small className="text-muted">
                                                Quantity
                                            </small>

                                            <div className="d-flex align-items-center gap-2 mt-2">

                                                <button
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() =>
                                                        decreaseQuantity(item)
                                                    }
                                                >
                                                    −
                                                </button>

                                                <span
                                                    className="border rounded px-3 py-1 fw-bold"
                                                >
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    className="btn btn-sm btn-outline-success"
                                                    onClick={() =>
                                                        increaseQuantity(item)
                                                    }
                                                >
                                                    +
                                                </button>

                                            </div>

                                        </div>


                                        {/* ITEM TOTAL */}
                                        <div className="col-6 col-md-2">

                                            <small className="text-muted">
                                                Total Price
                                            </small>

                                            <h6 className="text-success fw-bold mb-0 mt-1">
                                                ${itemTotal.toFixed(2)}
                                            </h6>

                                        </div>


                                        {/* DELETE */}
                                        <div className="col-12 col-md-2 text-md-end">

                                            <button
                                                className="btn btn-sm btn-danger"
                                                onClick={() =>
                                                    deleteProduct(item)
                                                }
                                            >
                                                <FaRegTrashAlt />
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        );
                    })}


                    {/* GRAND TOTAL */}

                    <div className="card shadow-sm mt-4">

                        <div className="card-body">

                            <div className="d-flex justify-content-end align-items-center">

                                <h5 className="mb-0 fw-bold">
                                    Grand Total:
                                </h5>

                                <h4 className="mb-0 ms-3 text-success fw-bold">
                                    ${grandTotal.toFixed(2)}
                                </h4>

                            </div>

                        </div>

                    </div>

                </>

            )}

        </div>
    );
}

export default Cart;