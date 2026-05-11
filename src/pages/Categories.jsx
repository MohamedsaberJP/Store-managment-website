import React, { useState } from 'react'
import Showcategories from '../components/category/Showcategories'
import Addcategory from '../components/category/Addcategory'
function Categories() {
  let [edite,setedite] = useState("")
  return (
    <div>
      <Showcategories setedite={setedite}/>
      <Addcategory edite={edite}  setedite={setedite}/>
    </div>
  )
}

export default Categories
