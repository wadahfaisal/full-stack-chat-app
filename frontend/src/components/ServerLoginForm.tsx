"use client";
import { loginUser } from "@/utils/new/actions";
import { useActionState, useState } from "react";
import { useFormState } from "react-dom";
import { z, ZodError } from "zod";

const LoginSchema = z.object({
  email: z.string().trim().email("Provide a valid email"),
  password: z.string().nonempty("provide a password"),
});

export interface LoginState {
  errors: {
    email: string;
    password: string;
  };
  email: string;
  password: string;
}
const initialState: LoginState = {
  errors: {
    email: "",
    password: "",
  },
  email: "",
  password: "",
};

const errorsInitialState = { email: "", password: "", form: "" };

const ServerLoginForm = () => {
  const [errors, setErrors] = useState(errorsInitialState);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  // const [isLoginForm, setIsLoginForm] = useState(false);

  const handleLogin = async (formData: FormData) => {
    setIsLoading(true);
    setErrors(errorsInitialState);

    const loginData = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    try {
      console.log("43", isLoading);
      LoginSchema.parse(loginData);
      await loginUser(loginData);
    } catch (error) {
      if (error instanceof ZodError) {
        const { email, password } = error.flatten().fieldErrors;
        setErrors({
          ...errors,
          email: email?.[0] || "",
          password: password?.[0] || "",
        });
      } else {
        // console.log({ errorMsg: error.message });
        setErrors({ ...errors, form: (error as Error).message });
      }
      // setTimeout(() => {
      //   setErrors(errorsInitialState);
      // }, 5000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (field: "email" | "password") => {
    if (!errors[field] && !errors.form) return;
    setErrors({ ...errors, form: "", [field]: "" });
    console.log(errors);
  };

  return (
    <form className="w-full" action={handleLogin}>
      <label className="form-control w-full max-w-xs mb-1">
        <div className="label">
          <span className="label-text">Email</span>
        </div>
        <input
          onKeyDown={() => handleKeyDown("email")}
          type="email"
          name="email"
          className={`input input-bordered w-full max-w-xs ${
            errors.email ? "input-error" : ""
          }`}
          // required
        />
      </label>
      {errors.email && (
        <p className="label p-0 text-sm text-red-400">{errors.email}</p>
      )}
      <label className="form-control w-full max-w-xs mb-1">
        <div className="label">
          <span className="label-text">Password</span>
        </div>
        <input
          onKeyDown={() => handleKeyDown("password")}
          type="password"
          name="password"
          className={`input input-bordered w-full max-w-xs ${
            errors.password ? "input-error" : ""
          }`}
          // required
        />
      </label>
      {errors.password && (
        <p className="label p-0 text-sm text-red-400">{errors.password}</p>
      )}
      {/* <button className="btn btn-primary btn-block mt-4 text-lg">Login</button> */}
      {/* {!isLoginForm && (
        <fieldset className="fieldset my-2">
          <legend className="fieldset-legend file-input-error text-sm">
            Upload Image
          </legend>
          <input type="file" className="file-input" />
        </fieldset>
      )} */}
      <button
        className="btn btn-primary btn-block mt-4 text-lg"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="loading loading-spinner loading-md"></span>
        ) : (
          <span>Login</span>
        )}
      </button>
      {errors.form && (
        <p className="label p-0 text-sm text-red-400">{errors.form}</p>
      )}
      {/* <div className="">
        {isLoginForm ? (
          <div className="text-sm">
            Don't have an account?{" "}
            <button
              type="button"
              className="btn btn-ghost p-0 hover:bg-transparent"
              onClick={() => setIsLoginForm(false)}
            >
              Register
            </button>
            .
          </div>
        ) : (
          <div className="text-sm">
            Already have an account?{" "}
            <button
              type="button"
              className="btn btn-ghost p-0 hover:bg-transparent"
              onClick={() => setIsLoginForm(true)}
            >
              Login
            </button>
            .
          </div>
        )}
      </div> */}
    </form>
  );
};

export default ServerLoginForm;
