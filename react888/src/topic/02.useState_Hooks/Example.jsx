import { useState } from "react"

const Example = () => {
  const [count,setCount] = useState(()=>{
    const initialCount= 16;
    return initialCount;
  })

  const incr = () =>{
    setCount((c)=>c+1);
  }

  return (
    <div>
      <h1>count:{count}</h1>
      <button onClick={incr}>increment</button>
    </div>
  )
}

export default Example