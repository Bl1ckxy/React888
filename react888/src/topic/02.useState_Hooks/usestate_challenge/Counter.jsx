import {useState} from 'react'

const Counter = () => {
  const [click,setCLick] = useState(0);

    return (
    <div>
        <h1>Count:{click}</h1>
        <button onClick={()=>setCLick(click+1)}>increment</button>
        <button onClick={()=>setCLick(click-1)}>decrement</button>
    </div>
  )
}

export default Counter;
