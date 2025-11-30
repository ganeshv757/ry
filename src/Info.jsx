import React, { useEffect } from 'react'
import { useState } from 'react';

const Info = () => {

  let[Data,setData]=useState([])


useEffect(()=>{
let fetchData= async()=>{
  let data= await fetch("https://jsonplaceholder.typicode.com/users")
  let json= await data.json()
  setData(json)
}
fetchData()
},[])



  return (
    <div>
      users:
      <ul>
        {Data.map((e)=><li key={e.id}>{e.name}</li>)}
      </ul>
    </div>
   
  )
}

export default Info