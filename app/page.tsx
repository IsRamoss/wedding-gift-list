import { GiftCard } from "@/components/gift-card"
import { Heart } from "lucide-react"

const gifts = [
  {
    id: 1,
    title: "Se por uma intervenção divina você se sentir tocado",
    price: "R$ 5.202,37",
    image: "/img47.jpg",
  },
  {
    id: 2,
    title: "Ajuda para a aposentadoria dos noivos",
    price: "R$ 3.612,84",
    image: "/img5.jpg",
  },
  {
    id: 3,
    title: "Batedeira Stand Mixer Bowl Inox",
    price: "R$ 3.010,70",
    image: "/img29.jpg",
  },
  {
    id: 4,
    title: 'Cota "amigos para sempre"',
    price: "R$ 3.010,70",
    image: "/img48.jpg",
  },
  {
    id: 5,
    title: "Seja nosso Senhor Patinhas",
    price: "R$ 2.256,72",
    image: "/img58.jpg",
  },
  {
    id: 6,
    title: "Ajuda para pagar a fatura do cartão",
    price: "R$ 1.900,96",
    image: "/img78.jpg",
  },
  {
    id: 7,
    title: "Cama box casal king",
    price: "R$ 1.898,90",
    image: "/img89.jpg",
  },
  {
    id: 8,
    title: "Contribuição para passagem da lua de mel",
    price: "R$ 1.500,69",
    image: "/img44.jpg",
  },
  {
    id: 9,
    title: "Ajuda para mobiliar a casa",
    price: "R$ 1.204,28",
    image: "/img7.jpg",
  },
  {
    id: 10,
    title: "Conjunto de 4 panelas inox",
    price: "R$ 1.204,28",
    image: "/img39.jpg",
  },
  {
    id: 11,
    title: "Guarda-roupa para a noiva (e um espacinho para o noivo)",
    price: "R$ 926,79",
    image: "/img90.jpg",
  },
  {
    id: 12,
    title: "Deus te iluminou e você quer ajudar na viagem",
    price: "R$ 900,00",
    image: "/img66.jpg",
  },
  {
    id: 13,
    title: "Ajude na reforma da casa",
    price: "R$ 875,84",
    image: "/img45.jpg",
  },
  {
    id: 14,
    title: "Adote os boletos dos primeiros meses juntos",
    price: "R$ 821,10",
    image: "/img2.jpg",
  },
  {
    id: 15,
    title: "Geladeira inox para a noiva ficar bem feliz",
    price: "R$ 800,99",
    image: "/img68.jpg",
  },
  {
    id: 16,
    title: "Máquina de lavar inox 10kg para a felicidade dos noivos",
    price: "R$ 789,56",
    image: "/img69.jpg",
  },
  {
    id: 17,
    title: "Ajuda para o casal sonhar com o carro elétrico",
    price: "R$ 744,46",
    image: "/img8.jpg",
  },
  {
    id: 18,
    title: "2 controles de videogame para não ter briga",
    price: "R$ 711,62",
    image: "/img1.jpg",
  },
  {
    id: 19,
    title: "Churrasqueira",
    price: "R$ 662,35",
    image: "/img37.jpg",
  },
  {
    id: 20,
    title: "Ajude o casal a ter uma piscina em casa",
    price: "R$ 656,88",
    image: "/img18.jpg",
  },
  {
    id: 21,
    title: "Mesa com cadeira para convidar a entrar e tomar uma xícara de café",
    price: "R$ 550,98",
    image: "/img83.jpg",
  },
  {
    id: 22,
    title: "Ajuda para mobiliar a casa (2ª opção)",
    price: "R$ 547,40",
    image: "/img9.jpg",
  },
  {
    id: 23,
    title: "Ajuda para os noivos comprarem dólar para a viagem",
    price: "R$ 541,93",
    image: "/img12.jpg",
  },
  {
    id: 24,
    title: "TV Smart para a noiva distrair o noivo e pegar o cartão dele",
    price: "R$ 534,77",
    image: "/img82.jpg",
  },
  { id: 25, title: "Ajuda para garantir restaurantes de luxo na viagem", price: "R$ 525,50", image: "/img50.jpg" },
  { id: 26, title: "Ajuda para pagar 14 meses de aluguel", price: "R$ 518,62", image: "/img53.jpg" },
  { id: 27, title: "Contribuição para hotel 5 estrelas na lua de mel", price: "R$ 506,54", image: "/img46.jpg" },
  { id: 28, title: "Uber para não se atrasar nos passeios da lua de mel", price: "R$ 478,31", image: "/img51.jpg" },
  { id: 29, title: "Belas obras de arte para decorar a casa", price: "R$ 426,97", image: "/img30.jpg" },
  { id: 30, title: "Sofá para o noivo dormir se não obedecer a noiva", price: "R$ 424,08", image: "/img74.jpg" },
  { id: 31, title: "Ajuda financeira para o futuro do casal", price: "R$ 405,08", image: "/img4.jpg" },
  { id: 32, title: "Fogão inox 4 bocas com forno para o noivo deixar a noiva feliz", price: "R$ 400,21", image: "/img70.jpg" },
  { id: 33, title: "Cafeteira expresso", price: "R$ 383,18", image: "/img35.jpg" },
  { id: 34, title: "Patrocine o chá de lingerie", price: "R$ 379,29", image: "/img57.jpg" },
  { id: 35, title: "Patrocine o chá de casa nova", price: "R$ 364,17", image: "/img72.jpg" },
  { id: 36, title: "Primeira mensalidade dos noivos na academia", price: "R$ 350,71", image: "/img77.jpg" },
  { id: 37, title: "Corte de cabelo do noivo por 6 meses", price: "R$ 343,11", image: "/img65.jpg" },
  { id: 38, title: "Ar-condicionado para o noivo não derreter", price: "R$ 320,01", image: "/img76.jpg" },
  { id: 39, title: "Alexa para a noiva não mandar só no noivo", price: "R$ 311,17", image: "/img52.jpg" },
  { id: 40, title: "Taxa para a noiva não jogar o buquê para o seu par", price: "R$ 291,33", image: "/img49.jpg" },
  { id: 41, title: "Conjunto de panelas 10 peças Tramontina", price: "R$ 280,88", image: "/img40.jpg" },
  { id: 42, title: "Airfryer para a noiva não se queimar", price: "R$ 251,60", image: "/img81.jpg" },
  { id: 43, title: "Ajuda na primeira compra do mês", price: "R$ 250,89", image: "/img75.jpg" },
  { id: 44, title: "Conjunto de baixelas Tramontina", price: "R$ 222,79", image: "/img42.jpg" },
  { id: 45, title: "Ajuda para o casal comprar dólar para a primeira viagem", price: "R$ 218,96", image: "/img10.jpg" },
  { id: 46, title: "Colcha de casal king", price: "R$ 216,77", image: "/img38.jpg" },
  { id: 47, title: "Boleira", price: "R$ 216,67", image: "/img31.jpg" },
  { id: 48, title: "Conjunto de controle remoto para não ter briga", price: "R$ 180,64", image: "/img41.jpg" },
  { id: 49, title: "Ajude a custear 6 meses de Netflix", price: "R$ 180,00", image: "/img80.jpg" },
  { id: 50, title: "Conjunto de taças", price: "R$ 179,44", image: "/img43.jpg" },
  { id: 51, title: "5 meses de streaming de filmes para o casal curtir juntinhos", price: "R$ 175,17", image: "/img3.jpg" },
  { id: 52, title: "Ferro de passar roupa vaporizado", price: "R$ 168,68", image: "/img88.jpg" },
  { id: 53, title: "Cobertor para a noiva estar sempre coberta de razão", price: "R$ 164,37", image: "/img64.jpg" },
  { id: 54, title: "Aluguel de um bebê para treinamento", price: "R$ 164,22", image: "/img21.jpg" },
  { id: 55, title: "Aspirador de pó ciclônico 2 em 1", price: "R$ 131,38", image: "/img25.jpg" },
  { id: 56, title: "Ajude o noivo a comprar novos pijamas", price: "R$ 131,38", image: "/img19.jpg" },
  { id: 57, title: "Ajude a noiva a comprar novos pijamas", price: "R$ 131,38", image: "/img15.jpg" },
  { id: 58, title: "Ajude a noiva a comprar roupas novas de academia", price: "R$ 131,38", image: "/img14.jpg" },
  { id: 59, title: "Liquidificador", price: "R$ 120,70", image: "/img84.jpg" },
  { id: 60, title: "Batedeira", price: "R$ 114,95", image: "/img28.jpg" },
  { id: 61, title: "Vaga de madrinha/padrinho", price: "R$ 109,48", image: "/img23.jpg" },
  { id: 62, title: "Aparelho de jantar", price: "R$ 109,48", image: "/img24.jpg" },
  { id: 63, title: "Brinde da noite de núpcias", price: "R$ 109,48", image: "/img32.jpg" },
  { id: 64, title: "Ajude o noivo a comprar um sapato", price: "R$ 108,97", image: "/img33.jpg" },
  { id: 65, title: "24 peças inox Tramontina", price: "R$ 105,15", image: "/img61.jpg" },
  { id: 66, title: "Prioridades na fila do buffet", price: "R$ 103,56", image: "/img71.jpg" },
  { id: 67, title: "Assinatura para continuar assistindo dorama", price: "R$ 98,53", image: "/img26.jpg" },
  { id: 68, title: "Ajude os noivos a comprarem pijamas combinando", price: "R$ 93,06", image: "/img20.jpg" },
  { id: 69, title: "Chaleira elétrica", price: "R$ 93,06", image: "/img36.jpg" },
  { id: 70, title: "Cafeteira", price: "R$ 93,06", image: "/img34.jpg" },
  { id: 71, title: "Ajude a noiva a renovar o guarda-roupa", price: "R$ 93,06", image: "/img16.jpg" },
  { id: 72, title: "Kit de xícara e pires", price: "R$ 87,65", image: "/img60.jpg" },
  { id: 73, title: "Ajude a noiva a comprar um salto", price: "R$ 87,58", image: "/img13.jpg" },
  { id: 74, title: "Misteira inox", price: "R$ 82,99", image: "/img86.jpg" },
  { id: 75, title: "Conjunto de copos", price: "R$ 79,90", image: "/img62.jpg" },
  { id: 76, title: "Cortina blackout para fofoqueiro", price: "R$ 75,89", image: "/img79.jpg" },
  { id: 77, title: "Ajude a noiva a comprar lingeries novas", price: "R$ 60,21", image: "/img11.jpg" },
  { id: 78, title: "Ajude o noivo a comprar cuecas novas", price: "R$ 60,21", image: "/img17.jpg" },
  { id: 79, title: "Apoio para o casal comer mais saudável", price: "R$ 60,21", image: "/img27.jpg" },
  { id: 80, title: "Conjunto de vasilhas", price: "R$ 55,84", image: "/img91.jpg" },
  { id: 81, title: "Ajude o noivo a comprar skin nova no joguinho", price: "R$ 54,74", image: "/img22.jpg" },
  { id: 82, title: "Aviãozinho do Silvio Santos", price: "R$ 50,00", image: "/img54.jpg" },
  { id: 83, title: "Café no aeroporto", price: "R$ 50,00", image: "/img73.jpg" },
  { id: 84, title: "Só pra não dizer que dei nada", price: "R$ 43,83", image: "/img63.jpg" },
  { id: 85, title: "Ajuda para custear o lindo doguinho do casal", price: "R$ 43,79", image: "/img6.jpg" },
  { id: 86, title: "Ajuda para a noiva na TPM (e salvar o noivo)", price: "R$ 41,20", image: "/img87.jpg" },
  { id: 87, title: "Capacete para o noivo contra o rolo de macarrão", price: "R$ 37,92", image: "/img59.jpg" },
  { id: 88, title: "Conjunto de sobremesa", price: "R$ 32,46", image: "/img85.jpg" },
  { id: 89, title: "Lenço para a noiva não borrar a maquiagem", price: "R$ 30,00", image: "/img55.jpg" },
  { id: 90, title: "Rolo de macarrão caso o noivo não se comporte", price: "R$ 27,37", image: "/img56.jpg" },
  { id: 91, title: "Auxílio para a noiva dormir", price: "R$ 20,00", image: "/img67git.jpg" },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-b from-rose-50 to-background py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
            <span className="text-rose-600 text-sm font-medium tracking-wider">LISTA DE CASAMENTO</span>
            <Heart className="w-6 h-6 text-rose-600 fill-rose-600" />
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-light text-neutral-900 mb-2 text-balance">
            Lista de Casamento
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 font-light">dos noivos Layslaner e Thiago</p>
        </div>
      </div>

      {/* Gift Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gifts.map((gift) => (
            <GiftCard key={gift.id} {...gift} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-neutral-50 border-t border-neutral-200 py-12 px-4 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-neutral-600 font-light">Obrigado por fazer parte deste momento especial! 💕</p>
        </div>
      </div>
    </main>
  )
}
