export default function PriceTag({price,currency}){
    return(<div className="price-tag">
        <span className="price">{price}</span>
        <span className="currency">{currency}</span>
    </div>)
}