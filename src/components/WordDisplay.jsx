//gap indicates gap between elements
//flex-wrap enables items to move to next line to prevent overflow
//innermost div creates underline
//code inside span displays letter if guessed correctly
function WordDisplay( { selectedWord, guessedLetters })
{
    return(
        <div className="
            flex
            justify-center
            gap-4
            flex-wrap
            mb-16
        ">

            {
                selectedWord.split("").map((letter,index)=>(
                    <div key={index}
                         className="
                            flex
                            flex-col
                            items-center
                         ">
                            <span className="
                                text-4xl
                                h-12
                            ">
                                {
                                    guessedLetters.includes(letter)?letter.toUpperCase():""
                                }
                            </span>
                            
                            <div className="
                                w-8
                                h-1
                                bg-black
                                rounded-full
                            "/>
                            </div>
                )
            
            )
            }

        </div>
    );
}
export default WordDisplay