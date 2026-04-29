'use client'
import { useRouter } from "next/navigation";

const AboutPage = () => {

    const router = useRouter();
    return (
        <div>
            <p>THis is about page.</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition" onClick={() => router.push('/')}>Home</button>
        </div>
    )
}

export default AboutPage;