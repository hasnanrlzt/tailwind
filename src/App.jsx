import { useState } from 'react'
import './App.css'
import { TableList } from './TablePost'

function App() {
const [data, setData] = useState([]);
const [list, setList] = useState(""); //value setValue action setAction
  return (
    <div  className="container mx-auto">
      <h1 className="sticky top-0 z-50 bg-white text-4xl font-bold text-red-400 m-0 py-2">Todo List</h1>

      <TableList data={data} setData={setData} list={list} setList={setList} />
    </div>
  )
}
export default App;