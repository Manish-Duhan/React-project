import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";



const Product = () => {
    const { addToCart } = useCart();
  const [data, setdata] = useState([]);
  const getdata = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=2&limit=10 `
    );
    setdata(response.data);
    console.log(data);
  };
  useEffect(() => {
    getdata();
  }, []);
nnn
  return (
  <div className="min-h-screen p-4">
  <div className="flex flex-wrap gap-4 justify-center">
    {data.map((ele, id) => (
      <div
        key={id}
        className="flex flex-col items-center w-40 sm:w-44 md:w-48 lg:w-52"
      >
       
        <div className="w-full h-40 sm:h-44 md:h-48 overflow-hidden rounded-lg shadow-md">
          <img
            src={ele.download_url}
            alt={ele.author}
            className="w-full h-full object-cover"
          />
        </div>

        <div  className="flex items-center justify-between gap-4 mt-2 w-full">
           
        <h1 className="mt-2 text-center text-sm sm:text-base font-medium text-white">
          {ele.author}
        </h1>
        <button onClick={()=>{
             addToCart(ele);
        }}
        className="text-white bg-gray-400 active:scale-95  px-1 rounded">Add</button>
        </div>
        
      </div>
    ))}
  </div>
</div>

  );
};

export default Product;
