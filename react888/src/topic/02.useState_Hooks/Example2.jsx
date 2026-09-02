import { useEffect, useState }  from 'react';

const Example2 = () => {
  const [name,setName] = useState(()=>{
    const savedName = localStorage.getItem('name');
    return savedName ? JSON.parse(savedName): "";
  });


  useEffect(()=>{
    localStorage.setItem('name',JSON.stringify(name))
  },[name]);

   const handler = (event) =>{
      setName(event.target.value)
    };

    const handleClear = () =>{
      setName('');
    }


  return (
    <div>
      <h1>Your Name : {name}</h1>
      <input type="text" value={name}onChange={handler} placeholder='Enter your name'/>
      <button onClick={handleClear}> clear name </button>
    </div>
  )
}

export default Example2;