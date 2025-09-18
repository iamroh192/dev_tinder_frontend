import { useForm } from "react-hook-form";
import useEditProfile from "../mutationHooks/useEditProfile";
import useGetSkills from "../queryHooks/useGetSkills";
import Select from "react-select";
import { Controller } from "react-hook-form";

const EditProfile = () => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : {};
  const editProfileMutate = useEditProfile()
  const {data:skills} = useGetSkills()
  
  console.log("skills in edit profile",skills)

  const skillOptions = skills?.map((skill) => ({
    value: skill,
    label: skill,
  }));
  const {
    register,
    handleSubmit,
    formState: { errors },
    control
  } = useForm({
    defaultValues: {
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      age: user.age || "",
      gender: user.gender || "",
      photoURL: user.photoURL || "",
      about: user.about || "",
      skills: user.skills || "",
    },
  });

  const onSubmit = (data) => {
    const payload = {
        firstName:data.firstName,
        lastName:data.lastName,
        photoURL:data.photoURL,
        about:data.about,
        skills:data.skills.map((skill)=>skill.value)
    }
    editProfileMutate.mutate(payload)
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Edit Profile</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-medium mb-1">First Name</label>
            <input
              type="text"
              {...register("firstName", { required: "First name is required" })}
              className="w-full border p-2 rounded-md"
            />
            {errors.firstName && (
              <p className="text-red-500 text-sm">{errors.firstName.message}</p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Last Name</label>
            <input
              type="text"
              {...register("lastName", { required: "Last name is required" })}
              className="w-full border p-2 rounded-md"
            />
            {errors.lastName && (
              <p className="text-red-500 text-sm">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-medium mb-1">Age</label>
            <input
              type="number"
              disabled
              {...register("age")}
              className="w-full input input-bordered bg-gray-100 cursor-not-allowed"
            />
            {errors.age && (
              <p className="text-red-500 text-sm">{errors.age.message}</p>
            )}
          </div>

            <div>
                <label className="block font-medium mb-1">Gender</label>
                <input
                    {...register("gender")}
                    disabled
                    className="w-full input input-bordered bg-gray-100 cursor-not-allowed"
                />
            </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-medium mb-1">Photo URL</label>
            <input
              type="url"
              {...register("photoURL", { required: "Photo URL is required" })}
              className="w-full border p-2 rounded-md"
            />
            {errors.photoURL && (
              <p className="text-red-500 text-sm">{errors.photoURL.message}</p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Skills</label>
            <Controller
              name="skills"
              control={control}
              rules={{
                validate: (value) =>
                  value.length <= 5 || "You can select up to 5 skills only",
              }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={skillOptions}
                  isMulti
                  closeMenuOnSelect={false}
                  className="basic-multi-select"
                  classNamePrefix="select"
                />
              )}
            />
            {errors.skills && (
              <p className="text-red-500 text-sm">{errors.skills.message}</p>
            )}
          </div>

        </div>

        {/* Row 4 (About - full width) */}
        <div>
          <label className="block font-medium mb-1">About</label>
          <textarea
            {...register("about")}
            rows="4"
            className="w-full border p-2 rounded-md"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
