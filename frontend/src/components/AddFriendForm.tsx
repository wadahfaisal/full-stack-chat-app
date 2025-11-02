"use client";
import useAddFriend from "@/hooks/useAddFriend";

const AddFriendForm = () => {
  const { handleSubmit, register, isSuccess, errors, isLoading } =
    useAddFriend();

  return (
    <form className="max-w-sm" onSubmit={handleSubmit}>
      <label
        htmlFor="email"
        className="block text-sm font-medium leading-6 text-gray-900"
      >
        Add friend by E-Mail
      </label>
      <div className="mt-2 flex gap-4">
        <input
          type="text"
          className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
          placeholder="you@example.com"
          {...register("email")}
        />
        <p className="mt-1 text-sm text-red-600">{errors.email?.message}</p>
        <button
          className="btn join-item rounded-r-sm w-32"
          type="submit"
          disabled={isLoading}
        >
          {!isLoading ? (
            "Add"
          ) : (
            <span className="loading loading-spinner loading-sm"></span>
          )}
        </button>
      </div>
      {isSuccess && (
        <p className="mt-1 text-sm text-green-600">Friend request sent...</p>
      )}
    </form>
  );
};

export default AddFriendForm;
