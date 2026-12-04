import { Outlet } from "react-router"
import { ToastContainer, Bounce } from "react-toastify"
import Nav from "./Nav"
import Footer from "./Footer"

export default function Layout() {
    return (
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800">
            <ToastContainer position="top-right" autoClose={2000} theme="light" transition={Bounce} />
            <Nav />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}
