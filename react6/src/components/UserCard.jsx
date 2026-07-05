import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className='p-4 flex flex-col rounded gap-4 border-gray-400 border  bg-white '>
      <div className='w-50 h-60 rounded border border-gray-300 overflow-hidden'>
        <img src={user.image} alt="" />
      </div>
      <div>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
      </div>
      <button>Delete</button>
    </div>
  )
}

export default UserCard
