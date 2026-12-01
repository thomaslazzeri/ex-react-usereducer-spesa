const products = [
  { name: 'Mela', price: 0.5 },
  { name: 'Pane', price: 1.2 },
  { name: 'Latte', price: 1.0 },
  { name: 'Pasta', price: 0.7 },
];

const Milestone1 = () => {
  return (
    <div>
      <h1>Prodotti</h1>
      <ul>
        {products.map((p) => {
          return (<li key={p.name}>
            {p.name} - {p.price} €
          </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Milestone1;