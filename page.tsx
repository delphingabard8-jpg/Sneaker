
export default function Home() {
  const products = [
    { id: 1, name: "Nike Air Max", price: 149 },
    { id: 2, name: "Adidas Forum", price: 119 }
  ];

  return (
    <div style={{ padding: 20 }}>
      <h1>SneakShop</h1>
      <div style={{ display: "grid", gap: 10 }}>
        {products.map(p => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: 10 }}>
            <h3>{p.name}</h3>
            <p>{p.price} €</p>
            <button>Ajouter</button>
          </div>
        ))}
      </div>
    </div>
  );
}
