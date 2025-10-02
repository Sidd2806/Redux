import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userdelete } from "../store/reducers/userReducer";

const Users = () => {
 
  const { users } = useSelector((state) => state.userReducer);
  const dispatch= useDispatch()
  const DeleteHandler = (index) =>{
    dispatch(userdelete(index))
  };
  return (
    <div className="m-auto container p-10 mt-5 bg-sky-300">
      <h1 className="text-2xl font-bold bg-sky-300 text-red-900">
        User Lists:
      </h1>
      <ul>
        {users.map((user,index) => {
          return (
            <li key={index}>
              <h1>
                {user.name}{" "}
                <span
                  onClick={() => DeleteHandler(index)}
                  className="text-red-600 font-black cursor-pointer"
                >
                  X
                </span>
              </h1>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Users;
