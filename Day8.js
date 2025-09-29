
import React, { Component } from 'react';
// class Counter extends Component{
//     constructor(props){
//         super(props);
//         this.state={count:0};
//     }
//     increment=()=>{
//         this.setState({count:this.state.count+10});
//     };
//     decrement=()=>{
//         this.setState({count:this.state.count-10});
//     };
//     render(){
//         return(
//             <div>
//                 <h2>Class Counter:{this.state.count}</h2>
//                 <button onClick={this.increment}>+10</button>
//                 <button onClick={this.decrement}>-10</button>
//             </div>
//         );
//     }
// }
// export default Counter;


// class Person extends Component{
//     constructor(props){
//         super(props);
//         this.state={
//             Name:"Lin",
//             Age:18
//         }
//     }

// render(){
//         return(
//             <div>
//                 <p>Name:{this.state.Name}</p>
//                 <p>Age:{this.state.Age}</p>
//             </div>
//         );
//     }
// }
// export default Person;
function App(){
    function handleChange(e){
    console.log(e.target.value);
}
const[toggle ,setToggle]=useState(false);
return(<>
<span style={{border:'1 px'}}>empty</span>

<button onClick={()=>setToggle(!toggle)}>ON/OFF</button>
{toggle?<Day4/>:<Day5/>}
<label><input type='text' onChange={handleChange}on/></label>
</>
);
}
