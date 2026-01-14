
import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'


function ProductBuypage() {
    const params = useParams();
    const id = params.id
    const [product, setProduct] = useState({});


    useEffect(() => {
        async function fetchProduct() {
            const response = await axios(`https://fakestoreapi.com/products/${id}`)
            setProduct(response.data)

        }
        fetchProduct()
    }, [id]);

    return (
        <>
          
            <div className="container-list">
                <div class="left-1">
                    <div class="product-image-1">
                        <img src={product.image} alt="" />
                    </div>

                    <div class="button-1">
                        <button class="button1">ADD TO CART</button>
                        <button class="button2">BY NOW</button>
                    </div>
                </div>


                <div class="right-1">
                    <div class="items">
                        <a href="">Home</a>
                        <a href="">Mobile..</a>
                        <a href="">Apple Mobiles</a>
                        <a href="">Apple iphone...</a>
                    </div>
                    <div class="tittle1">
                        <p>{product.title}</p>
                    </div>

                    <div class="ratings-1">
                        <p>
                            {product?.rating?.rate} ({product?.rating?.count} Ratings)
                        </p>
                    </div>
                    <div class="price-1">
                        <h1>₹{product.price}</h1>
                    </div>

                    <h6>Availabel offers</h6>

                    <div class="bank">


                        <p><span class="bank1">Bank Offer</span> 5% cashback on Axis Bank Flipkart Debit Card up to
                            ₹750T&C</p>

                        <p><span class="bank1">Bank Offer</span> 5% cashback on Flipkart SBI Credit Card upto ₹4,000
                            per calendar
                            quarterT&C
                        </p>
                        <p><span class="bank1"> Bank Offer</span> 5% cashback on Flipkart Axis Bank Credit Card upto
                            ₹4,000 per
                            statement
                            quarterT&C</p>
                        <p><span class="bank1">Bank Offer</span> Up To ₹50 Cashback on BHIM Payments App. Min Order
                            Value ₹199.
                            Offer Valid
                            Once
                            Per UserT&C</p>
                    </div>
                </div>


            </div>

        </>
    );
};

export default ProductBuypage;