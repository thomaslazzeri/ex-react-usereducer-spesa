import { useState } from "react";

const products = [
    { name: 'Mela', price: 0.5 },
    { name: 'Pane', price: 1.2 },
    { name: 'Latte', price: 1.0 },
    { name: 'Pasta', price: 0.7 },
];

const Milestone3 = () => {
    const [addedProducts, setAddedProducts] = useState([]);

    const updateProductQuantity = (productName) => {
        setAddedProducts((prev) =>
            prev.map((item) =>
                item.name === productName
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const addToCart = (product) => {
        const productThere = addedProducts.some((a) => a.name === product.name);

        if (productThere) {
            updateProductQuantity(product.name);
            return;
        }

        setAddedProducts((prev) => [...prev, { ...product, quantity: 1 }]);
    };

    const removeFromCart = (productName) => {
        setAddedProducts((prev) =>
            prev.filter((item) => item.name !== productName)
        );
    };

    const totalToPay = addedProducts.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    return (
        <div>
            <h1>Prodotti</h1>
            <ul>
                {products.map((p) => {
                    return (<li key={p.name}>
                        {p.name} - {p.price.toFixed(2)} €{" "}
                        <button type="button" onClick={() => addToCart(p)}>Aggiungi al carrello</button>
                    </li>
                    );
                })}
            </ul>

            {addedProducts.length > 0 && (
                <div>
                    <h2>Carrello</h2>
                    <ul>
                        {addedProducts.map((a) => {
                            return (
                                <li key={a.name}>
                                    {a.name} - {a.price.toFixed(2)} € - Quantità: {a.quantity}{" "}
                                    <button type="button" onClick={() => removeFromCart(a.name)}>Rimuovi dal carrello</button>
                                </li>
                            );
                        })}
                    </ul>
                    <p>Totale da pagare: {totalToPay.toFixed(2)} €</p>
                </div>
            )}
        </div>
    );
};

export default Milestone3;