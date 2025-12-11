import Link from "next/link";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
    title: string;
    price: number;
    originalPrice?: number;
    image?: string;
    soldOut?: boolean;
}

export function ProductCard({ title, price, originalPrice, soldOut }: ProductCardProps) {
    return (
        <div className="group relative bg-zinc-900 rounded-xl border border-white/5 overflow-hidden hover:border-green-500/30 transition-all hover:shadow-[0_0_20px_rgba(34,197,94,0.1)]">
            {soldOut && (
                <div className="absolute top-2 right-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                    ESGOTADO
                </div>
            )}

            {/* Image Placeholder */}
            <div className="aspect-[4/3] bg-zinc-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-zinc-700 font-bold text-4xl">
                    VALORANT
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-green-600 hover:bg-green-500 text-white px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        Comprar
                    </button>
                </div>
            </div>

            <div className="p-4">
                <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 min-h-[3.5rem] group-hover:text-green-400 transition-colors">
                    {title}
                </h3>

                <div className="bg-zinc-950/50 rounded-lg p-3 border border-white/5">
                    <div className="text-xs text-gray-500 mb-1">A partir de</div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-green-400 font-bold text-xl">
                            R$ {price.toFixed(2).replace('.', ',')}
                        </span>
                        {originalPrice && (
                            <span className="text-gray-600 text-sm line-through">
                                R$ {originalPrice.toFixed(2).replace('.', ',')}
                            </span>
                        )}
                    </div>
                    <div className="text-[10px] text-gray-500 mt-1">
                        À vista no Pix
                    </div>
                </div>
            </div>
        </div>
    );
}
