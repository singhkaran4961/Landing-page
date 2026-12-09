import React, { useContext } from 'react'
import { MdDelete } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { UserContext } from './Addtocontext';


 

const Cartdetails = ({productitem,e}) => {
     let {updatecheck } = useContext(UserContext);
     
    
  return (
   <div className="w-full flex justify-between  px-8 items-center  h-20 shrink-0  bg-white border shadow-lg shadow-black rounded-lg  ">
           
           
              <div className="   text-lg whitespace-nowrap  font-mono  ">
                <h1>{productitem.title}</h1>
              </div>
              <div className=" flex   justify-center items-center gap-1 font-bold whitespace-nowrap text-lg">
                <h1 className="text-lg font-bold"> Size:</h1>
                {e.size}
              </div>

              <div className=" flex font-bold     justify-center text-lg items-center gap-1">
                <h1 className="text-lg font-bold"> Color:</h1>
            <h1 className="text-lg whitespace-nowrap">{e.color}</h1>
              </div>

              <div className="flex gap-1 font-bold  justify-center items-center">
                   <h1 className="text-lg font-bold"> Qty:</h1>
               
              <input  className="w-8 text-lg"  onInput={(event)=>updatecheck(e.id,e.size,e.color,Number(event.target.value))} type="number" min={0} defaultValue={e.qty} max={10} disabled={true}/>
              </div>

               <div className=" flex  font-bold    justify-center items-center gap-1">
                   <h1 className="text-lg font-bold"> Price:</h1>
                <h1 className="text-lg whitespace-nowrap">${productitem.price*e.qty}</h1>
              </div>

             

              <div onClick={(event)=>updatecheck(e.id,e.size,e.color,0)} className=" text-2xl text-red-600  cursor-pointer max-[1029px]:text-xl max-[1029px]:hidden">
                <MdDelete />
              </div>

              <div  onClick={(event)=>updatecheck(e.id,e.size,e.color,0)} className=" text-2xl position absolute right-2 top-1 hidden max-[1029px]:block ">
                <RxCross2 />
              </div>
            
          </div>
  )
}

export default Cartdetails
