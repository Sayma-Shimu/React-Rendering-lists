const students = [
    { name: 'Rahim', marks: 85, id: 1 },
    { name: 'Karim', marks: 32, id: 2 },
    { name: 'Sadia', marks: 67, id: 3 },
    { name: 'Joya', marks: 40, id: 4 },
    { name: 'Nadim', marks: 25, id: 5 },
];


const List = () => {
    let total = students.map((student) => {

        return (
            <>
                <ul key={student.id}>
                    <li className={`${student.marks >= 40 ? "text-orange-600" : "text-blue-600"}`}>
                        {student.id}. {student.name} - {student.marks}
                    </li>

                </ul>
            </>
        )
    })

    return (
        <div>{total}</div>
    )
}

export default List