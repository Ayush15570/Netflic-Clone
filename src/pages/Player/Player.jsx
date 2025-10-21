import React, { useEffect, useState } from 'react'
import './PLayer.css'
import back_arrow_icon from '../../assets/assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom';
function Player() {

const [apiData,setapiData] = useState({
  name:"",
  key:"",
  published_at:"",
  type:""
});
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjhmODgxNWU5NmU0MjgwODhkMGY5NTQxMDY5Mjc5MSIsIm5iZiI6MTc1MTIxMTc3Mi41MjksInN1YiI6IjY4NjE1ZWZjZmZmZTNmYWFlMGE0ZDYyOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ABY5w4G2BOApDfpoMpP5aHMyRsT8G_nRK3X_X190NtM'
  }
};

const {id} = useParams();
const navigate = useNavigate()

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results[0]))
  .catch(err => console.error(err));
},[])


  return (
    <div className='player'>
        <img src={back_arrow_icon} alt="" onClick={()=>{navigate(-2)}} />
         <iframe width="90%" height='90%' 
         src={`https://www.youtube.com/embed/${apiData.key}`} 
         title="trailer" allowFullScreen  frameBorder="0"></iframe>

         <div className="player-info">
            <p>{apiData.published_at.slice(0,10)}</p>
            <p>{apiData.name}</p>
            <p>{apiData.type}</p>
         </div>
    </div>
  )
}

export default Player
