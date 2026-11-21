import ReactDOM from "react-dom"

export function Modal({ children }) {
    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">{children}</div>
        </div>,
        document.getElementById("modal"),
    )
}
