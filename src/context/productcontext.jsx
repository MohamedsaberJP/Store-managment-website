import { useState,createContext,useContext,useEffect } from "react";
import loaddata from "../fetchdata/fetchdata";

let Contextval = createContext();
let Contextproduct = () => useContext(Contextval)

export let Contextproductprovider = ({children})=>{
    let [products, setproducts] = useState([]);

    useEffect(() => {
        let getdata = async () => {
            try {
                let all = await loaddata("products");
                setproducts(all);
            } catch (err) {
                console.log("error message : ", err);
            }
        };
        getdata();
    }, []);

    function isexist(id){
        let existed = products.find(e => e.id === id)
        return existed;
    }

    function deleteproduct(id){
        let filtered = products.filter(e => e.id !== id)
        setproducts(filtered)
    }

    function addproduct(el){
        if(isexist(el.id)){
            return ;
        }
        else{
            let added = [...products ,el ];
            setproducts(added);
        }
    }

    function editeproduct(item){
        let newproducts = products.map(e=>{
            if(e.id == item.id){
                return item;   }
            else{
                return e    }})
        setproducts(newproducts)
    }



    let value = {
        products,
        deleteproduct,
        addproduct,
        editeproduct,
        isexist
    }
    return (
    <Contextval.Provider value={value}>
        {children}
    </Contextval.Provider> )
}
export default Contextproduct;