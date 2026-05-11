import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser,faList,faBoxOpen,faChartLine } from "@fortawesome/free-solid-svg-icons";
import Contextuser from "../context/usercontext";
import Contextproduct from "../context/productcontext";
import Contextcategory from "../context/categorycontext";
import Contextsale from "../context/salecontext";

function Home() {
  let { users } = Contextuser();
  let { products } = Contextproduct();
  let { categories } = Contextcategory();
  let { sales } = Contextsale();

  return (
    <div className="p-5 flex gap-3 flex-wrap">
      <div className="m-4 p-3 bg-red-600 w-fit rounded-xl">
        <div className="p-4 text-center  flex gap-2">
          <h1 className="font-bold text-2xl">{users.length}</h1>
          <FontAwesomeIcon icon={faUser} className="text-3xl" />
        </div>
        <h1 className="text-xl text-center">users</h1>
      </div>

      <div className="m-4 p-3 bg-sky-600 w-fit rounded-xl">
        <div className="p-4 text-center  flex gap-2">
          <h1 className="font-bold text-2xl">{categories.length}</h1>
          <FontAwesomeIcon icon={faList} className="text-3xl" />
        </div>
        <h1 className="text-xl text-center">categories</h1>
      </div>

      <div className="m-4 p-3 bg-orange-600 w-fit rounded-xl">
        <div className="p-4 text-center  flex gap-2">
          <h1 className="font-bold text-2xl">{products.length}</h1>
          <FontAwesomeIcon icon={faBoxOpen} className="text-3xl" />
        </div>
        <h1 className="text-xl text-center">products</h1>
      </div>

      <div className="m-4 p-3 bg-green-600 w-fit rounded-xl">
        <div className="p-4 text-center  flex gap-2">
          <h1 className="font-bold text-2xl">{sales.length}</h1>
          <FontAwesomeIcon icon={faChartLine} className="text-3xl" />
        </div>
        <h1 className="text-xl text-center">sales</h1>
      </div>

    </div>
  );
}

export default Home;
