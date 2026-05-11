import React from 'react'
import { Outlet } from 'react-router-dom'

function Users() {

  return (
    <div className='text-center'>
      <Outlet />

    </div>
  )
}

export default Users
