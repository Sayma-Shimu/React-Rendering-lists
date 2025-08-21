const students = [
  { name: 'Rahim', marks: 85, id: 1 },
  { name: 'Karim', marks: 32, id: 2 },
  { name: 'Sadia', marks: 67, id: 3 },
  { name: 'Joya', marks: 40, id: 4 },
  { name: 'Nadim', marks: 25, id: 5 },
];


const Mark = () => {
  
  const getStudent = students.map((student)=>{
    return(
    <ul  key={student.id}>
        <li className={`${student.marks>=40?"text-green-700":"text-red-700"}`}>
          {student.id}-{student.name}

        </li>
    </ul>

    )
  })
  
  
    return (
    <div>{getStudent}</div>
  )
}

export default Mark