import { useState,createContext,useContext,useEffect } from "react";
import loaddata from "../fetchdata/fetchdata";

let Contextval = createContext();
let Contextuser = () => useContext(Contextval)

export let Contextuserprovider = ({children})=>{
    let [users, setusers] = useState([]);

    useEffect(() => {
        let getdata = async () => {
            try {
                let all = await loaddata("users");
                setusers(all);
            } catch (err) {
                console.log("error message : ", err);
            }
        };
        getdata();
    }, []);



    function edituser(item){
        let editeduser = users.map(e=>{
            if(e.id === item.email){
                return {...item , id : item.email};   }
            else{
                return e    }})
        setusers(editeduser)
    }

    function isexist(id){
        let existed = users.find(e=>e.id === id)
        return existed;
    }


    function deleteuser(id){
        let filtered = users.filter(e=>e.id !== id)
        setusers(filtered)
    }

    function adduser(el){
        if(isexist(el.email)){
            console.log(isexist(el.email))
            return ;
        }
        else{
            let added = [...users ,{...el , id: el.email}];
            setusers(added);
        }
    }



    let value = {
        users,
        deleteuser,
        adduser,
        edituser,
        isexist
    }

    return (
    <Contextval.Provider value={value}>
        {children}
    </Contextval.Provider> )
}
export default Contextuser;