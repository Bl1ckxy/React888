import {useState} from 'react'

const Usestate2 = () => {
    const [frnds,setFrnds] = useState(['harsh','myself']);
    const addFrnd = () =>setFrnds([...frnds,'nihh']);
    const rmFrnd = () =>setFrnds(frnds.filter(f=>f!='harsh'));
    const upFrnd = () =>setFrnds(frnds.map(f=>f=='harsh' ? 'harsh rokade':f));
  return (
    <div>
        {frnds.map((f)=>(
           <ul><li>{f}</li></ul>
        ))}

    <button onClick={addFrnd}>Add new friend</button>
    <button onClick={rmFrnd}>remove a  friend</button>
    <button onClick={upFrnd}>update friend</button>
 


    </div>
  )
}

export default Usestate2;