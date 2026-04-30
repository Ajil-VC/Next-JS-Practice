"use client"
import { useState } from "react";
import { useAuth, useUser } from "@clerk/nextjs";

export const ClientGreet = () => {

    // const { isLoaded, userId, sessionId, getToken } = useAuth();
    const { isLoaded, isSignedIn, user } = useUser();

    console.log('This is client component.');
    const [counter, setCounter] = useState(0);

    // if (!isLoaded || !userId) return null;
    if (!isLoaded || !isSignedIn) return null;

    return (
        <div>
            <h1>Hai, There..</h1>
            <h2>Clicked {counter} times</h2>
            <button onClick={() => setCounter(counter + 1)} >Click Me</button>
        </div>
    )
}