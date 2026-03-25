import Link from "next/link"
import Logo from "../components/logo"

export default function Home() {

    return (

        <div className="min-h-screen bg-[#F2F2F2]">

            <div className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 bg-black gap-4 md:gap-0">

                <div className="block md:hidden">
                    <Logo size={120} />
                </div>
                <div className="hidden md:block">
                    <Logo size={180} />
                </div>

                <div className="flex items-center gap-2 md:gap-4">
                    <Link
                        href="/auth/login"
                        className="border border-gray-500 text-white px-3 md:px-4 py-1 rounded-[10px] hover:bg-[#242326] transition text-sm md:text-base">
                        Iniciar sesión
                    </Link>

                    <Link
                        href="/auth/register"
                        className="bg-[#AD47FF] hover:bg-[#BB73FF] text-white px-3 md:px-4 py-1 rounded-[10px] transition text-sm md:text-base">
                        Registrarse
                    </Link>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center text-center min-h-[70vh] md:min-h-0 mt-0 md:mt-20 gap-4 px-4">

                <h1 className="font-black text-[42px] md:text-[110px] text-black leading-tight md:leading-none">
                    DONDE LA <br />
                    MÚSICA <br />
                    COBRA VIDA
                </h1>

                <p className="text-base md:text-xl font-semibold text-black">
                    Música en streaming con Deezer-Clone
                </p>

                <Link
                    href="/auth/login"
                    className="border border-gray-500 px-4 md:px-6 py-2 hover:bg-[#BB73FF] transition bg-[#AD47FF] rounded-[10px] font-bold text-sm md:text-base">
                    Pruébalo
                </Link>

            </div>
        </div>

    )

}