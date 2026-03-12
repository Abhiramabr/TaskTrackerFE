import React, { useState } from 'react'
import { createTask } from '../services/AllApi';
import { Link } from 'react-router-dom';

const Home = () => {

    const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    dueDate: "",
    status: "",
    priorityLevel: ""
  });

  const onSubmitClick = async () => {
    try {
      
      let apiResponse = await createTask(formData);
      console.log(apiResponse)
      if (apiResponse.status == 201) {
        alert("Succesfully added");
      } else {
        alert(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };



  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-5">
      
      <div
        
        className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-6 space-y-4"
      >

        <h2 className="text-2xl font-bold text-center">Create Task</h2>

        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={(e)=>setFormData({ ...formData, title: e.target.value })}
            
            className="border p-2 rounded w-full"
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={(e)=>setFormData({ ...formData, description: e.target.value })}
            
            className="border p-2 rounded w-full"
          />

          <input
            type="text"
            name="startDate"
            placeholder="Start Date"
            value={formData.startDate}
            onChange={(e)=>setFormData({ ...formData, startDate: e.target.value })}
            
            className="border p-2 rounded w-full"
          />

          <input
            type="text"
            name="dueDate"
            placeholder="Due Date"
            value={formData.dueDate}
            onChange={(e)=>setFormData({ ...formData, dueDate: e.target.value })}
            className="border p-2 rounded w-full"
          />

          <input
            type="text"
            name="status"
            placeholder="Status"
            value={formData.status}
            onChange={(e)=>setFormData({ ...formData, status: e.target.value })}
            
            className="border p-2 rounded w-full"
          />

          <input
            type="text"
            name="priorityLevel"
            placeholder="Priority Level"
            value={formData.priorityLevel}
            onChange={(e)=>setFormData({ ...formData, priorityLevel: e.target.value })}
            
            className="border p-2 rounded w-full"
          />

        </div>

        <button onClick={onSubmitClick}
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
        <Link to={'/viewTasks'}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          View Tasks
        </Link>

      </div>
    </div>
    </>
  )
}

export default Home