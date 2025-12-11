import Link from "next/link";
import { Gamepad2, Gift, ShieldCheck, Zap } from "lucide-react";

const categories = [
    { name: "Valorant NFA - Ativas/Inativas", icon: Gamepad2, color: "text-red-400" },
    { name: "Valorant NFA - Skins Garantidas", icon: Zap, color: "text-purple-400" },
    { name: "Valorant NFA - Rank Garantido", icon: ShieldCheck, color: "text-yellow-400" },
    { name: "LootBox", icon: Gift, color: "text-blue-400" },
    { name: "Valorant - Diversos", icon: Gamepad2, color: "text-green-400" },
];

export function CategoryBar() {
    return (
        <div className="bg-zinc-900/50 border-b border-white/5 py-4">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                    {categories.map((cat, idx) => (
                        <Link
                            key={idx}
                            href="#"
                            className="flex flex-col items-center gap-2 group min-w-[100px]"
                        >
                            <div className={`h-12 w-12 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5 group-hover:border-${cat.color.split('-')[1]}-500/50 transition-all group-hover:bg-zinc-800/80`}>
                                <cat.icon className={`h-6 w-6 ${cat.color}`} />
                            </div>
                            <span className="text-xs text-center font-medium text-gray-400 group-hover:text-white transition-colors max-w-[120px]">
                                {cat.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
