function Button({ text,onClick })
//props are inputs to functions and here text is the button label and onClick is the click behaviour
{
    //px and py are horizontal and vertical padding
    //rounded is used to round corners of the button
    //medium shadow effect
    //active: scale-95 :button shrinks when clicked
    //150ms for transitions
    return(
        <button onClick = {onClick}
        className ="
        bg-black
        text-white
        px-6  
        py-3
        rounded-2xl
        text-2xl
        shadow-md
        active:scale-95
        transition
        duration-150
        ">
            {text}
        </button>
    );

}
export default Button;