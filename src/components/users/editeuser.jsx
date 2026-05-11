import { useState , useEffect } from "react";
import Contextuser from "../../context/usercontext";
import { useLocation, useNavigate } from "react-router-dom";
import "./editeuser.css"

function Editeuser() {
  let [data, setdata] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    category:""
  });
  let { edituser } = Contextuser();

  //   catch edit value from showusers page
  const location = useLocation();
  useEffect(() => {
    if (location.state) {
      setdata(location.state);
    }
  }, [location.state]);

  let navigate = useNavigate();
  // to handel adding  data form
  function handeldata(e) {
    e.preventDefault();
    const data1 = new FormData(e.currentTarget);
    const value = Object.fromEntries(data1.entries());
    edituser({...value, email :data.email});
    navigate("/users");
  }

  return (
    <>
      <h1 className="text-xl mt-2.5 text-center">editing user info</h1>
      <form
        className="flex flex-wrap p-4 justify-center gap-3"
        onSubmit={handeldata}
      >
        <input
          type="text"
          name="username"
          id="name"
          value={data.username || ""}
          onChange={(e)=>setdata({...data ,[e.target.name] : e.target.value})}
          placeholder="please enter name"
      />
      <input
          type="email"
          name="email"
          id="email"
          value={data.email || ""}
          onChange={(e)=>setdata({...data ,[e.target.name] : e.target.value})}
          placeholder="please enter email"
          className="cursor-not-allowed bg-cyan-100 "
          disabled/>



        <input
          type="password"
          name="password"
          id="passwod"
          value={data.password || ""}
          onChange={(e)=>setdata({...data ,[e.target.name] : e.target.value})}
          placeholder="please enter address"
        />

        <input
          type="tel"
          name="phone"
          id="phone"
          value={data.phone || ""}
          onChange={(e)=>setdata({...data ,[e.target.name] : e.target.value})}
          placeholder="please enter phone number"
        />

        <input
          type="text"
          name="address"
          id="addres"
          value={data.address || ""}
          onChange={(e)=> setdata({...data ,[e.target.name] : e.target.value})}
          placeholder="please enter address"
        />

          <select
            name="category"
            id="category"
            value={data.category|| ""}
            onChange={(e) => setdata({...data ,[e.target.name] : e.target.value})}
            placeholder="please enter category"
          >
            <option value="user">user</option>
            <option value="special-user">special user</option>
            <option value="admin">admin</option>
          </select>

        <div className="w-full text-center mt-4">
          <button
            type="submit"
            className="border p-2 rounded w-fit bg-sky-500 cursor-pointer border-gray-800"
          >
            {" "}
            edit info
          </button>
        </div>
      </form>
    </>
  );
}

export default Editeuser;
