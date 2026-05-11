import { useState } from "react";
import Contextproduct from "../../context/productcontext";

function Addproduct() {
  let [data, setdata] = useState({
    name: "",
    category:"",
    amount: "",
    purchase_price: "",
    selling_price: "",
    adding_date: ""
  });

  let { addproduct } = Contextproduct();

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

    addproduct({...value , id : Date.now(),adding_date: new Date().toLocaleString()});
    
    setdata({
        name:"",
        category:"",
        amount:"",
        purchase_price : "",
        selling_price : "",
        adding_date:""
    });
  }

  return (
    <>
      <h1 className="text-xl mt-2.5 text-center">adding a product</h1>
      <form
        className="flex flex-wrap p-4 justify-center gap-3"
        onSubmit={(e)=>handeldata(e)}
      >
        <input
          type="text"
          name="name"
          id="name"
          value={data.name || ""}
          onChange={(e)=>handelchange(e.target.name , e.target.value)}
          placeholder={`please enter product name`}
          required/>

        <input
          type="text"
          name="category"
          id="category"
          value={data.category || ""}
          onChange={(e)=>handelchange(e.target.name , e.target.value)}
          placeholder={`please enter category`}
          required/>

        <input
          type="number"
          name="amount"
          id="amount"
          value={data.amount || ""}
          onChange={(e)=>handelchange(e.target.name , e.target.value)}
          placeholder={`please enter amount`}
          required/>

        <input
          type="number"
          name="purchase_price"
          id="purchase_price"
          value={data.purchase_price || ""}
          onChange={(e)=>handelchange(e.target.name , e.target.value)}
          placeholder={`please enter Purchase price number`}
          required/>
        <input
          type="number"
          name="selling_price"
          id="selling_price"
          value={data.selling_price || ""}
          onChange={(e)=>handelchange(e.target.name , e.target.value)}
          placeholder={`please enter selling price`}
          required/>

        <div className="w-full text-center mt-4">
          <button
            type="submit"
            className="border p-2 rounded w-fit bg-sky-500 cursor-pointer border-gray-800"
          >
            {" "}
            add product
          </button>
        </div>
      </form>
    </>
  );
}

export default Addproduct;
