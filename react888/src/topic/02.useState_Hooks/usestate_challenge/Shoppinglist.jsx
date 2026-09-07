import { useState } from "react";


const ShoppingList = () =>{

    const [items,setItems] = useState([]);
    const [name,setName] = useState(' ');
    const [quantity,setQuantity] = useState(' ');


    const handleSubmit = (e)=>{
        e.preventDefault()


        const newItem = {
            name,
            quantity: parseInt(quantity),
        };

        setItems((pehle)=>[...pehle,newItem]);
        setName(' ');
        setQuantity(' ');
    }

    return(
        <div>
            <h1>
            Shopping list:
            </h1>

        <form onSubmit={handleSubmit}>
            <input 
            type="text" 
            placeholder="enter item name" 
            value={name}
            onChange={e=>setName(e.target.value)}
            />

            <input 
            type="number" 
            placeholder="item quantity" 
            value={quantity}
            onChange={e=>setQuantity(e.target.value)}
            />

            <button type="submit">Add item</button>
        </form>

        <ul>
            {items.map((items,index)=>{
                <li key={index}>
                    {items.name} - Quantity - {items.quantity}
                </li>
            })}
        </ul>
        
        </div>
    )
}

export default ShoppingList;