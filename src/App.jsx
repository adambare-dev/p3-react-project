
import Home from "./pages/Home"
import Loggin from "./pages/Loggin"
import Dashbord from "./pages/Dashbord"
import PrivateRpute from "./componants/PrivateRpute"
import { useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
//
import Model_Container from "./mode-componants/Model_Container"

function App() {
    const [user, setUser] = useState(null);


    return (
        <div>
            <Model_Container />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Loggin setUser={setUser} />} />
                    <Route path="/dashbord" element={<PrivateRpute user={user}>
                        <Dashbord />
                    </PrivateRpute>} />
                </Routes>
            </BrowserRouter>
        </div>

    );
}

export default App