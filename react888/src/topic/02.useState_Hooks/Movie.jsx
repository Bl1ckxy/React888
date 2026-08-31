import {useState} from 'react';


const Movie = () => {

    const [movie,setMovie] = useState({
       Title: 'WRECKER 4',
       Ratings: 7.3, 
    });

    const changeRatings = () =>setMovie({...movie,Ratings:8.2});

  return (
    <div>
        <h1>Title:{movie.Title}</h1>
        <h1>Title:{movie.Ratings}</h1>

        <button onClick={changeRatings}>Change Ratings</button>
    </div>
    
  )
}

export default Movie;