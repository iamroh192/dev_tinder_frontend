import { useForm } from "react-hook-form";
import useAuthenticateSignup from "../mutationHooks/useAuthenticateSignup";
import useGetSkills from "../queryHooks/useGetSkills";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { Controller } from "react-hook-form";



const Signup = () => {
    const signupMutate = useAuthenticateSignup()
  const {data:skills} = useGetSkills()
    const navigate = useNavigate()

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
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
        emailId: "",
        password: "",
        photoURL: "",
        about: "",
        skills: "",
        },
    });

  const onSubmit = (data) => {
    data.skills = data.skills?data.skills.map((skill)=>skill.value):[]
    signupMutate.mutate(data)
    // TODO: call your signup API here
  };

  useEffect(()=>{
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if(user){
        navigate("/feed")
    }
  },[])

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card w-full max-w-2xl bg-base-100 shadow-md">
        <div className="card-body">
          <h2 className="text-2xl font-bold mb-4 text-center">Signup</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-2 gap-4">

            {/* First Name */}
            <div>
              <label className="label">First Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                className="input input-bordered w-full"
                {...register("firstName", { required: "First Name is required" })}
              />
              {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
            </div>

            {/* Last Name */}
            <div>
              <label className="label">Last Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                className="input input-bordered w-full"
                {...register("lastName", { required: "Last Name is required" })}
              />
              {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
            </div>

            {/* Age */}
            <div>
              <label className="label">Age <span className="text-red-500">*</span></label>
              <input
                type="number"
                className="input input-bordered w-full"
                {...register("age", { required: "Age is required", min: { value: 18, message: "Must be at least 18" } })}
              />
              {errors.age && <p className="text-red-500 text-sm">{errors.age.message}</p>}
            </div>

            {/* Gender */}
            <div>
              <label className="label">Gender <span className="text-red-500">*</span></label>
              <select
                className="select select-bordered w-full"
                {...register("gender", { required: "Gender is required" })}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              {errors.gender && <p className="text-red-500 text-sm">{errors.gender.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="label">Email <span className="text-red-500">*</span></label>
              <input
                type="email"
                className="input input-bordered w-full"
                {...register("emailId", { required: "Email is required" })}
              />
              {errors.emailId && <p className="text-red-500 text-sm">{errors.emailId.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="label">Password <span className="text-red-500">*</span></label>
              <input
                type="password"
                className="input input-bordered w-full"
                {...register("password", { required: "Password is required", minLength: { value: 6, message: "At least 6 characters" } })}
              />
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            </div>

            {/* Photo URL */}
            <div>
              <label className="label">Photo URL</label>
              <input
                type="text"
                className="input input-bordered w-full"
                {...register("photoURL")}
              />
            </div>

            {/* Skills */}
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

            {/* About (full width) */}
            <div className="col-span-2">
              <label className="label">About</label>
              <textarea
                className="textarea textarea-bordered w-full"
                rows={3}
                {...register("about")}
              ></textarea>
            </div>

            {/* Submit button */}
            <div className="col-span-2">
              <button type="submit" className="btn btn-primary w-full">
                Signup
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
