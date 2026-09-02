import {useState} from 'react'

const Counter = () => {
  const [click,setCLick] = useState(0);
  const increment = ()=> setCLick(click+1);
  
  
    return (
    <div>
        <h1>COunt:{click}</h1>
        <button onClick={increment}>increment</button>
    </div>
  )
}

export default Counter;
