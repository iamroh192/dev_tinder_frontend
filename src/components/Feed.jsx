import useGetFeed from '../queryHooks/useGetFeed'
import { useSelector,useDispatch } from 'react-redux'
import { addFeed } from '../store/feedSlice';
import { useEffect } from 'react';
import UserCard from './UserCard';


const Feed = () => {
    const dispatch = useDispatch()
    const { data = [],isSuccess } = useGetFeed();
    const feed = useSelector((store)=>store.feed)

    useEffect(() => {
      if (isSuccess && data.length) {
        dispatch(addFeed(data));
      }
  }, [isSuccess, data, dispatch]);
    if(!data){
        return <p>Loading...</p>
    }
    return (
      <div className='flex justify-center my-10'>
        <UserCard user={data[2]}/>
      {/* {data.map((user)=><UserCard key={user._id} user={user}/>)}       */}
    </div>
  )
}

export default Feed