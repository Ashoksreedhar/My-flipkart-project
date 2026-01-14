import Productlist from "./ProductList";

function ProductShow() {
    return (
        <>
            <div className="container-box">
                <aside className="left-side">
                    <div className="heading">
                        <h2>Filters</h2>
                    </div>
                    <div className="catgory">
                        <h6>CATEGORIES</h6>

                        <div>

                            <ul id="myUL">
                                <li><a href="#">Clothing</a></li>
                                <li><a href="#">Electronics</a></li>

                                <li><a href="#">Jewelery</a></li>
                                <li><a href="#">Men's-Clothing</a></li>
                                <li><a href="#">Women's-Clothing</a></li>

                           
                            </ul>

                        </div>
                    </div>


                </aside>

                <main className="products">
                    <div>

                    </div>
                    <Productlist />
                </main>

            </div>


        </>
    )
}

export default ProductShow;