const books = [
  { title: 'JavaScript Basics', available: true, id: 1 },
  { title: 'React for Beginners', available: false, id: 2 },
  { title: 'Python Crash Course', available: true, id: 3 },
  { title: 'Data Structures', available: false, id: 4 },
  { title: 'Machine Learning 101', available: true, id: 5 },
];


const Books = () => {
  let  availableBooks = books.map((item) => {
    return( <>
      <ul key = {item.id}>
        <li className= {`${item.available? "text-green-700" : "text-gray-600"} text-center `}>
          {item.id}.  {item.title}
        </li>
      </ul>
    </>)
  })


  return (
    <>
      {availableBooks}
    </>
  )
}

export default Books