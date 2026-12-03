import { createContext, useEffect, useState } from "react";

export let UserContext = createContext();

function UserData({ children }) {
  let [cartItem, setCartItem] = useState({});


function cartTotal(){
    let totalValue = 0

    for (let id in cartItem){
      // console.log("total cart ",id)
      for(let size in cartItem[id]){
        // console.log("total cart size ",size)
        // console.log("total cart number ",cartItem[id][size])
        if(cartItem[id][size]>0){
          totalValue += cartItem[id][size]
        }

       

      }
    }

    return totalValue

  }

  function addToCart(id, size,setsizes,colors) {
    if (size == "") {
     setsizes(" Please provide the size")
      return;
    }

  console.log(colors);
  
   
    
    let copy = structuredClone(cartItem);
   
    console.log("Cart ITEM : ", copy);
    if (copy[id]) {
      if (copy[id][size]) {
        copy[id][size] += 1;
        
      } else {
        copy[id][size] = 1;
      }
    } else {
      copy[id] = {};
      copy[id][size] = 1;
      
     
    }
console.log(copy);



    setCartItem(copy)


  
    
  }



useEffect(() => {
cartTotal()
 
}, [cartItem])




  let obj = {
    addToCart,
    cartTotal,
  };

  return <UserContext.Provider value={obj}>{children}</UserContext.Provider>;
}

export default UserData;

// {
//     1:{
//         s : 3,
//         m:1,
//     }
// }
