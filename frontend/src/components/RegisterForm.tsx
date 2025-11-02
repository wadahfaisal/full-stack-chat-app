"use client";
import { RegisterUser } from "@/utils/new/actions";
import { useState } from "react";
import { z, ZodError } from "zod";

type FormField = "email" | "name" | "image" | "password" | "confirmPassword";

const errorsInitialState = {
  email: "",
  name: "",
  password: "",
  image: "",
  form: "",
  confirmPassword: "",
};

const RegisterSchema = z.object({
  email: z.string().trim().email("Provide a valid email"),
  name: z.string().trim().nonempty("Name is required"),
  password: z.string().nonempty("Password is required"),
  //   image: z
  //     .instanceof(File)
  //     .refine((image) => image.size > 0, { message: "Image is required" })
  //     .refine((image) => image.type.startsWith("image"), {
  //       message: "Invalid image file",
  //     }),
  image: z
    .instanceof(File, { message: "Invalid image" })
    .superRefine((image, ctx) => {
      if (image.size === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Image is required",
        });
        return;
      }
      if (!image.type.startsWith("image")) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid image",
        });
        return;
      }
    }),
});

const RegisterForm = () => {
  const [errors, setErrors] = useState(errorsInitialState);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (formData: FormData) => {
    setErrors(errorsInitialState);
    const registerData = {
      email: formData.get("email") as string,
      name: formData.get("name") as string,
      password: formData.get("password") as string,
      image: formData.get("image") as File,
      confirmPassword: formData.get("confirm-password") as string,
    };

    try {
      RegisterSchema.parse(registerData);
      if (registerData.password !== registerData.confirmPassword) {
        setErrors({
          ...errors,
          confirmPassword: "Password doesn't match",
          password: "Password doesn't match",
        });
        return;
      }
      await RegisterUser(formData);
    } catch (error) {
      if (error instanceof ZodError) {
        const { email, password, name, image } = error.flatten().fieldErrors;
        setErrors({
          ...errors,
          email: email?.[email.length > 1 ? email.length - 1 : 0] || "",
          name: name?.[name.length > 1 ? name.length - 1 : 0] || "",
          image: image?.[0] || "",
          password: password?.[0] || "",
          confirmPassword: password?.[0] ? "Password doen't match" : "",
        });
      } else {
        setErrors({ ...errors, form: (error as Error).message });
      }
      //   setTimeout(() => {
      //     setErrors(errorsInitialState);
      //   }, 5000);
    }
  };

  //   const handleKeyDown = (field: "email" | "password") => {
  const handleKeyDown = (field: FormField) => {
    if (!errors[field] && !errors.form) return;

    if (field === "password" || field === "confirmPassword") {
      setErrors({
        ...errors,
        form: "",
        password: "",
        confirmPassword: "",
      });
    } else {
      setErrors({
        ...errors,
        form: "",
        [field]: "",
      });
    }
  };

  return (
    <form className=" w-full overflow-hidden" action={handleRegister}>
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
          <span className="label-text">Name</span>
        </div>
        <input
          onKeyDown={() => handleKeyDown("name")}
          type="text"
          name="name"
          className={`input input-bordered w-full max-w-xs ${
            errors.name ? "input-error" : ""
          }`}
          // required
        />
      </label>
      {errors.name && (
        <p className="label p-0 text-sm text-red-400">{errors.name}</p>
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
      <label className="form-control w-full max-w-xs mb-1">
        <div className="label">
          <span className="label-text">Confirm Password</span>
        </div>
        <input
          onKeyDown={() => handleKeyDown("confirmPassword")}
          type="password"
          name="confirm-password"
          className={`input input-bordered w-full max-w-xs ${
            errors.confirmPassword ? "input-error" : ""
          }`}
          // required
        />
      </label>
      {errors.confirmPassword && (
        <p className="label p-0 text-sm text-red-400">
          {errors.confirmPassword}
        </p>
      )}
      {/* <button className="btn btn-primary btn-block mt-4 text-lg">Login</button> */}

      <fieldset className="fieldset my-2">
        <legend className="fieldset-legend file-input-error text-sm">
          Upload Image
        </legend>
        <input
          type="file"
          name="image"
          className="file-input"
          onChange={() => handleKeyDown("image")}
        />
      </fieldset>
      {errors.image && (
        <p className="label p-0 text-sm text-red-400">{errors.image}</p>
      )}

      <button
        className="btn btn-primary btn-block mt-4 text-lg"
        type="submit"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="loading loading-spinner loading-md"></span>
        ) : (
          <span>Register</span>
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

export default RegisterForm;
