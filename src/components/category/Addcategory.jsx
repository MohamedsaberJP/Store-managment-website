import { useEffect, useState } from "react";
import Contextcategory from "../../context/categorycontext";

function Addcategory({edite , setedite}) {
  let [data, setdata] = useState("");
  let [state, setstate] = useState(false);

  let { addcategory , isexist ,editecategory } = Contextcategory();

  useEffect(()=>{
    setdata(edite !== "" ? edite.category : "");
  },[edite])

  function handeldata(el) {
    if(el.trim() == "" ) return;

    if(edite !== ""){
      editecategory({ ...edite , category: el});
      setedite(""); }
    
    else{
      if(isexist(el)){
        setstate(true);
        return;
    }
    else{
      addcategory({ category: el , id:Date.now()}); }
    }

    setdata("");
  }
  return (
    <>
    {!state ? "" : <h3 className="text-red-500">this category is exist change this name</h3>}
      <input
        type="text"
        name="category"
        value={data}
        onChange={(e) => setdata(e.target.value)}
        placeholder={`please enter category`}
        autoCapitalize="none"
        required
      />
      <button
        type="submit"
        className="border p-2 rounded w-fit bg-sky-500 cursor-pointer border-gray-800"
        onClick={() => handeldata(data)}
      >
        add category
      </button>
    </>
  );
}

export default Addcategory;
