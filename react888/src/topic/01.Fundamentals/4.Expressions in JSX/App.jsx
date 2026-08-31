import Expressions from "./Expressions";



const App = () => {
const nameFirst = 'harsh';
const mul = (a,b) => a*b;
  return (
 <div>
  <Expressions/>
  <h1>{nameFirst}</h1>
<p>my firends name list : {['harsh' , 'Atharva' , 'aryan' , 'farhaan' , 'yogesh']}</p>
<p>multiplying 5 x 5 = {mul(5,5)}</p>
 </div>
  );
};

export default App;