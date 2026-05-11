import { useState,createContext,useContext,useEffect } from "react";
import loaddata from "../fetchdata/fetchdata";

let Contextval = createContext();
let Contextcategory = () => useContext(Contextval)

export let Contextcategoryprovider = ({children})=>{
    let [categories, setcategories] = useState([]);

    useEffect(() => {
        let getdata = async () => {
            try {
                let all = await loaddata("categories");
                setcategories(all);
            } catch (err) {
                console.log("error message : ", err);
            }
        };
        getdata();
    }, []);

    function deletecategory(id){
        let filtered = categories.filter(e => e.id !== id)
        setcategories(filtered)
    }

    function editecategory(el){
        let newdata = categories.map((e)=>{
            if(e.id == el.id){
                return el;
            }   else{
                return e;
            }
        })
        
        setcategories(newdata);
    }

    function addcategory(el){
        let added = [...categories ,el];
        setcategories(added);
    }

    function isexist(name){
        let existed = categories.find(e=>e.category === name)
        return existed;
    }

    let value = {
        categories,
        deletecategory,
        addcategory,
        editecategory,
        isexist
    }

    return (
    <Contextval.Provider value={value}>
        {children}
    </Contextval.Provider> )
}
export default Contextcategory;