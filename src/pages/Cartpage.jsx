import React, { useContext, useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { UserContext } from "../components/Addtocontext";
import { productinfo } from "../data";
import { data } from "react-router-dom";


const Cartpage = () => {
  let { cartItem } = useContext(UserContext);
  const [productdata, setproductdata] = useState([])

  const [allproimg, setallproimg] = useState('')
  

 

  useEffect(() => {
    
    let products = [];

    for (let id in cartItem) {
      for (let color in cartItem[id]) {
        for (let size in cartItem[id][color])
          if (cartItem[id][color][size] > 0) {
            products.push({
              id: id,
              size: size,
              color: color,
              qty: cartItem[id][color][size],
            })
            
            
             
            
              

          }
         
      }
    }

  

  setproductdata(products)

  



    
  }, [cartItem]);


 
useEffect(() => {


 
 let copy=productinfo.slice()


 let arr=[]
 if(productdata.length>0){
 productdata.forEach((elem)=>{


  const d=copy.find((i)=>i.id==elem.id)

  arr.push({["image"]:d.images[0],["title"]:d.title})
 })

 }


 
setallproimg(arr);







 
 
}, [productdata,cartItem])







  





  return (
    <div className="h-auto bg-blue-500 w-full pt-30">
      <div className="w-full h-20  item-center justify-center flex  ">
        <h1 className="font-mono  text-6xl whitespace-nowrap text-black max-[350px]:text-5xl">
          Cart page
        </h1>
      </div>

      <div className="h-auto flex justify-center  gap-10 items-center max-[1338px]:flex-col-reverse   max-[1338px]:gap-0  ">
        <div className="h-180 w-250  mb-3 flex flex-col justify-start gap-5  items-center overflow-y-scroll scrollbar-none  p-4  max-[1338px]:w-full ">
          {
           productdata == ""?<h1 className="text-4xl text-black font-bold">Cart is Empty</h1>:

          productdata.map((e,idx)=>{

            return(
           <div key={idx} className="w-220 flex   justify-between px-6 items-center  h-30 shrink-0  bg-white border shadow-lg shadow-black rounded-lg max-[1029px]:h-50 max-[1029px]:px-2 max-[1029px]:relative  max-[1338px]:w-250  max-[1029px]:w-full ">
            <div className="  h-22 w-25 flex overflow-hidden max-[1029px]:h-46 max-[1029px]:w-80  max-[1338px]:w-30  ">

              
              <img
                className="h-full w-full shrink-0 transition-all ease-in duration-150 hover:scale-120 "
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
                alt=""
              />
            </div>
            <div
              className=" flex justify-start ml-3 gap-18 w-full items-center max-[1029px]:flex-col max-[1029px]:items-start max-[1029px]:gap-2 max-[1029px]:
              px-2   max-[1338px]:gap-20"
            >
              <div className=" text-lg  font-semibold font-mono max-[1029px]:text-lg ">
                <h1>name</h1>
              </div>
              <div className=" flex  font-bold whitespace-nowrap text-lg">
                {e.size}
              </div>

              <div className=" flex  whitespace-nowrap font-bold justify-center text-lg items-center gap-1 max-[1029px]:text-lg max-[1029px]:gap-2">
                Color:<h1 className="text-lg">{e.color}</h1>
              </div>

              <div className="flex gap-3  font-bold text-xl justify-center items-center max-[1029px]:text-lg">
                <button className="h-6 w-6 flex justify-center items-center cursor-pointer text-lg font-bold  bg-gray-200 ">
                  +
                </button>
                {e.qty}
                <button className="h-6 w-6 flex justify-center cursor-pointer text-lg font-bold items-center bg-gray-200 ">
                  -
                </button>
              </div>

              <div className=" text-lg font-bold max-[1029px]:text-lg">
                <h1>$30</h1>
              </div>

              <div className=" text-2xl text-red-600  cursor-pointer max-[1029px]:text-xl max-[1029px]:hidden">
                <MdDelete />
              </div>

              <div className=" text-2xl position absolute right-2 top-1 hidden max-[1029px]:block ">
                <RxCross2 />
              </div>
            </div>
          </div>
            )



          })
          }
         
        </div>
        {/* <div className=" h-180 w-110 p-4  max-[1338px]:h-auto   max-[456px]:w-full">
          <div className=" h-auto w-full gap-[0.9px] flex flex-col p-[0.9px] shadow-lg  overflow-hidden rounded-lg  shadow-black bg-black">
            <div className=" w-full h-20 bg-blue-100 flex  items-center text-2xl justify-between px-10    max-[456px]:text-xl">
              <h1>Gross</h1>
              <h1>1200</h1>
            </div>
            <div className=" w-full h-20 bg-blue-100 flex  items-center text-2xl justify-between px-10 max-[456px]:text-xl">
              <h1>Shipping</h1>
              <h1>200</h1>
            </div>
            <div className=" w-full h-20 bg-black flex  text-white items-center text-2xl justify-between px-10 max-[456px]:text-xl">
              <h1>Net Total</h1>
              <h1>1200</h1>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Cartpage;
