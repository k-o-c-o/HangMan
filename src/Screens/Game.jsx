import { useEffect, useState } from "react";
/*
React stores changing data that affects the UI . This is known as state.
React provides useState to store state.
eg : const[ count, setCount ] = useState(0)
        count stores current value
        setCount is the function used to update state
        useState(0) stores the initial value as 0
        when using normal variables it wont update the UI when the variable changes

useEffect is used when we want the code to run at specific times(side effect [eg: API calls, timers])
eg : useEffect(()=>{},[]); - run when the component loads
     useEffect(()=>{},[count]); - run whenever count changes
     useEffect(()=>{}); - run after every render
*/
import { useNavigate } from "react-router-dom";
import words from "../Data/words";

function Game()
{
    const navigate = useNavigate();

    const[selectedWord,setSelectedWord] = useState(""); //store word
    const[hint,setHint] = useState("");  //strore hint

    const[guessedLetters, setGuessedLetters] = useState([]); //stores guessded letters
    const[wrongGuesses, setWrongGuesses]= useState(0); //stores wrong guess count

    const maxWrong = 6; //no. of guesses allowed

    //for selecting word
    useEffect(()=>{
        const topic = localStorage.getItem("topic"); //gets topic stored in localstorage
        const topicwords = words[topic]; //stores all words belonging to that topic
        const randomword = topicwords[Math.floor(Math.random()*topicwords.length)]; //generates random index 
        setSelectedWord(randomword.word);
        setHint(randomword.hint);
    },[]);//empty dependency array means run only when page opens

    //fucntion to handle guesses
    const handleGuess = (letter)=>{
        letter = letter.toLowerCase();
        //if letter is already guessed
        if(guessedLetters.includes(letter))
            return;
        //append letter to guessedLetters using spread operator
        setGuessedLetters([...guessedLetters,letter]);
        //check if guess is valid
        if(!selectedWord.includes(letter))
        {
            setWrongGuesses(prev=>prev+1);
        }
    };

    //winning logic
    //takes selected word and splits it into letters . if every letter has been guessed the player wins
    const isWinner = selectedWord && selectedWord.split("").every(letter=>guessedLetters.includes(letter));

    //Losing logic
    const isLoser = wrongGuesses >= maxWrong;

    useEffect(()=>{
        if(isWinner)
            navigate("/Win");
        if(isLoser)
            navigate("/Lose");
    },[isWinner,isLoser]);

    return(
        <div>
            <h2>
                Wrong Guesses:
                {wrongGuesses}/{maxWrong}
                {/*gets the state of wrongGuesses*/}
            </h2>

            
            <h2>
                {selectedWord && selectedWord.split("").map(letter => guessedLetters.includes(letter)?letter:" _ " ).join(" ")}
                {/* splits the word into letters and if letter is not guessed , put a dash. Join the splitted array into a string using space */}

            </h2>

            <input 
                maxLength= "1"
                onKeyDown={(e)=> {
                        if(e.key === "Enter")
                        {
                            handleGuess(e.target.value);
                            e.target.value= "";
                        }
                }}
                
            />
            {/* oneKeyDown and e egts the event object when keyboard key is pressed inside input 
                    target is the input element and value is the text inside input*/}

            <button onClick ={()=>alert(hint)}>Hint</button>
        </div>
    );

}

export default Game;