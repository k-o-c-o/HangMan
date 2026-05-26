import {BrowserRouter, Routes, Route } from "react-router-dom";
//BrowserRouter checks URL to see what route is to be displayed
//Routes store all possible routes
//Route is used to define one route

import Home from "./Screens/Home";
import Topics from "./Screens/Topics";
import Rules from "./Screens/Rules";
import Game from "./Screens/Game";
import Win from "./Screens/Win";
import Lose from "./Screens/Lose";

function App()
{
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element = {<Home/>}/>
                <Route path="/Topics" element={<Topics />} />
                <Route path="/Rules" element={<Rules />} />
                <Route path="/Game" element={<Game />} />
                <Route path="/Win" element={<Win />} />
                <Route path="/Lose" element={<Lose />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;