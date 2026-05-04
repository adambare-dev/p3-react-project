import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

function User() {
    const navigate = useParams();
    return (

        <div>
            <h1>user profile page</h1>
            <p>User name {navigate.name}</p>

        </div>
    )
}

export default User