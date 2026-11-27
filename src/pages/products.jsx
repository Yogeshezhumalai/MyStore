import './Products.css';
function products(){
    return(
        <div className="products-container">
            <ProductCard
            image="https://image.made-in-china.com/2f0j00bczCjreMkPkn/6-7-Inch-Screen-Android-Smartphone-Dual-SIM-4000mAh-4G-Smart-Mobile-Phone.webp"
            title="smartphone"
            price="4999" />
        </div>
    )
}
function ProductCard(props){
    return(
        <div className="product-card">
            <h2>{props.title}</h2>
            <img src={props.image} alt={props.title}/>
            <p>priceL: ${props.price}</p>
        </div>
    )
}
export default products;