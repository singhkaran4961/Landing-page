import React from "react";

const Carttotalpage = () => {
  return (
    <div className="h-screen  pt-20 ">
      <div className=" h-full flex ">
        <div className="h-full w-[50%] bg-amber-300  ">
          <div className=" h-20 w-full bg-amber-200 text-3xl font-bold  flex justify-center items-center">
         
            <h1>Delivery Details</h1>
          </div>

          <form action="" className="h-120 w-full flex  flex-col justify-evenly items-center">
            <div className=" flex  justify-center items-center gap-20">
              <h1 className="text-3xl font-mono">Name :</h1>
              <input className="w-75 h-10 bg-amber-50 rounded-lg text-start text-xl px-2  placeholder:text-lg px-4" type="text" placeholder="Enter name" />
            </div>
             <div className=" flex  justify-center items-center gap-5">
              <h1 className="text-3xl font-mono">Phone No :</h1>
              <input className="w-75 h-10 bg-amber-50 rounded-lg text-start text-xl px-2  placeholder:text-lg px-4" type="text" placeholder="Enter name" />
            </div>
             <div className=" flex  justify-center  gap-10">
              <h1 className="text-3xl font-mono">Address :</h1>
              <textarea className="w-75 h-50 bg-amber-50 rounded-lg text-start text-xl px-2  placeholder:text-lg px-4" type="text" placeholder="Enter name" />
            </div>


            <button className="bg-red-500 text-white w-25 h-12 cursor-pointer rounded-full active:scale-118">Submit</button>
          </form>
        </div>
        <div className="h-full w-[50%] bg-red-300"></div>
      </div>
    </div>
  );
};

export default Carttotalpage;
