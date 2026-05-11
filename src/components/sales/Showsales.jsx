import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPenToSquare } from "@fortawesome/free-solid-svg-icons";

import { useNavigate, Link } from "react-router-dom";
import Contextsale from "../../context/salecontext";

export default function Showsales() {
  let { sales, deletesale } = Contextsale();
  const navigate = useNavigate();

  const handledite = (el) => {
    navigate("edite-sale", { state: el });
  };

  return (
    <div className="m-4">
      <table style={{ width: "100%", marginBottom: "50px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>name</th>
            <th>amount</th>
            <th>price</th>
            <th>date</th>
            <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((e, i) => {
            return (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.name}</td>
                <td>{e.amount}</td>
                <td>{e.all_price}</td>
                <td>{e.selling_date}</td>
                <td className="p-2 w-20">
                  <button
                    className="p-1 text-orange-400 bg-gray-400 rounded cursor-pointer me-1"
                    title="edit"
                    onClick={() => handledite(e)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </button>

                  <button
                    className="p-1 text-red-700 bg-gray-400 rounded cursor-pointer"
                    title="delete"
                    onClick={() => deletesale(e.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <Link to="add-sale" className="p-2 mt-4 w-fit bg-sky-500">
        add sale
      </Link>
    </div>
  );
}
