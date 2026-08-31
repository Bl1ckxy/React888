const App = () => {
  // const num = [1,2,3,4,5];
  const userInfo = [
    {
      name:'harsh',
      mail:'harsh@example.com',
      phno:986
    },
    {
      name:'harsh1',
      mail:'harsh1@example.com',
      phno:9861
    },
    {
      name:'harsh2',
      mail:'harsh2@example.com',
      phno:9862
    },
  ];

  return (
/* <div>

 {num.map((eachnum) => (
 <ul key={eachnum}>
  <li>{eachnum}</li>
 </ul>

 ))}
</div> */

<main>
  {userInfo.map(({name,mail,phno})=>(
    <ul>
      <li>{name}</li>
      <li>{mail}</li>
      <li>{phno}</li>
    </ul>
  ))}
</main>



  );
};

export default App;


