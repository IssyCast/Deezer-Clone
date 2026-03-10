import Link from "next/link"
import Logo from "../components/logo"

export default function Home() {

    return (

        <div className="min-h-screen bg-[#F2F2F2]">

            <div className="flex items-center justify-evenly px-10 py-4 bg-black ">
                <Logo size={180} />

                <div className="flex items-center gap-4">
                    <Link
                        href="/auth/login"
                        className="border border-gray-500 text-white px-4 py-1 rounded-[10] hover:bg-[#242326] transition">
                        Iniciar sesión
                    </Link>

                    <Link
                        href="/auth/register"
                        className="bg-[#AD47FF] hover:bg-[#BB73FF] text-white px-4 py-1 rounded-[10] transition">
                        Registrarse
                    </Link>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center text-center mt-20 gap-4">

                <h1 className="font-black text-[110px] text-black leading-none">
                    DONDE LA <br />
                    MÚSICA <br />
                    COBRA VIDA
                </h1>

                <p className="text-xl font-semibold text-black">
                    Música en streaming con Deezer-Clone
                </p>
                <Link
                    href="/auth/login"
                    className="border border-gray-500 px-6 py-2 hover:bg-[#BB73FF] transition bg-[#AD47FF] rounded-[10] font-bold">
                    Pruebalo
                </Link>
            </div>
        </div>

    )

}