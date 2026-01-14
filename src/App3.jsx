import Home2 from "./components/Home2"

function App3() {

    return (
        <div className="main-wrapper">

            <div className="left-section">
                <h2 className="title">Best deals on smartphones</h2>

                <div className="products-row">
                    <Home2
                     
                        image="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/o/d/1/-original-imahggetmzzanrty.jpeg?q=60"
                        name="Apple iPhone 16"
                        price="From ₹55,999*"
                    />
                    <Home2
                        image="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/f/a/6/-original-imahfz2tnafhmagr.jpeg?q=60"
                        name="Galaxy S24 5G"
                        price="From ₹40,999"
                    />
                    <Home2
                        image="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/z/u/l/-original-imahhqjwyzsjyfvn.jpeg?q=60"
                        name="Motorola G57 Power"
                        price="Just ₹13,999*"
                    />
                    <Home2
                        image="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/m/n/v/-original-imahavdveeghweea.jpeg?q=60"
                        name="Vivo T4x 5G"
                        price="From ₹14,999*"
                    />
                    <Home2
                        image="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/o/2/g/-original-imahbr2cz5apcwze.jpeg?q=60"
                        name="Poco C75 5G"
                        price="Just ₹7,999"
                    />
                </div>
            </div>

            {/* RIGHT BANNER */}
            <div className="right-banner">
                <img
                    src="https://rukminim2.flixcart.com/fk-p-flap/1060/1620/image/ce3cf81edb760559.jpg?q=60"
                    alt="Flight booking"
                />
            </div>
        </div>
    )

}

export default App3