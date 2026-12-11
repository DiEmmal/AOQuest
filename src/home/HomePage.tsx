    import { Link } from "react-router"

    export const HomePage = () => {
        return(
            <div className="flex flex-col items-center  h-screen bg-linear-to-b from-sky-400 to-sky-200">
                
            <p className="text-2xl font-bold">Create, share, analyze and visualize surveys with ease.</p>

            <button className="cursor-pointer flex flex-col items-center justify-center bg-white mt-8 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">

            <Link to="/create" className="text-lg font-semibold text-sky-600 hover:text-sky-800">Create a Survey</Link>

            </button>

            </div>
        )

    }