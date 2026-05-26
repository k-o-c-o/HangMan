function Title({ text })
{
    //mb- margin bottom adds space below the element
    return(
        <h1 className ="
            text-5xl
            text-center
            font-bold
            mb-12
        ">
            {text}
        </h1>
    );
}
export default Title;