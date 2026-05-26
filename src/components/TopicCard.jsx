function TopicCard({ title, image, onClick })
{
    //p creates inner spacing
    //gap is space between child elements
    //items-center is horizontal centering and justify-center is vertical centering
    //object-contain keeps aspect ratios correct
    return(
        <div onClick = {onClick} 
            className ="
                bg-white
                shadow-md
                rounded-3xl
                p-4
                active:scale-95
                transition
                duration-150
                flex
                flex-col
                items-center
                justify-center
                gap-4
        ">
            <h2 className=" text-2xl">
                {title}
            </h2>

            <img src={image} alt={title} className=" 
                                                    w-24
                                                    h-24
                                                    object-contain"/>
        </div>
    );
}
export default TopicCard; 