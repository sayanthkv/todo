import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import axios from "axios"
import './App.css'

const API_URL = "http://localhost:5000/To-Do";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  const [editInput, setEditInput] = useState("")

  const [editIndex, setEditIndex] = useState(null)



  let fetchUsers = async () => {
    let res = await axios.get(API_URL)
    setUsers(res.data)

  }

  const addUser = async () => {

    await axios.post(API_URL, { name , isCom:true });
    setName("");
    fetchUsers();
  };


  const deleteUser = async (_id) => {
    await axios.delete(`${API_URL}/${_id}`);
    fetchUsers();
    console.log(users)
  };

  //      function handleDelete(ind) {

  //     let del = allData.filter((data,index)=>ind!==index)
  //     setAllData(del)
  // }   

  const onHandleStatus = async (_id ,isCom) => {


    await axios.put(`${API_URL}/updatedstatus/${_id}`, { isCom });
    fetchUsers()

  }

  let handleEdit = (_id) => {

    let res = users.find((user) => user._id == _id);
    setEditInput(res.name)

    setEditIndex(_id)
  }

  const updateUser = async () => {
    
    await axios.put(`${API_URL}/${editIndex}`, { editInput});
    fetchUsers();
    setEditInput("")
    setEditIndex(null)
  }; 


  const onHandleFilter = async (data) => {

    const res = await axios.get(`${API_URL}/updatedfilter/${data}`);
    setUsers(res.data)
    console.log(users)
  }



  useEffect(() => {
    fetchUsers();
  }, []);
  return (
    <>
      <div className="todo-container">
        <div className="header">
          <h1><b>To-Do List</b></h1>
        </div>
        <div className="content">
          <div className="new-task">
            <input type="text" placeholder='Enter a new task..' value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="new-button">
            <button onClick={addUser} className='add-task'>Add Task</button>
          </div>
        </div>
        {editIndex != null && (
          <div className="update-content">
            <div className="update-task">
              <input type="text" placeholder='' value={editInput} onChange={(e) => { setEditInput(e.target.value) }} />
            </div>

            <div className="update-button">
              <button onClick={() => updateUser(editIndex)} className='update-taskbtn'>Update</button>
            </div>

          </div>
        )}


        <div className="filter">
          <button onClick={() => onHandleFilter("all")} className='All'>All</button>
          <button onClick={() => onHandleFilter("pending")} className='Pending'>Pending</button>
          <button onClick={() => onHandleFilter("completed")} className='Completed'>Completed</button>

        </div>
        <div className="newtask-list">

          {users.map((data, index) => (
            <div key={index} className="title" >
              <div className="task-content">
                <p>{data.name}</p>
              </div>

              <div className="update-buttons">
                {data.isCom == true ? <button onClick={() => onHandleStatus(data._id,data.isCom)} className='Status'>Completed</button> : <button onClick={() => onHandleStatus(data._id,data.isCom)} className='Status'>Pending</button>}


                <button onClick={() => handleEdit(data._id)} className='edit-task'>Edit</button>
                <button onClick={() => deleteUser(data._id)} className='delete-task'>Delete</button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </>
  )
}

export default App
