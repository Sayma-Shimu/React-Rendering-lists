const products = [
    { title: 'Cabbage', isFruit: false, id: 1 },
    { title: 'Garlic', isFruit: false, id: 2 },
    { title: 'Apple', isFruit: true, id: 3 },
    { title: 'Mango', isFruit: true, id: 4 },
    { title: 'Potato', isFruit: false, id: 5 },
];



const Product = () => {
    let ponno = products.map((item) => {
        return <>
            <ul>
                <li className={`${item.isFruit ? 'text-green-600' : 'text-red-700'} text-center mt-4`}>
                    {item.title}
                </li>
            </ul>
        </>

    })

    return (
        <div>{ponno}</div>
    )
}

export default Product