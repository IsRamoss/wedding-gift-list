"use client"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  giftTitle: string
  price: string
}

export function PaymentModal({ isOpen, onClose, giftTitle, price }: PaymentModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-neutral-100 rounded-full transition-colors"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5 text-neutral-600" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-serif font-light text-neutral-900 mb-2">Confirmar Presente</h2>
          <p className="text-sm text-neutral-600">
            <span className="font-semibold">{giftTitle}</span> -{" "}
            <span className="text-rose-600 font-medium">{price}</span>
          </p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center mb-8">
          <div className="bg-white p-4 rounded-lg border-2 border-neutral-200">
            <img src="/pix-qr-code.png" alt="QR Code PIX" className="w-64 h-64 object-contain" />
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-rose-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-neutral-700 text-center">
            Escaneie o código QR com seu aplicativo bancário para realizar o pagamento via PIX.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
            Cancelar
          </Button>
          <Button onClick={onClose} className="flex-1 bg-rose-600 hover:bg-rose-700 text-white">
            Pronto
          </Button>
        </div>
      </div>
    </div>
  )
}
