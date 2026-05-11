import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPenToSquare } from '@fortawesome/free-solid-svg-icons';


import { useNavigate , Link } from "react-router-dom";
import Contextuser from "../../context/usercontext";
import "./showuser.css";

export default function Showusers() {
  let { users, deleteuser } = Contextuser();
  const navigate = useNavigate();

  const handledit = (el) => {
    navigate("edite-user", { state: el });
  };

  return (
    <div className="m-4">
      <table style={{ width: "100%", marginBottom: "50px" }}>
        <thead>
          <tr>
            <th>#</th>
            <th>user</th>
            <th>email</th>
            <th>phone</th>
            <th>category</th>
            <th>edit</th>
          </tr>
        </thead>
        <tbody>
          {users.map((e, i) => {
            return (
              <tr key={e.id}>
                <td>{i + 1}</td>
                <td>{e.username}</td>
                <td>{e.email}</td>
                <td>{e.phone}</td>
                <td>{e.category}</td>
                <td className="p-2 w-20">
                
                  <button className="p-1 text-orange-400 bg-gray-400 rounded cursor-pointer me-1" title='edit'
                    onClick={() => handledit(e)}>
                    <FontAwesomeIcon icon={faPenToSquare} />
                  </button>

                  <button className="p-1 text-red-700 bg-gray-400 rounded cursor-pointer" title='delete'
                    onClick={() => deleteuser(e.id)}>
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>


      <Link to="add-user" className="p-2 mt-4 w-fit bg-sky-500">add user</Link>
    </div>
  );
}
