"use client";
import useAddFriend from "@/hooks/useAddFriend";
import { AddFriendForm } from "@/components";
import { useRouter } from "next/navigation";

export default function AddFriendPage() {
  const { handleSubmit, register, isSuccess, errors, isLoading } =
    useAddFriend();
  const router = useRouter();

  return (
    <div>
      <dialog id="my_modal_1" className="modal md:modal-open bg-black">
        <div className="modal-box flex flex-col justify-center py-8">
          <form method="dialog">
            <button
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base-content"
              onClick={() => router.back()}
            >
              ✕
            </button>
          </form>
          <form className="place-self-center" onSubmit={handleSubmit}>
            <h3 className="font-bold text-3xl text-center mb-2 text-base-content">
              Add Friend
            </h3>
            <div className="label">
              <span className="label-text">Add friend by E-Mail mm</span>
            </div>
            <div className="join">
              <div>
                <input
                  type="text"
                  placeholder="email@example.com"
                  className="input input-bordered border-2 w-full max-w-xs place-self-center text-base-content placeholder:text-base-content join-item"
                  {...register("email")}
                />
              </div>
              <button
                className="btn join-item rounded-r-sm w-32"
                type="submit"
                disabled={isLoading}
              >
                {!isLoading ? (
                  "Send Request"
                ) : (
                  <span className="loading loading-spinner loading-sm"></span>
                )}
              </button>
            </div>

            <div className="label">
              {errors.email && (
                <span className="text-error">{errors.email?.message}</span>
              )}
              {isSuccess && (
                <span className="text-success">Friend request sent...</span>
              )}
            </div>
          </form>
        </div>
      </dialog>

      {/* <main className="md:hidden flex justify-center min-h-screen"> */}
      {/* <h1 className="font-bold text-5xl mb-8">Add a friend</h1> */}
      {/* <AddFriendForm /> */}
      {/* <form className="place-self-center" onSubmit={handleSubmit}>
          <h3 className="font-bold text-3xl text-center mb-2 text-base-content">
            Add Friend
          </h3>
          <div className="label">
            <span className="label-text">Add friend by E-Mail ff</span>
          </div>
          <div className="join">
            <div>
              <input
                type="text"
                placeholder="email@example.com"
                className="input input-bordered border-2 w-full max-w-xs place-self-center text-base-content placeholder:text-base-content join-item"
                {...register("email")}
              />
            </div>
            <button
              type="submit"
              className="btn join-item rounded-r-sm w-32"
              disabled={isLoading}
            >
              {!isLoading ? (
                "Send Request"
              ) : (
                <span className="loading loading-spinner loading-sm"></span>
              )}
            </button>
          </div>

          <div className="label">
            {errors.email && (
              <span className="text-error">{errors.email?.message}</span>
            )}
            {isSuccess && (
              <span className="text-success">Friend request sent...</span>
            )}
          </div>
        </form>
      </main> */}
    </div>
  );
}
