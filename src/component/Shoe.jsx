import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Shoe = () => {
    
    let [shoe,setShoe]=useState([])

    useEffect(()=>{
        axios.get("http://localhost:8080/shoes")
        .then((res)=>{
         console.log(res);
         setShoe(res.data)
        })
        .catch(()=>{
            console.log("error");
            
        })
    },[])

  return (
    <div>
     <div className='border-2  w-380 m-auto mt-10 flex gap-2 flex-wrap'>
         {
            shoe.map((shoe)=>{
                return(
          <div key={shoe.shoeId} className="border-2 p-3 rounded-lg h-120 w-120 ml-2s">
            <img
              src={shoe.shoeImage}
              alt={shoe.shoeName}
              className="w-full h-90 object-cover"
            />
            <div className='flex justify-between'>
                <div>
            <h4 className="font-bold mt-2 text-3xl mb-3">{shoe.shoeName}</h4>
            <p className='text-red-600 font-semibold'>Extra 30% off auto applied at checkout</p>
                </div>
                <div>
                  <p className="text-gray-700 mt-3 font-semibold">₹{shoe.shoeprice}</p>
                </div>
            </div>
            <button>AddtoCart</button>
          </div>
                )
            })
         }
        </div>   
    </div>
  )
}

export default Shoe