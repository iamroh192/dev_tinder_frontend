import EditProfile from "./EditProfile"
import UserCard from "./UserCard"

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"))

  return (
    <div className="tabs tabs-bordered">
      {/* Tab headers */}
      <input type="radio" name="my_tabs_2" className="tab" aria-label="Edit" />
      <div className="tab-content bg-base-100 border-base-300 p-10">
        <EditProfile />
      </div>

      <input
        type="radio"
        name="my_tabs_2"
        className="tab"
        aria-label="View"
        defaultChecked
      />
      <div className="tab-content bg-base-100 border-base-300 p-10">
        <UserCard user={user} />
      </div>
    </div>
  )
}

export default Profile
