import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
    const looginPage = useNavigate();
    return (
        <div>
            <h1>home page</h1>
            <nav>
                <button>
                    <Link to={"/login"}>LOgg in</Link>
                </button>


                <br />
                <Link to={"/dashbord"}>dashbord</Link>
            </nav>



        </div>
    )
}

export default Home