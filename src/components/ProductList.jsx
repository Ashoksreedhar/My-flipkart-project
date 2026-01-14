import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'
import './Productlist.css'


const Productlist = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate()


    useEffect(() => {
        async function fetchProducts() {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setProducts(data)
            console.log(data);
        }
        fetchProducts()
    }, [])

    return (
        <ul className="cards-wrapper">
            {
                products.map((product) => {
                    return (
                        <li key={product.id}
                            onClick={() => {
                                navigate(`/product/${product.id}`)
                            }}
                            style={{ cursor: "pointer" }}
                        >
                            <div className="container-product">
                                <div className="product-image">
                                    <img src={product.image} alt="" />
                                </div>

                                <div className="right-seciton">
                                    <h1 className="product-name tittle">{product.title}</h1>
                                    <p className='product-rate tittle'>
                                        {product?.rating?.rate} ({product?.rating?.count} Ratings)
                                    </p>
                                    <p className="product-cat tittle">{product.category}</p>
                                    <p className="product-dec">{product.description}</p>
                                </div>

                                <div className="price-section">
                                    <p className='product-price'>₹{product.price}</p>
                                </div>
                            </div>
                        </li>
                    )
                })
            }
        </ul>
    )
}

export default Productlist;