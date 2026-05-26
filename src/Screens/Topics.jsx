/*import { useNavigate } from "react-router-dom";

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
import Layout from "../components/Layout";
import Title from "../components/Title";
import TopicCard from "../components/TopicCard";

import foodi from "../assets/images/foodi.png";
import moviei from "../assets/images/moviei.png";
import cityi from "../assets/images/cityi.png";
import animali from "../assets/images/animali.png";

function Topics() {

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
        />

        <TopicCard
          title="Movies"
          image={moviei}
        />

        <TopicCard
          title="Cities"
          image={cityi}
        />

        <TopicCard
          title="Animals"
          image={animali}
        />

      </div>

    </Layout>

  );

}

export default Topics;