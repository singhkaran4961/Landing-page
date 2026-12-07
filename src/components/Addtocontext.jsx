import { createContext, useEffect, useState } from "react";

export let UserContext = createContext();

function UserData({ children }) {
  let [cartItem, setCartItem] = useState({});




  

  function cartTotal() {
    let totalValue = 0;

    for (let id in cartItem) {
      for (let color in cartItem[id]) {
        for (let size in cartItem[id][color]) {
          if (cartItem[id][color][size] > 0) {
            totalValue += cartItem[id][color][size];
          }
        }
      }
    }
    return totalValue;
  }

  function addToCart(id, size, colors) {
    if (size == "") {
      alert(" Please provide the size");
      return;
    }

    let copy = structuredClone(cartItem);

  
    if (copy[id]) {
      if (copy[id][colors]) {
        if (copy[id][colors][size]) {
          copy[id][colors][size] += 1;
        } else {
          copy[id][colors][size] = 1;
        }
      } else {
        copy[id][colors] = {};
        copy[id][colors][size] = 1;
      }
    } else {
      copy[id] = {};
      copy[id][colors] = {}
      copy[id][colors][size] = 1;
    }

    setCartItem(copy);
  }


function updatecheck(id,size,color,value){

let updatecart=structuredClone(cartItem)
updatecart[id][color][size]=value
setCartItem(updatecart)


}

  useEffect(() => {
    cartTotal();
  }, [cartItem]);

  let obj = {
    addToCart,
    cartTotal,
    cartItem,
    updatecheck,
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
