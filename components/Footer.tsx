import Link from "next/link";
import { Youtube, Instagram, Mail, Clock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-zinc-950 border-t border-white/5 pt-12 pb-8 text-sm text-gray-400">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Column 1: Customer Service */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Atendimento ao Cliente</h3>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <Clock className="h-5 w-5 text-green-500 shrink-0" />
                                <span>Seg a Sáb: 12h às 20h<br />Domingo: Fechado</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-green-500 shrink-0" />
                                <a href="mailto:guapstore@gmail.com" className="hover:text-green-500 transition-colors">guapstore@gmail.com</a>
                            </div>
                            <div className="flex gap-4 mt-4">
                                <Link href="#" className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                                    <Instagram className="h-5 w-5" />
                                </Link>
                                <Link href="#" className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
                                    <Youtube className="h-5 w-5" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Policies */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Nossas Políticas</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:text-green-500 transition-colors">Seus Pedidos</Link></li>
                            <li><Link href="#" className="hover:text-green-500 transition-colors">Termos de Serviço</Link></li>
                            <li><Link href="#" className="hover:text-green-500 transition-colors">Garantia e Reembolso</Link></li>
                            <li><Link href="#" className="hover:text-green-500 transition-colors">Política de Privacidade</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Newsletter */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Novidades</h3>
                        <p className="mb-4">Cadastre-se para receber promoções exclusivas.</p>
                        <form className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Seu e-mail"
                                className="flex-1 bg-zinc-900 border border-zinc-800 rounded px-3 py-2 focus:outline-none focus:border-green-500"
                            />
                            <button
                                type="submit"
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium transition-colors"
                            >
                                Enviar
                            </button>
                        </form>
                    </div>

                    {/* Column 4: Verification / Payment */}
                    <div>
                        <h3 className="text-white font-bold mb-4">Loja Verificada</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <div className="bg-white/5 p-2 rounded border border-white/10">
                                <span className="text-xs font-semibold text-green-400 flex items-center gap-1">
                                    🔒 SSL Seguro
                                </span>
                            </div>
                            <div className="bg-white/5 p-2 rounded border border-white/10">
                                <span className="text-xs font-semibold text-blue-400 flex items-center gap-1">
                                    🛡️ Google Safe
                                </span>
                            </div>
                        </div>
                        <h3 className="text-white font-bold mb-4">Formas de Pagamento</h3>
                        <div className="flex gap-2">
                            {/* Pix Icon Placeholder */}
                            <div className="h-8 w-12 bg-zinc-800 rounded flex items-center justify-center text-[10px] font-bold text-teal-400">PIX</div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-zinc-800 pt-8 text-center text-xs">
                    <p>&copy; {new Date().getFullYear()} Guap Store. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
