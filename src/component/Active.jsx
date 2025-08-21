const employees = [
  { name: 'Hasan', active: true, id: 1 },
  { name: 'Jamal', active: false, id: 2 },
  { name: 'Kamal', active: true, id: 3 },
  { name: 'Rina', active: false, id: 4 },
  { name: 'Tania', active: true, id: 5 },
];


const Active = () => {
    let active = employees.map((people)=>{
        return <>
        <ul>
            <li className={`${people.active?'text-2xl text-green-500':'text-red-700'} text-center mb-2`}>
              {people.name}</li>
        </ul>
        </>
    })
  return (
    <>{active}</>
  )
}

export default Active