"use client"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"
import { useState } from "react"
import { PaymentModal } from "./payment-modal"

interface GiftCardProps {
  id: number
  title: string
  price: string
  image: string
}

export function GiftCard({ id, title, price, image }: GiftCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleGift = () => {
    setIsModalOpen(true)
  }

  return (
    <>
      <div
        className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-neutral-100 h-64">
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col justify-between h-48">
          <div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2 line-clamp-2">{title}</h3>
            <p className="text-2xl font-light text-rose-600 mb-4">{price}</p>
          </div>

          {/* Button */}
          <Button
            onClick={handleGift}
            className="w-full bg-rose-600 hover:bg-rose-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200"
          >
            <ShoppingBag className="w-4 h-4" />
            Presentear
          </Button>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} giftTitle={title} price={price} />
    </>
  )
}
