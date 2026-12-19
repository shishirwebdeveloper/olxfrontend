const Product = (props)=>{
    return <div style={{border:"2px solid #898787", margin:"20px",padding:"10px"}}>
    <h2>{props.productdata.name}</h2>
    <h3>{props.productdata.price}</h3>
    <div><img src={props.productdata.image} width="50" height="60"/></div>
    <p>{props.productdata.description}</p>
    </div>
}

export default Product;


// const Product = (props)=>{
//     return <>
//     <h2>{props.name}</h2>
//     <h3>{props.price}</h3>
//     <p>{props.description}</p>
//     </>
// }

// export default Product;