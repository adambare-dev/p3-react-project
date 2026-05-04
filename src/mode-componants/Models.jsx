import React from 'react'

function Models({ children, onClose }) {
    return (
        <div>
            <h1>Models</h1>
            {children}
            <>
                <button onClick={onClose}>close model</button>
            </>

        </div>
    )
}

export default Models