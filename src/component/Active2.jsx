const employees = [
  { name: 'Hasan', active: true, id: 1 },
  { name: 'Jamal', active: false, id: 2 },
  { name: 'Kamal', active: true, id: 3 },
  { name: 'Rina', active: false, id: 4 },
  { name: 'Tania', active: true, id: 5 },
];

const Active2 = () => {
    let employee = employees.map((activee)=>{
        return <>
        <ul key= {activee.id}>
            <li className={`${activee.active?'text-green-400':'text-red-700'}`}>
                {activee.id}. {activee.name}</li>
        </ul>
        </>
    })

  return (
    <div>{employee}</div>
  )
}

export default Active2