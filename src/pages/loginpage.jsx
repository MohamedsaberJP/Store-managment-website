import { useState } from "react";
import Contextuser from "../context/usercontext";
import { useNavigate } from "react-router-dom";

function Login({ setIslogged }) {
  let [data, setdata] = useState({ username: "", password: "" });
  let { users } = Contextuser();
  let navigate = useNavigate();



  let handelchange = (el) => {
    if(el.target.value.trim() =="") return ;

    setdata(prev => ({...prev , [el.target.name] : el.target.value}))

    }
    

  let handeldata = (e) => {
    e.preventDefault();
    if(data.username.trim() =="" || data.password.trim() =="") return ;
    let founded = false;
    users.find((user) => {
      if (user.username === data.username && user.password === data.password) {
        founded = true;
        setIslogged(true);
      }
    });

    if (founded) {
        console.log("success")
        navigate("/");
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <form
        action="#"
        onSubmit={handeldata}
        className="bg-sky-300 flex flex-col justify-center items-center gap-3 w-100 rounded-lg border border-gray-500 p-5"
      >
        <h2 className="text-2xl my-3">login form</h2>
        <div className="flex flex-col gap-1 capitalize w-9/10">
          <label htmlFor="username">username</label>
          <input
            type="text"
            name="username"
            id="username"
            value={data[name]}
            onChange={(e) => handelchange(e)}
            className="outline-none"
          />
        </div>
        <div className="flex flex-col gap-1 capitalize w-9/10">
          <label htmlFor="password">password</label>
          <input
            type="password"
            name="password"
            id="password"
            value={data[name]}
            onChange={(e) => handelchange(e)}
            className="outline-none"
          />
        </div>

        <button className="py-1 px-4 bg-orange-400 rounded-lg cursor-pointer">login</button>
      </form>
    </div>
  );
}

export default Login;
