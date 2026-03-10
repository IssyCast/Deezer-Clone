import Reproducir from "@/components/reproductor"
import Logo from "../../components/logo"

export default function Dashboard() {

    return (

        <div className="min-h-screen bg-black text-white">

            <div className="flex items-center justify-between px-10 py-4 border-b border-gray-700">

                <Logo size={180} />

                <h2 className="font-semibold">
                    Bienvenid@
                </h2>

            </div>

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-6">
                    Explora música
                </h1>

                <p className="text-gray-400">
                    artistas/organiza
                </p>

                <Reproducir/>
            </div>
        </div>

    )

}