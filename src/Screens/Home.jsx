import { useNavigate } from "react-router-dom";
// used for navigating between pages in a React application
//it is a hook (functions strting with use)
//using <a> tag in html refreshes whole page but using recat router updates browser URL without refreshing whole page
//DOM is document bject model - it represents the webpage as a tree like structure.
//React uses a virtual DOM that updates only the necessary parts on the original DOM rather that its entirety

function Home()
{
    const navigate = useNavigate() //navigate now becomes a function
    return(
        <div>
            <h1>HangMan</h1>
            <button onClick={()=> navigate("/topics")}>
                Start
            </button>
        </div>
    );

}

export default Home;