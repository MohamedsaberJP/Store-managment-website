import { useState } from "react";
import Contextuser from "../../context/usercontext";

// form input fields
function Input_box({ type, name, id, placeholder, data, setdata }) {
  function handelchange(name, value) {
    setdata({
      ...data,
      [name]: value,
    });
  }
  return (
    <div className=" w-2/5">
      <label htmlFor="id">{id}:</label>
      <input
        className="border p-1 rounded w-full capitalize"
        type={type}
        name={name}
        id={id}
        value={data[name]}
        onChange={(e) => handelchange(e.target.name, e.target.value)}
        placeholder={placeholder}
        required
      />
    </div>
  );
}

function Adduser() {
  let [isfounded, setisfounded] = useState(false);
  let [data, setdata] = useState({
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    category:"user"
  });

  let { adduser, isexist } = Contextuser();

  // to handel changes in select box
  function handelchange(name, value) {
    setdata({
      ...data,
      [name]: value,
    });
  }

  // to handel adding  data form
  function handeldata(e) {
    e.preventDefault();
    const data1 = new FormData(e.currentTarget);
    const value = Object.fromEntries(data1.entries());

    if (isexist(value.email)) {
      setisfounded(true);
      return;
    } else {
      adduser(value);
      setisfounded(false);
    }

    setdata({
      username: "",
      email: "",
      password: "",
      phone: "",
      address: "",
      category: "user",
    });
  }

  return (
    <>
      <h1 className="text-xl mt-2.5 text-center">adding a user</h1>
      {isfounded && <p>data was invalid , change data please</p>}
      <form
        className="flex flex-wrap p-4 justify-center gap-3"
        onSubmit={handeldata}
      >
        <Input_box
          type={"text"}
          name={"username"}
          id={"name"}
          data={data}
          setdata={setdata}
          placeholder={`please enter name`}
        />
        <Input_box
          type={"email"}
          name={"email"}
          id={"email"}
          data={data}
          setdata={setdata}
          placeholder={`please enter email`}
        />
        <Input_box
          type={"password"}
          name={"password"}
          id={"password"}
          data={data}
          setdata={setdata}
          placeholder={`please enter address`}
        />
        <Input_box
          type={"tel"}
          name={"phone"}
          id={"phone"}
          data={data}
          setdata={setdata}
          placeholder={`please enter phone number`}
        />
        <Input_box
          type={"text"}
          name={"address"}
          id={"address"}
          data={data}
          setdata={setdata}
          placeholder={`please enter address`}
        />

        <div className="w-2/5">
          <label htmlFor="category" className="capitalize">
            category:
          </label>
          <select
            className="border p-1 rounded w-full"
            name="category"
            id="category"
            defaultValue={"user"}
            value={data.category}
            onChange={(e) => handelchange(e.target.name, e.target.value)}
            placeholder="please enter category"
          >
            <option value="user">user</option>
            <option value="special-user">special user</option>
            <option value="admin">admin</option>
          </select>
        </div>

        <div className="w-full text-center mt-4">
          <button
            type="submit"
            className="border p-2 rounded w-fit bg-sky-500 cursor-pointer border-gray-800"
          >
            {" "}
            add user
          </button>
        </div>
      </form>
    </>
  );
}

export default Adduser;
