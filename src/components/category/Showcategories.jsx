import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash , faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import Contextcategory from "../../context/categorycontext";

export default function Showproducts({setedite}) {
  let { categories, deletecategory } = Contextcategory();

  return (
    <div className="m-4">
      <table style={{ width: "100%", marginBottom: "50px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>category</th>
            <th>delete</th>
          </tr>
        </thead>
        <tbody>
          {categories?.map((e, i) => {
            return (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.category}</td>
                <td className="p-2 w-20">
                  <button
                    className="p-1 me-1 text-red-700 bg-gray-400 rounded cursor-pointer"
                    title="delete"
                    onClick={() => deletecategory(e.id)}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>

                  <button
                    className="p-1 text-sky-700 bg-gray-400 rounded cursor-pointer"
                    title="edit"
                    onClick={() => setedite(e)}
                  >
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </button>


                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

    </div>
  );
}
