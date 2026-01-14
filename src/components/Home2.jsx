import { useNavigate } from 'react-router-dom'

function Home2({ image, price, name }) {
    const navigate = useNavigate()
    return (

        <div className="product-card"
            onClick={() => {
                navigate('/product')
            }}
            style={{ cursor: "pointer" }}
        >
            <img src={image} alt={name} />
            <p className="product-name">{name}</p>
            <p className="product-price">{price}</p>
        </div>


    )
}

export default Home2;