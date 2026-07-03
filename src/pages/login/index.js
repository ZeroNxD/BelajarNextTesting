import { useRouter } from "next/router"

export default function LoginPage(){
    const router = useRouter();
    const handleClick = () => {
        console.log("testing");
        router.push("/");
    }
    return (
        <>
            <h1>
                Login Page
            </h1>

            <p>Waduhek</p>

            <button onClick={handleClick}>
                Testingmoni
            </button>
        </>
    )
}