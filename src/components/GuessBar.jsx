import { useState } from "react";

function GuessBar({ handleGuess }) {

  const [input, setInput] = useState("");

  const submitGuess = () => {

    if (!input) return;

    handleGuess(input);

    setInput("");

  };

  return (

    <div
      className="
      flex
      gap-4
      w-full
      "
    >

      <input

        value={input}

        onChange={(e) =>
          setInput(e.target.value)
        }

        placeholder="Make your guess"

        maxLength={1}

        className="
        flex-1
        border-2
        border-black
        rounded-2xl
        px-4
        py-3
        text-xl
        "

      />

      <button

        onClick={submitGuess}

        className="
        bg-black
        text-white
        px-6
        rounded-2xl
        text-xl
        "

      >
        Enter
      </button>

    </div>

  );

}

export default GuessBar;