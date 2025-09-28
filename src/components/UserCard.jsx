const UserCard = ({ user, requestMutate, actions = [] }) => {


    if(!user){
        return <p>Loading..</p>
    }

    const handleClick = (action, id) => {
        if (typeof action.onClick === "function") {
            console.log("clicked")
        action.onClick({ id, mutate: requestMutate?.mutate });
        }
    }

    return (
        <div className="card card-side w-106 h-96 bg-base-100 shadow-sm mx-2 my-2">
            <figure>
                <img
                src={user.photoURL}
                alt="user" />
            </figure>
            <div className="card-body">
                <h2 className="card-title capitalize">{user.firstName}{" "}{user.lastName}</h2>
                <h5 className='capitalize'>{user.gender}{","}{user.age}</h5>
                <p>{user.about}</p>
                <p>{user.skills.join(", ")}</p>
                {actions.length > 0 && (
                    <div className="flex">
                        {actions.map((action, idx) => (
                            <button
                                key={idx}
                                className={action.className || "btn btn-primary mr-2"}
                                onClick={() => handleClick(action, user._id)}
                            >
                                {action.label}
                            </button>
                        ))}
                </div>
                )}
            </div>
        </div>
    )
}

export default UserCard