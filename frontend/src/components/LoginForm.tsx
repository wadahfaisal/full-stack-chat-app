"use client";
import customFetch from "@/utils/new/axios";
import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
interface Values {
  email: string;
  name: string;
  password: string;
  image: null | File;
}
const initialValues: Values = {
  email: "wadah.faisal99@gmail.com",
  name: "test",
  password: "19283617",
  image: null,
};

const LoginForm = () => {
  const [values, setValues] = useState(initialValues);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegisterForm, setIsRegisterForm] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setIsLoading(true);

    const { email, password, image, name } = values;

    if (!isRegisterForm) {
      if (!email || !password) return setIsLoading(false);
    }
    if (isRegisterForm) {
      if (!email || !password || !name || !image) return setIsLoading(false);
    }

    const formData = new FormData();

    formData.set("name", name);
    formData.set("email", email);
    formData.set("password", password);
    formData.set("image", image as File);

    const url = isRegisterForm ? "/auth/register" : "/auth/login";
    try {
      const res = await customFetch.post(
        url,
        isRegisterForm ? formData : { email, password }
      );
      if (res.data?.user) {
        router.push("/dashboard");
      }
    } catch (error) {
      if (error instanceof AxiosError) {
        console.log(error.response?.data.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="mb-2 w-full" onSubmit={handleSubmit}>
      {isRegisterForm && (
        <label className="form-control w-full max-w-xs">
          <div className="label">
            <span className="label-text">Name</span>
          </div>
          <input
            type="name"
            className="input input-bordered w-full max-w-xs"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
          />
        </label>
      )}
      <label className="form-control w-full max-w-xs">
        <div className="label">
          <span className="label-text">Email</span>
        </div>
        <input
          type="email"
          className="input input-bordered w-full max-w-xs"
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
        />
      </label>
      <label className="form-control w-full max-w-xs mb-2">
        <div className="label">
          <span className="label-text">Password</span>
        </div>
        <input
          type="password"
          className="input input-bordered w-full max-w-xs"
          value={values.password}
          onChange={(e) => setValues({ ...values, password: e.target.value })}
        />
      </label>
      {isRegisterForm && (
        <label className="form-control w-full max-w-xs">
          <div className="label">
            <span className="label-text">Image</span>
          </div>
          <input
            type="file"
            multiple={false}
            onChange={(e) =>
              setValues({ ...values, image: e.target.files?.[0] as File })
            }
            className="file-input file-input-bordered w-full max-w-xs  mb-2"
          />
        </label>
      )}

      {/* <button className="btn btn-primary btn-block mt-4 text-lg">Login</button> */}
      <button className="btn btn-primary btn-block mt-4 text-lg">
        {!isLoading ? (
          isRegisterForm ? (
            "Register"
          ) : (
            "Login"
          )
        ) : (
          <span className="loading loading-spinner loading-sm"></span>
        )}
      </button>
      <div className="text-left">
        {isRegisterForm
          ? "Already have an account? "
          : "Don't have an account? "}
        <button
          type="button"
          className="btn btn-ghost p-0 hover:bg-transparent"
          onClick={() => setIsRegisterForm(!isRegisterForm)}
        >
          {isRegisterForm ? "Login" : "Register"}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
