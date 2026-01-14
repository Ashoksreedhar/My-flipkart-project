const Home5 = ({image,price,name}) => {
    return (
         <div className="home5">
            <img src={image} alt={name} />
            <p className="home4-name">{name}</p>
            <p className="home4-price">{price}</p>
        </div>
    )
}

export default Home5;