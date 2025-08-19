import { useForm, type SubmitHandler } from "react-hook-form";

// 1. Corrected and simplified the interface name
interface HookFormInputs {
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
}

const AdvanceForm = () => {
  const {
    register,
    handleSubmit,
    watch, // 2. Add 'watch' to get the current value of form inputs
    formState: { errors },
  } = useForm<HookFormInputs>();

  const onSubmit: SubmitHandler<HookFormInputs> = (data) => console.log(data);

  // 3. Watch the value of the 'Password' field
  const passwordValue = watch("Password");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="fname">First Name</label>
        <input
          type="text"
          id="fname"
          {...register("FirstName", { required: "Enter the first name.." })}
        />
        {errors.FirstName && (
          <p style={{ color: "red" }}>{errors.FirstName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="lname">Last Name</label>
        <input
          type="text"
          id="lname"
          {...register("LastName", { required: "Enter the Last name.." })}
        />
        {errors.LastName && (
          <p style={{ color: "red" }}>{errors.LastName.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          {...register("Email", {
            required: "Enter the Email",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid Email Address",
            },
          })}
        />
        {errors.Email && <p style={{ color: "red" }}>{errors.Email.message}</p>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          {...register("Password", {
            required: "Enter the Password..",
            minLength: {
              value: 8,
              message: "Password must be at least 8 Characters",
            },
          })}
        />
        {/* 4. Corrected the typo to show the 'Password' error message */}
        {errors.Password && (
          <p style={{ color: "red" }}>{errors.Password.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="confirmpassword">Confirm Password</label>
        <input
          type="password"
          id="confirmpassword"
          {...register("ConfirmPassword", {
            required: "Please confirm your password.",
            // 5. Add a custom validation rule to compare the two fields
            validate: (value) =>
              value === passwordValue || "Passwords do not match.",
          })}
        />
        {errors.ConfirmPassword && (
          <p style={{ color: "red" }}>{errors.ConfirmPassword.message}</p>
        )}
      </div>

      <button type="submit">Sign Up</button>
    </form>
  );
};

export default AdvanceForm;
