import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup"
import { ToastContainer, toast } from "react-toastify";

const schema = yup.object({
  firstName: yup.string().required("First Name is required"),
  lastName: yup.string().required("Last Name is required"),
  password: yup.string().required( "Password  Name is required"),
});
const FormHook = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit=(data) =>{
    // toast.success("Form was submitted successfully")
    toast.error("There was an error submitting the form")
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <input
            {...register("firstName")}
            type="text"
            placeholder="First Name"
          />
          <span className="FormError">{errors.firstName?.message}</span>
        </div>

        <div>
          <input
            {...register("lastName")}
            type="text"
            placeholder="Last Name"
          />
          <span className="FormError">{errors.lastName?.message}</span>
        </div>
        <div>
          <input
            {...register("password")}
            type="password"
            placeholder="Password"
          />
          <span className="FormError">{errors.password?.message}</span>
        </div>

        <button onClick={onSubmit}>Submit</button>
        <ToastContainer/>
      </form>
    </div>
  );
};

export default FormHook;
