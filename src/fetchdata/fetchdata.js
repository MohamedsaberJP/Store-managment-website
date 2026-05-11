let  loaddata = async(el)=>{
    try{
        let data = await fetch("/store.json");
        data = await data.json();
        return data[el];
    }
    catch(err){
        console.error("Error fetching data:", err);
        return []
    }
    
}

export default loaddata;