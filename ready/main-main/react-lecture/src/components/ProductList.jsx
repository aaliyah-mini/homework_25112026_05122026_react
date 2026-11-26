function ProductList({products})
{
    return (
        <ul>
            {
            products.map(product => (
            <ul key={product.inStock}>
                 <p>ID: {product.id}</p>
                 <p>Название товара: {product.title}</p> 
                 <p>Цена товара: {product.price}</p>
                 <p>Категория товара: {product.category}</p>
                 <p>В наличии: {product.inStock ? "В наличии" : "Отсутствует"}</p>
            </ul>))    
            }
        </ul>
    )
}

export default ProductList;