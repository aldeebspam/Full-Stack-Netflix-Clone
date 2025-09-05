import React, { useEffect, useRef, useState } from 'react'
import './TitleCard.css'
import { Link } from 'react-router-dom';





export default function TitleCards({title, category}) {

  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMmQ4YTVkNmQ3ZjMxZDRkMTgwN2RkMWI3NTk0MTU2MiIsIm5iZiI6MTc0MTg1MTUwNC41NzIsInN1YiI6IjY3ZDI4YjcwZWVkYjUzZTUyYzFkZTcxYiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Y2BKQS-zfiUnEM2bq-RK5jRDB8eN-Dup4LHr9XvSG_U'
    }
  };
  

  const handleWheel = (event)=>{
    event.preventDefault()
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(()=>{

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel', handleWheel)
  },[])


  return (
    <div className='title-cards'>
      <h2>{title?title:'Popular on Netflix'}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500/`+card.backdrop_path} alt="" />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}
