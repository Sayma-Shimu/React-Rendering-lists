const courses = [
  { title: 'Web Development', isPaid: true, id: 1 },
  { title: 'Basic English', isPaid: false, id: 2 },
  { title: 'Data Science', isPaid: true, id: 3 },
  { title: 'Digital Marketing', isPaid: false, id: 4 },
  { title: 'Graphic Design', isPaid: true, id: 5 },
];


const Course = () => {
    let skill = courses.map((learn)=>{
        return <>
        <ul key = {learn.id}>
            <li className={`${learn.isPaid?'text-blue-700': 'text-green-600'} text-center`}>
                {learn.title}
                </li>
        </ul>
        </>

    })

  return (
    <div>{skill}</div>
  )
}

export default Course