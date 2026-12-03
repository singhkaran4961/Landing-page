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

  function addToCart(id, size, setsizes, colors) {
    if (size == "") {
      setsizes(" Please provide the size");
      return;
    }

    let copy = structuredClone(cartItem);

    console.log("Cart ITEM : ", copy);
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
      copy[id][colors] = {};
      copy[id][colors][size] = 1;
    }

    setCartItem(copy);
  }

  useEffect(() => {
    cartTotal();
  }, [cartItem]);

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
