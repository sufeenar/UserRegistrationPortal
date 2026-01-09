import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {validate} from '../validate';
import { fetchUsers, addUser } from "../slice";


export default function Registration() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((s) => s.user);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(validate) });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const onSubmit = (data) => {
    dispatch(addUser(data));
    reset();
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-xl shadow space-y-4"
      >
        <h2 className="font-semibold text-lg">Add User</h2>

        <input {...register("name")} placeholder="Name" className="input" />
        <p className="error">{errors.name?.message}</p>

        <input {...register("email")} placeholder="Email" className="input" />
        <p className="error">{errors.email?.message}</p>

        <input {...register("mobile")} placeholder="Mobile" className="input" />
        <p className="error">{errors.mobile?.message}</p>

        {error && <p className="error">{error}</p>}

        <button
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Save
        </button>
      </form>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">User List</h2>

        <table className="w-full border">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
            </tr>
          </thead>
          <tbody>
            {list.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
