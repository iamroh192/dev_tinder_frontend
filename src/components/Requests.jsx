import React from "react";
import useGetRequest from "../queryHooks/useGetRequests";
import useReviewRequest from "../mutationHooks/useReviewRequest";
import UserCard from "./UserCard";

const Requests = () => {
  const { data, isLoading, isError } = useGetRequest();
  const requestMutate = useReviewRequest(); 

  const requests = data?.data ?? [];
  console.log("requests:", requests);

  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h1>Failed to load requests</h1>;
  if (requests.length === 0) return <h1>No Requests</h1>;

  return (
    <div >
      {requests.map((request) => (
        <UserCard
          key={request._id}                
          user={request.fromUserId}         
          requestMutate={requestMutate}    
          actions={[
            {
              label: "Reject",
              className: "btn btn-secondary mr-2",
              onClick: ({ mutate }) => mutate({ status: "rejected", id: request._id  }),
            },
            {
              label: "Accept",
              className: "btn btn-primary",
              onClick: ({ mutate }) => mutate({ status: "accepted", id: request._id }),
            },
          ]}
        />
      ))}
    </div>
  );
};

export default Requests;
