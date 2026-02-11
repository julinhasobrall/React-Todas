function ProductCard({ nome, preco }) {
    return (
        <div className="product">
            <img src="https://via.placeholder.com/150" />
            <h3>{nome}</h3>
            <p>R$ {preco}</p>
            <button>Comprar</button>
        </div>
    );
}

export default ProductCard;
