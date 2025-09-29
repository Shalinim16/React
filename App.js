// // import React, { useState, createContext } from "react";
// // // import Header from "./Header";
// // // import User from "./User";
// // // import store from "./store";
// // // import Airpods from "./Airpods";

// // import Head from "./MedicalHead";

// // export const UserContext = createContext();

// // function App() {
// //   const [userName , setUserName] = useState({
// //     col1: "store",
// //     col2: "ipad",
// //     col3:'watch',
// //     col4:'airpods',
// //     col5:'Iphone',
// //   });

// //   return (
// //   <>
// //     <UserContext.Provider value={userName}>
// //       <Head/>
// //       {/* <button onClick={()=>setUserName(prev=>(
// //         {
// //           ...userName,
// //           theme:!prev.theme
// //         }
// //       ))}>Change</button> */}

// //     </UserContext.Provider>
// //     </>
// //   );
// // }

// // export default App;





// // import React from 'react';
// // import ProductCart from "./Product/Headerform/ProductCart";
// // import Cart  from './Product/Headerform/Cart';

// // function App(){
// //   return(
// //   <>
// //   <ProductCart/>
// //    <Cart/>
// //   </>
// //   );
// // }
// // export default App;



// // import React from "react";
// // import UserCard from "./Product/Headerform/User/UserCard";

// // const App = () => {
// //   const users = [
// //     { name: "AAA", email: "aa@example.com", age: 25 },
// //     { name: "BBB", email: "bb@example.com", age: 30 },
// //     { name: "CCC", email: "cc@example.com", age: 28 },
// //   ];

// //   return (
// //     <div>
// //       <h1>User Cards</h1>
// //       <div >
// //         {users.map((user, index) => (
// //           <UserCard
// //             key={index}
// //             name={user.name}
// //             email={user.email}
// //             age={user.age}
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default App;



// // import React from 'react';
// // import Login from "./Product/Headerform/Login"
// // import Logout from "./Product/Headerform/Logout"
// // import Head from './Product/Headerform/UseContext';

// // function App() {
// //   return (
// //     <>
// //     <Head/>

// //     </>
// //   )
// // }

// // export default App



// import { Store } from "./StoreRedux";
// import { Provider } from "react-redux";
// import ChildrenForRedux from "./ChildrenForRedux";


// function App(){

//   return(
//     <>
//     <Provider store={Store}>

//       <ChildrenForRedux />
//       {/* <ProductCart/> */}
//     </Provider>
//     </>
//   )
// }

// export default App;


// // import React from "react";
// // import ProductCart from "./Product/ProductCart";
// // import { Cart } from "./Product/Product/Cart";
// // import { reducer } from "./Product/Product/reducer";
// // import Provider from 'react-redux';
// // import store from './storeRedux';
// // function App(){
// //   return(
// //     <>
// //     <div>
// //       <Provider store={store}>
// //       <ProductCart/>
// //       </Provider>
// //     </div>
// //     </>
// //   )
// // }
// // export default App;




// App.js
// import React from "react";
// import { Provider } from "react-redux";
// import { Store } from "./StoreRedux"; // your Redux store
// import ChildrenForRedux from "./ChildrenForRedux"; // your component

// function App() {
//   return (
//     <Provider store={Store}>
//       <div className="App">
//         <ChildrenForRedux />
//       </div>
//     </Provider>
//   );
// }

// export default App;


import React from "react";
// import Render from "./DemoHome";

function App(){
  return(
    <>
    <Render/>
    </>
  )
}

export default App;