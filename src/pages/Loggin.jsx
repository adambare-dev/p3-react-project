import React from 'react'
import { useNavigate } from 'react-router-dom';

function Loggin({ setUser }) {
    const navigate = useNavigate();
    function hundleLoggIn() {

       const fakeUser = "Adam";
        setUser(fakeUser);
        navigate("/dashbord");
      
    }
    return (
        <div>
            <h1>Loggin page</h1>
            <button onClick={hundleLoggIn}>Loggin</button>
        </div>
    )
};

export default Loggin