import { createContext, useContext, useState } from "react"
import { Modal } from "../components/ui/Modal"

const ModalContext = createContext()

export function ModalProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false)
    const [modalContent, setModalContent] = useState({ title: "", text: "" })
    const [resolveCallback, setResolveCallback] = useState(null)

    const openModal = ({ title, text }) => {
        setModalContent({ title, text })
        setIsOpen(true)
        return new Promise((resolve) => {
            setResolveCallback(() => resolve)
        })
    }

    const closeModal = (confirmed) => {
        setIsOpen(false)
        if (resolveCallback) {
            resolveCallback(confirmed)
        }
    }

    return (
        <ModalContext.Provider value={{ isOpen, openModal, closeModal }}>
            {children}
            {isOpen && (
                <Modal>
                    <h2 className="text-center text-xl font-bold">{modalContent.title}</h2>
                    <p className="mt-2 text-center text-slate-500">{modalContent.text}</p>
                    <div className="mt-6 flex justify-center gap-3">
                        <button
                            className="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
                            onClick={() => closeModal(true)}
                        >
                            Confirmar
                        </button>
                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 hover:bg-slate-100"
                            onClick={() => closeModal(false)}
                        >
                            Cancelar
                        </button>
                    </div>
                </Modal>
            )}
        </ModalContext.Provider>
    )
}

export const useModal = () => useContext(ModalContext)
