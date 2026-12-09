import React, { useContext, useEffect, useState } from "react";
import Cartdetails from "../components/Cartdetails";
import { UserContext } from "../components/Addtocontext";
import { productinfo } from "../data";
import { Link } from "react-router-dom";

const Carttotalpage = () => {
  let { cartItem } = useContext(UserContext);
  const [productdata, setproductdata] = useState([]);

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
            });
          }
      }
    }

    setproductdata(products);
  }, [cartItem]);
  return (
    <div className="h-auto pt-20 bg-blue-500 ">
      <div className=" h-auto flex   px-4 flex-wrap justify-center gap-3   max-[1499px]:flex-col  max-[1499px]:px-20  max-[1499px]:item-center ">
        <div className="h-full w-[38%] max-[1499px]:w-full  ">
          <div className=" h-20 w-full   pt-2 text-3xl font-bold  font-mono  flex justify-center items-center">
            <h1>Delivery Details</h1>
          </div>

          <form
            action=""
            className="h-155 w-full flex bg-white border-2 border-black rounded-2xl mb-5  flex-col justify-evenly items-center max-[1499px]:"
          >
            <div className=" flex  justify-center items-center gap-20">
              <h1 className="text-3xl font-mono">Name :</h1>
              <input
                className="w-75 h-12 bg-amber-50 rounded-lg text-start text-xl px-2  placeholder:text-lg px-4 border-2 border-black bg-gray-200"
                type="text"
                placeholder="Enter name"
              />
            </div>
            <div className=" flex  justify-center items-center gap-5">
              <h1 className="text-3xl font-mono">Phone No :</h1>
              <input
                className="w-75 h-12 bg-amber-50 rounded-lg text-start text-xl px-2  placeholder:text-lg px-4 border-2 border-black bg-gray-200"
                type="text"
                placeholder="Enter phone no"
              />
            </div>
            
            
            <div className=" flex  justify-center  gap-10">
              <h1 className="text-3xl font-mono">Address :</h1>
              <textarea
                className="w-75 h-50 bg-amber-50 rounded-lg text-start text-xl px-2   placeholder:text-lg px-3 py-2 border-2 border-black bg-gray-200"
                type="text"
                placeholder=" Enter address"
              />
            </div>

            <button className="bg-black text-white w-25 h-12 cursor-pointer rounded-full active:scale-118">
              Submit
            </button>
          </form>
        </div>
        <div className="h-full w-[60%] max-[1499px]:w-full ">
          <div className=" h-20 w-full font-mono pt-2 flex justify-center text-3xl font-bold items-center">
            Cart Total
          </div>
          <div className="h-[45%] px-5 py-2 flex flex-col gap-5 w-full ">
            {productdata.map((e, idx) => {
              let productitem = productinfo.find((event) => event.id == e.id);

              return <Cartdetails key={idx} e={e} productitem={productitem} />;
            })}
          </div>
          <div className=" w-full  py-3 h-auto flex-wrap flex justify-center items-center">
            <div className=" h-100 w-100 p-4  max-[1338px]:h-auto   max-[456px]:w-full">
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
            </div>




            <div className=" h-100 border-2 border-black rounded-xl   w-120 bg-white flex flex-col justify-center gap-10 items-start px-10">
              <div className="h-10  text-3xl flex justify-center w-full items-center">Payment Options </div>

              <div className=" text-2xl flex gap-2 font-mono font-bold"><input type="radio" name="payment" className="cursor-pointer size-6"  />Cash on delivery/COD</div>
                   <div className=" text-2xl flex gap-2 font-mono font-bold"><input type="radio" name="payment" className="cursor-pointer size-6"  />Razorpay</div>
                        <div className=" text-2xl flex gap-2 font-mono font-bold"><input type="radio" name="payment" className="cursor-pointer size-6"  />Net banking</div>

                          <Link to={""}><button className={`bg-black h-12 w-45 cursor-pointer whitespace-nowrap rounded-full text-lg text-white  active:scale-115`}>Make Payment </button></Link>





              
            </div>


          </div>
        </div>
      </div>
    </div>
  );
};

export default Carttotalpage;
