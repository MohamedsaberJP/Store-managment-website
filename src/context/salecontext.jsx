import { useState,createContext,useContext,useEffect } from "react";
import loaddata from "../fetchdata/fetchdata";

let Contextval = createContext();
let Contextsale = () => useContext(Contextval)

export let Contextsaleprovider = ({children})=>{
    let [sales, setsales] = useState([]);

    useEffect(() => {
        let getdata = async () => {
            try {
                let all = await loaddata("sales");
                setsales(all);
            } catch (err) {
                console.log("error message : ", err);
            }
        };
        getdata();
    }, []);

    function editesale(item){
        let newsale = sales.map(e=>{
            if(e.id === item.id){
                return item   }
            else{
                return e    }})
        setsales(newsale)
    }

    function deletesale(id){
        let filtered = sales.filter(e=>e.id !== id)
        setsales(filtered)
    }

    function addsale(el){
        let added = [...sales ,{...el , id : Date.now() , selling_date : new Date().toLocaleString()}];
        setsales(added);
    }

    let value = {
        sales,
        deletesale,
        addsale,
        editesale
    }

    return (
    <Contextval.Provider value={value}>
        {children}
    </Contextval.Provider> )
}
export default Contextsale;