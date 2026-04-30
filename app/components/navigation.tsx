'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignInButton, UserButton, Show } from "@clerk/nextjs";

export default function Navigation() {

    let pathName = usePathname();

    return (
        <div>
            <nav className="flex justify-center align-center">
                <Link href="/" className={pathName === "/" ? "font-bold mr-4" : "text-blue-500 mr-4"} >Menu</Link>
                <Link href="/about" className={pathName === "/about" ? "font-bold mr-4" : "text-blue-500 mr-4"}>About</Link>
                <Link href="/products/iphone" className={pathName.startsWith("/products") ? "font-bold mr-4" : "text-blue-500 mr-4"}>Products</Link>
                <Show when="signed-out">
                    <SignInButton mode="modal" />
                </Show>
                <Show when="signed-in">
                    <UserButton />
                </Show>
            </nav>
        </div>
    )
}