/*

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
*/
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Title from "../components/Title";
import TopicCard from "../components/TopicCard";

import foodi from "../assets/images/foodi.png";
import moviei from "../assets/images/moviei.png";
import cityi from "../assets/images/cityi.png";
import animali from "../assets/images/animali.png";

function Topics() {

    const navigate = useNavigate();
    const selectTopic = (topic)=>{
        localStorage.setItem("topic",topic);//stores chosen topic in browser storage to rememebr tpic when user goes to rules page
        navigate("/Game");
    };
    //grid layout for topics with 2 columns

  return (

    <Layout>

      <Title text="Choose Your Topic" />

      <div
        className="
        grid
        grid-cols-2
        gap-6
        "
      >

        <TopicCard
          title="Food"
          image={foodi}
          onClick={()=>selectTopic("Food")}
        />

        <TopicCard
          title="Movies"
          image={moviei}
          onClick={()=>selectTopic("Movies")}
        />

        <TopicCard
          title="Cities"
          image={cityi}
          onClick={()=>selectTopic("Cities")}
        />

        <TopicCard
          title="Animals"
          image={animali}
          onClick={()=>selectTopic("Animals")}
        />

      </div>

    </Layout>

  );

}

export default Topics;