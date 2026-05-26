import { useNavigate } from "react-router-dom";

function Win()
{
    const navigate = useNavigate();
    return(
        <div>
            <h1>You Guessed it Right !</h1>
            <button onClick={()=> navigate("/")}>Back Home</button>
            <button onClick = {()=>navigate("/Game")}>Play again</button>

        </div>
    );
}
export default Win;