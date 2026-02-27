import { useState } from "react"
import { useNavigate } from "react-router-dom";
import Movies from "./movies";
const MOVIES = [
    { id: 1, movie: "action" },
    { id: 2, movie: "drama" },
    { id: 3, movie: "thriller" },
    { id: 4, movie: "romance" },
    { id: 5, movie: "comedy" },
    { id: 6, movie: "adventure" },
    { id: 7, movie: "sci-fi" },
    { id: 8, movie: "animation" },
    { id: 9, movie: "sports" },
];

export default function Login() {

    const [movie, setMovie] = useState([]);

    const handleClick = (id) => {

        if (movie.includes(id)) {
            // REMOVE ID
            setMovie(movie.filter(m => m !== id));
        } 
        else {
            // ADD ID
            setMovie([...movie, id]);
        }
    };

    const getNameById = (id) => {
        return MOVIES.find(m => m.id === id)?.movie;
    };

    const navigate = useNavigate()
    const handleNavigate = (path)=>{
        const selectedMovies = movie.map(m=>getNameById(m))
        localStorage.setItem("selectedMovies",JSON.stringify(selectedMovies))
        navigate(path)
    }

    return (
        <div style={{ display: "flex" }}>

            {/* Selected Movies */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
            }}>
                {movie.map(m => (
                    <div key={m}>
                        {getNameById(m)}
                        <span style={
                            {
                                marginLeft:"10px",
                                cursor:"pointer"
                            } 
                        }onClick={()=>{handleClick(m)}}>X</span>
                    </div>
                ))}
            </div>

            {/* All Movies */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
            }}>
                {MOVIES.map(m => (
                    <div
                        key={m.id}
                        style={{
                            border: movie.includes(m.id)
                                ? "4px solid green"
                                : "2px solid black",
                            padding: "10px",
                            margin: "10px",
                            cursor: "pointer",
                            fontSize: "20px"
                        }}
                        onClick={() => handleClick(m.id)}
                    >
                        {m.movie}
                    </div>
                ))}
            </div>
        <button disabled={movie.length<3} onClick={()=>{handleNavigate("/movies")}}>Next</button>
        </div>
    );
}