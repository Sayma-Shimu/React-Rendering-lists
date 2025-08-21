const courses = [
    { title: 'Web Development', isPaid: true, id: 1 },
    { title: 'Basic English', isPaid: false, id: 2 },
    { title: 'Data Science', isPaid: true, id: 3 },
    { title: 'Digital Marketing', isPaid: false, id: 4 },
    { title: 'Graphic Design', isPaid: true, id: 5 },
];


const Courses = () => {
    let subject = courses.map((sub) => {
        return <>
<ul>
    <li className={`${sub.isPaid?'text-blue-800 font-bold':'text-green-400'}`}>
        {sub.id}. {sub.title}
        </li>
</ul>
        </>
    })

    return (
        <div>
            {subject}
        </div>
    )
}

export default Courses