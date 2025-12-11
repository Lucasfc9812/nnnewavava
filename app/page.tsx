import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CategoryBar } from "@/components/CategoryBar";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  const products = [
    { title: "1 - 150 SKINS NFA | A MELHOR DO MERCADO", price: 1.50 },
    { title: "10 - 150 SKINS NFA + CHANCE DE FAQUINHA", price: 5.90, originalPrice: 9.90 },
    { title: "GERADOR VALORANT (NFA SKINS)", price: 35.00, soldOut: true },
    { title: "FORNECEDOR FULL ACESSO | VALORANT", price: 25.00 },
    { title: "MÉTODO: CONTA NFA SOMENTE SUA", price: 15.00 },
    { title: "VALORANT RANDOM SKINS | 20-100", price: 8.50 },
    { title: "CONTAS LEVEL 20 RANKED READY", price: 12.00 },
    { title: "VALORANT POINTS (VP) MAIS BARATO", price: 45.00 },
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans">
      <Header />

      <CategoryBar />

      {/* Hero / Banner Area */}
      <section className="relative h-[300px] w-full bg-[#0a0a0a] border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Domine o <span className="text-green-500">Valorant</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              As melhores contas, skins e serviços com entrega automática e garantia.
            </p>
            <button className="bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-green-500/20">
              Ver Produtos
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -right-20 top-10 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -left-20 bottom-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </section>

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white border-l-4 border-green-500 pl-4">
            Destaques da Loja
          </h2>
          <div className="flex gap-2">
            {/* Sort/Filter placeholders can go here */}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              {...product}
            />
          ))}
        </div>

        <div className="mt-16 bg-zinc-900 rounded-2xl p-8 border border-white/5 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">Por que escolher a Guap Store?</h3>
            <div className="grid md:grid-cols-3 gap-8 mt-8">
              <div className="p-4">
                <div className="text-4xl mb-4">⚡</div>
                <h4 className="font-bold text-green-400 mb-2">Entrega Automática</h4>
                <p className="text-sm text-gray-400">Receba seu produto imediatamente após a confirmação do pagamento.</p>
              </div>
              <div className="p-4">
                <div className="text-4xl mb-4">🛡️</div>
                <h4 className="font-bold text-green-400 mb-2">Compra Segura</h4>
                <p className="text-sm text-gray-400">Utilizamos os meios de pagamento mais seguros do mercado.</p>
              </div>
              <div className="p-4">
                <div className="text-4xl mb-4">💎</div>
                <h4 className="font-bold text-green-400 mb-2">Qualidade Garantida</h4>
                <p className="text-sm text-gray-400">Todas as contas são verificadas e possuem garantia de funcionamento.</p>
              </div>
            </div>
          </div>
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-emerald-500/5"></div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
