import { useNavigate } from "react-router-dom";

function Lose()
{
    const navigate = useNavigate();
    return(
        <div>
            <h1> You Lost !</h1>
            <button onClick={()=>navigate("/")}>Back Home</button>
            <button onClick={()=>navigate("/Game")}>Play Again</button>
        </div>
    );
}

export default Lose;