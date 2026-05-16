import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Aside } from "./Alwaysexcist/Aside.jsx";
import { Header } from "./Alwaysexcist/header.jsx";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
// sales
import Sales from "./pages/Sales";
import Showsales  from "./components/sales/Showsales.jsx";
import Addsale  from "./components/sales/Addsale.jsx";
// import Editesale  from "./components/sales/Editesale.jsx";
// products
import Products from "./pages/Products";
import Showproducts from "./components/products/Showproducts.jsx";
import Addproduct from "./components/products/Addproducts.jsx";
import Editeproduct from "./components/products/Editeproducts.jsx";
// users 
import Users from "./pages/Users";
import Showusers from "./components/users/Showusers.jsx";
import Adduser from "./components/users/adduser.jsx";
import Editeuser from "./components/users/editeuser.jsx";
import Login from "./pages/loginpage.jsx";

function App() {
  let [Islogged , setIslogged] = useState(false);

  return (<>
    {!Islogged 
    ? <Routes>
        <Route path="/" element={<Login setIslogged={setIslogged}/>} />
      </Routes>
    : 
    <div className="">
      <Aside />
      <div className="ml-20 md:ml-50 ">
        <Header setIslogged={setIslogged} Islogged={Islogged}/>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="users" element={<Users />}>
            <Route index element={<Showusers />} />
            <Route path="add-user" element={<Adduser />} />
            <Route path="edite-user" element={<Editeuser />} />
          </Route>
          <Route path="categories" element={<Categories />} />

          <Route path="products" element={<Products />}>
            <Route index element={<Showproducts />} />
            <Route path="add-product" element={<Addproduct />} />
            <Route path="edite-product" element={<Editeproduct />} />
          </Route>

          <Route path="sales" element={<Sales />}>
            <Route index element={<Showsales />} />
            <Route path="add-sale" element={<Addsale />} />
            {/* <Route path="edite-sale" element={<Editesale />} /> */}
          </Route>
          <Route path="reports" element={<Sales />} />
        </Routes>
      </div>
    </div>}
  </>)

}

export default App;
