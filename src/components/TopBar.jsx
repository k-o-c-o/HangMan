//topbar section of Game screen
//flex turns div into flexbox container
//justify between speads child elements apart
//items-start aligns elements to top vertically

function TopBar({ guessesLeft,guessedLetters })
{
    return(
        <div className ="
            flex
            justify-between
            items-start
            mb-10
            w-full
        ">
            <div>
                <h2 className ="text-2xl font-bold">
                    Your Guesses
                </h2>
                <p className="text-xl">
                    {guessedLetters.join(",")}
                </p>
            </div>

            <div>
                <h2 className ="text-2xl font-bold">
                    Guesses Left
                </h2>
                <p className="text-xl text-center">
                    {guessesLeft}
                </p>
            </div>
        </div>
    );
}
export default TopBar
