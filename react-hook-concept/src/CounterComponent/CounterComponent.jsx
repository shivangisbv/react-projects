import React, {useState} from 'react';

function CounterComponent(){
    const [count, setCount]= useState(0);
    return (
        <>
            <div className='Counter'>
            <h2> counter : {count}</h2>
            <button onClick={()=> setCount(prevCount => prevCount +1)}>Increement</button>
            
            </div>
        </>
    )
}
export default CounterComponent;


