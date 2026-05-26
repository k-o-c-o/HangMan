import { useNavigate } from "react-router-dom";

function Topics()
{
    const navigate = useNavigate();
    const selectTopic = (topic)=>{
        localStorage.setItem("topic",topic);//stores chosen topic in browser storage to rememebr tpic when user goes to rules page
        navigate("/Rules");
    }

    return(
        <div>
            <h1>Choose Topic</h1>
            <button onClick={()=> selectTopic("Food")}>Food</button>
            <button onClick={()=> selectTopic("Movies")}>Movies</button>
            <button onClick={()=> selectTopic("Cities")}>Cities</button>
            <button onClick={()=> selectTopic("Animals")}>Animals</button>
        </div>
    );
}

export default Topics;