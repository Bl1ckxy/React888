import {useState} from 'react';

const Arrofobj = () => {

    const [movies,setMovies] = useState([
        {Id:1,Title:'ShinChan'},
        {Id:2,Title:'ShinChan 2'},
        {Id:3,Title:'ShinChan 3'},
    ]);

    const handleClick = () =>{
        setMovies(movies.map(m => m.Id == 1 ? {...movies,Title:'ShinChan Bungle in the jungle'}:m))
    }

  return (
    <div>
        {movies.map(m=>(
            <li key={Math.random()}>{m.Title}</li>
        ))}

        <button onClick={handleClick}>Change name</button>
    </div>
  )
}

export default Arrofobj;