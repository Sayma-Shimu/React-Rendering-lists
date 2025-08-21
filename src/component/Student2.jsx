const students = [
    { name: 'Rahim', marks: 85, id: 1 },
    { name: 'Karim', marks: 32, id: 2 },
    { name: 'Sadia', marks: 67, id: 3 },
    { name: 'Joya', marks: 40, id: 4 },
    { name: 'Nadim', marks: 25, id: 5 },
];


const Student2 = () => {
    let total = students.map((mark) => {
        return (
            <>
            <ul key={mark.id}>
                <li className={`${mark.marks >= 40 ? 'text-green-600' : 'text-red-700'}`}>
                    {mark.name}- {mark.marks}

                </li>
            </ul>
            </>
        )
    })

    return (
        <div>{total}</div>
    )
}

export default Student2