import React, { useState, useEffect } from 'react'
import { getTasks } from '../services/AllApi';

const ViewTasks = () => {

  const [tasks, setTasks] = useState([])

  const getTask = async () => {
    try {
      let apiResponse = await getTasks()

      if (apiResponse.status === 200) {
        setTasks(apiResponse.data)
      } else {
        alert(apiResponse.response.data.message)
      }

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getTask()
  }, [])

  return (
    <div className="p-4">

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Title</th>
              <th className="px-4 py-2 border">Description</th>
              <th className="px-4 py-2 border">Start Date</th>
              <th className="px-4 py-2 border">Due Date</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Priority Level</th>
            </tr>
          </thead>

          <tbody>

            {tasks.length > 0 ? (
              tasks.map((task) => (
                <tr className="hover:bg-gray-50">

                  <td className="px-4 py-2 border">{task.title}</td>
                  <td className="px-4 py-2 border">{task.description}</td>
                  <td className="px-4 py-2 border">{task.startDate}</td>
                  <td className="px-4 py-2 border">{task.dueDate}</td>
                  <td className="px-4 py-2 border">{task.status}</td>
                  <td className="px-4 py-2 border">{task.priorityLevel}</td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  No Tasks Found
                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>

    </div>
  )
}

export default ViewTasks