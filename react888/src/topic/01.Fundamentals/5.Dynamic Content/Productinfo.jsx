const Productinfo = () => {
   const prod = {
    name :'gaming pc',
    price: 150000,
    availability: 'in stock'
  }
  return (
    <div>
      <h1>Productinfo</h1>
        <p>{prod.name}</p>
        <p>{prod.price}</p>
        <p>{prod.availability}</p>
    </div>

  )
}

export default Productinfo