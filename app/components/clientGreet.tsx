"use client"
import { useState } from "react";

export const ClientGreet = () => {
    console.log('This is client component.');
    const [counter, setCounter] = useState(0);
    return (
        <div>
            <h1>Hai, There..</h1>
            <h2>Clicked {counter} times</h2>
            <button onClick={() => setCounter(counter + 1)} >Click Me</button>
        </div>
    )
}