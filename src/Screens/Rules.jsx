import { useNavigate } from "react-router-dom";

function Rules()
{
    const navigate = useNavigate();
    return(
        <div>
            <h1>Rules</h1>
            <p>
                Guess the word before the hangman dies.

            </p>
            <p>
                Note:
                Vowels are represented by crosses underneath the dashes.
            </p>

            <button onClick = {()=>navigate("/Topics")}>Continue</button>
        </div>
    );
}

export default Rules;