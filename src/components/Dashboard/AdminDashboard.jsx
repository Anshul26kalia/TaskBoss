import React from 'react'
import CreateTask from '../pages/CreateTask'
import AllTask from '../pages/AllTask'
import Header from '../pages/Header'

const AdminDashboard = (props) => {
  return (
  
        <div className='h-screen w-full p-7'>
            <Header changeUser={props.changeUser} />
            <CreateTask />
          <AllTask />

        </div>
 
  )
}

export default AdminDashboard
