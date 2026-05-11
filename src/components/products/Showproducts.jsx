import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash,faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import Contextproduct from "../../context/productcontext";

export default function Showproducts() {
  let { products, deleteproduct } = Contextproduct();

  let navigate = useNavigate();
  function handeledit(el){
    navigate("edite-product",{state : el});
  }

  return (
    <div className="m-4">
      <table style={{ width: "100%", marginBottom: "50px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>name</th>
            <th>category</th>
            <th>amount</th>
            <th>Purchase Price</th>
            <th>Selling Price</th>
            <th>delete</th>
          </tr>
        </thead>
        <tbody>
          {products?.map((e, i) => {
            return (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.name}</td>
                <td>{e.category}</td>
                <td>{e.amount}</td>
                <td>{e.purchase_price}</td>
                <td>{e.selling_price}</td>
                <td className="p-2 w-20">
                  <button
                    className="p-1 me-1 text-red-700 bg-gray-400 rounded cursor-pointer"
                    title="delete"
                    onClick={() => deleteproduct(e.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>

                  <button
                    className="p-1 text-sky-700 bg-gray-400 rounded cursor-pointer"
                    title="delete"
                    onClick={() => handeledit(e)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </button>


                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Link to="add-product" className="p-2 mt-4 w-fit bg-sky-500">
        add product
      </Link>
    </div>
  );
}
