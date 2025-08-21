const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
  { title: 'Mango', isFruit: true, id: 4 },
  { title: 'Potato', isFruit: false, id: 5 },
];


const Product2 = () => {
    let item = products.map((product)=>{
        return <>
<ul>
    <li className={`${product.isFruit? 'text-green-600' : 'text-red-500'}`}>
        {product.id}.  {product.title}</li>
</ul>
        </>
    })

  return (
    <div>{item}</div>
  )
}

export default Product2