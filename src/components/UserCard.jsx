import React from 'react'

const UserCard = ({user}) => {

    if(!user){
        return <p>Loading..</p>
    }

  return (
    <div className="card card-side w-106 h-96 bg-base-100 shadow-sm mx-2">
        <figure>
            <img
            src={user.photoURL}
            alt="Movie" />
        </figure>
        <div className="card-body">
            <h2 className="card-title capitalize">{user.firstName}{" "}{user.lastName}</h2>
            <h5 className='capitalize'>{user.gender}{","}{user.age}</h5>
            <p>{user.about}</p>
            <p>{user.skills.join(", ")}</p>
            <div className='flex'>
                <button className="btn btn-primary mr-2">Ignore</button>
                <button className="btn btn-primary">Intrested</button>
            </div>
        </div>
    </div>
  )
}

export default UserCard