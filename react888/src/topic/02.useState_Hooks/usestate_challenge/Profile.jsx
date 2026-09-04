import {useState} from 'react';

const Profile = () => {

    const [profile,setProfile] = useState({
        name : ' ',
        age : ' '
    });


    const handleChange = (e) =>{
      const {name,value} = e.target;

      setProfile((pehle)=>({
        ...pehle,[name]:value
      }))

    }

  return (
    <div>
        <h1>User Profile</h1>
        <label>Name:
          <input type="text" name='name' value={profile.name} onChange={handleChange} />
        </label>
        <label>Age:
          <input type="number" name='age' value={profile.age} onChange={handleChange} />
        </label>

    <h3>Profile information</h3>
    <p>Name:{profile.name}</p>
    <p>Name:{profile.age}</p>

    </div>
  )
}

export default Profile;