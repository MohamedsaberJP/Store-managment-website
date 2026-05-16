import { useState } from "react";
import Contextsale from "../../context/salecontext";
import Contextproduct from "../../context/productcontext";

function Editesale() {
  let [data, setdata] = useState({
    name:"",
    amount:1,
    price:0,
    all_price:0 
  });

  let [searchproduct,setsearchproduct] = useState("");
  let [founded,setfounded] = useState(true);
  let {products } = Contextproduct();

  let { addsale } = Contextsale();

  function handeldata(e) {
    e.preventDefault();
    addsale({name : data.name , all_price : data.amount * data.price , amount :data.amount});
    setdata({
        name:"",
        amount:1,
        price:0,
        all_price:0 
    });
  }

function addproduct(){
     let exist = products.find(e=> e.name === searchproduct);
    if(exist){    
        setfounded(true);
        setdata({...data , name : searchproduct ,
        price : exist.selling_price ,
        amount : 1 , 
        all_price : exist.selling_price });
        
    }
    else{    setfounded(false);   }
}
  return (
    <div className="m-2">
    {!founded && searchproduct !=="" ? <p className="text-red-500 text-lg">this product is not exist</p> : ""}

    <input type="text" name="product" id="product" value={searchproduct} onChange={(e)=>setsearchproduct(e.target.value)}/>
    <button onClick={addproduct} className="p-2 m-2 bg-sky-500 rounded">add</button>


    <form onSubmit={(e) => handeldata(e)}>
    <table>
        <thead>
        <tr>
            <th>name</th>
            <th>price</th>
            <th>amount</th>
            <th>all price</th>
            <th>add</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>
                {data.name}
            </td>
            <td>
                <input type="number" name="price" value={data['price']} onChange={(e)=>setdata({...data , [e.target.name] : e.target.value})} disabled />
            </td>
            <td>
                <input type="number" name="amount" value={data['amount']} onChange={(e)=>setdata({...data , [e.target.name] : e.target.value})} />
            </td>
            <td>
                <input type="number" name="all_price" value={data.price*data.amount} onChange={(e)=>setdata({...data , [e.target.name] : e.target.value})} disabled />
            </td>
            <td>
                <button type="submit" className="border p-2 rounded w-fit bg-sky-500 cursor-pointer border-gray-800">add sale</button>
            </td>
        </tr>
        </tbody>
    </table>
    </form>

    </div>
);}

export default Editesale;
