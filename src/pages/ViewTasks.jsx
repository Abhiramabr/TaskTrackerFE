import React from 'react'
import { getTasks } from '../services/AllApi';

const ViewTasks = () => {

    const[Tasks, setTasks] = useState({})

    const getTasks = async()=>{
        try {
            let apiResponse = await getTasks()
                    if(apiResponse.status==200){
                      setTasks(apiResponse.data)
                    }else{
                       alert(apiResponse.response.data.message);
                    }
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <>
    <div>
        <table>
            <thead>
                <th>Title</th>
                <th>Description</th>
                <th>Start Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Priority Level</th>
            </thead>
            <tbody>

            </tbody>
        </table>
    </div>
    </>
  )
}

export default ViewTasks