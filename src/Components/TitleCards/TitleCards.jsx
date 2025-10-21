import React, { useEffect, useState } from 'react'
import './TitleCards.css'
import { useRef } from 'react'
import cards_data from '../../assets/assets/cards/Cards_data'
import { Link } from 'react-router-dom'


function TitleCards({title,category}) {
  const cardsRef = useRef()
 
  const[apiData,setapiData] = useState([])
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmZjhmODgxNWU5NmU0MjgwODhkMGY5NTQxMDY5Mjc5MSIsIm5iZiI6MTc1MTIxMTc3Mi41MjksInN1YiI6IjY4NjE1ZWZjZmZmZTNmYWFlMGE0ZDYyOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ABY5w4G2BOApDfpoMpP5aHMyRsT8G_nRK3X_X190NtM'
  }
};

  const handleWheel = (e) => {
    e.preventDefault();
   
    cardsRef.current.scrollLeft += e.deltaY;
}
useEffect(()=>{
   fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapiData(res.results))
  .catch(err => console.error(err));
cardsRef.current.addEventListener('wheel',handleWheel)
},[])
  return (
    <div className='titlecards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card,index)=>( 
            <Link  to={`/player/${card.id}`}  className="card"  key={index}>
                <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="" />
                <p>{card.original_title}</p>
            </Link>
        ))}
      </div>
    </div>
  )
}

export default TitleCards
