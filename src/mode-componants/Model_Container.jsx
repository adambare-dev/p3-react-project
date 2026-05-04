import React, { useState } from 'react'
import Models from './Models';
function Model_Container() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <h1>Model_Container</h1>
            <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? "close modal" : "open modal"}</button>
            {isOpen && <Models onClose={() => setIsOpen(false)}>
                <h3>hello ✋🏻</h3>
                <p>model is oppened 😁</p>
            </Models>}
            {/* {isOpen && <p>model is oppened</p>} */}

        </div>
    )
}

export default Model_Container