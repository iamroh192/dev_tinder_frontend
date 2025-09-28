import useGetFeed from '../queryHooks/useGetFeed'
import { useSelector,useDispatch } from 'react-redux'
import { addFeed } from '../store/feedSlice';
import { useEffect } from 'react';
import UserCard from './UserCard';
import useSendRequest from "../mutationHooks/useSendRequest"



const Feed = () => {
    const dispatch = useDispatch()
    const { data = [],isSuccess } = useGetFeed();
    const feed = useSelector((store)=>store.feed)
    const requestMutate = useSendRequest()


    useEffect(() => {
      if (isSuccess && data.length) {
        dispatch(addFeed(data));
      }
  }, [isSuccess, data, dispatch]);
    if(!data){
        return <p>Loading...</p>
    }
    if(data.length ===0){
      return <h1 className='flex text-center justify-center my-36 font-bold text-2xl'>OOPS.. No Feed to show</h1>
    }
    return (
      <div className='flex justify-center my-10'>
        <UserCard user={data[0]} requestMutate={requestMutate} actions={[
          {
            label: "Ignore",
            className: "btn btn-secondary mr-2",
            onClick: ({ id, mutate }) => mutate({ status: "ignored", id }),
          },
          {
            label: "Interested",
            className: "btn btn-primary",
            onClick: ({ id, mutate }) => mutate({ status: "interested", id }),
          },
        ]}/>
      {/* {data.map((user)=><UserCard key={user._id} user={user}/>)}       */}
    </div>
  )
}

export default Feed