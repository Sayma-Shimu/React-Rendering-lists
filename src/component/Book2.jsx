const books = [
    { title: 'JavaScript Basics', available: true, id: 1 },
    { title: 'React for Beginners', available: false, id: 2 },
    { title: 'Python Crash Course', available: true, id: 3 },
    { title: 'Data Structures', available: false, id: 4 },
    { title: 'Machine Learning 101', available: true, id: 5 },
];


const Book2 = () => {
    let book = books.map((item) => {
        return (
            <>
                <ul key={item.id}>
                    <li className={`${item.available ? "text-3xl text-green-600" : "text-gray-500 font-bold"}`}>
                        {item.title}
                    </li>
                </ul>
            </>
        )

    })
    return (
        <>
            {book}
        </>
    )
}

export default Book2