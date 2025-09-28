import React from 'react'
import useGetConnections from '../queryHooks/useGetConnections'
import UserCard from './UserCard'

const Connections = () => {
  const {data,isLoading, isError} = useGetConnections()

  const connections = data?.data ?? []

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Failed to load connections</h1>;
  if (connections.length === 0) return <h1>No Connections</h1>;
  console.log(connections)
  
  return (
    <div>{connections.map(connection => <UserCard key = {connection._id} user={connection} />)}</div>
  )
}

export default Connections