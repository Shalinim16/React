import React from 'react';

const UserCard=(props)=>{
    const{name,email,age}=props;


return(
    <div className='user'>
    <h2>{name}</h2>
    <p>Email:{email}</p>
    <p>Age:{age}</p>
    </div>
)
}

export default UserCard;