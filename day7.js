import React from 'react';

let n1=prompt("Enter number of students");
n1=parseInt(n1);
let n2=prompt("Enter total no of students");
n2=parseInt(n2);
let per=(n1/n2)*100;
function Day7(){
    return(
        <div>
            {per}
        </div>
)
}

export default Day7;