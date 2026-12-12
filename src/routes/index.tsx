import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, CreditCard, Instagram, Menu, MessageCircle, Nfc, QrCode, Smartphone, MapPin, Star, Truck, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GOOGLE_REVIEW_URL, instagramUrl, whatsappCardUrl, whatsappUrl } from "@/lib/contact";
import { mediaUrl } from "@/lib/media";
import { GENERAL_INTEREST, type InterestProduct, type InterestSource } from "@/lib/interest";
import { savePlaqueInterest } from "@/lib/interest.functions";
import { plaquePrice, purchaseConditions, smartCardPrice } from "@/lib/purchase";
import hero from "@/assets/hero.jpg.asset.json";
import googleAzul from "@/assets/google-azul-atual.jpeg.asset.json";
import googlePreta from "@/assets/google-preta-atual.jpeg.asset.json";
import instagram from "@/assets/instagram-atual.jpeg.asset.json";
import cardapio from "@/assets/cardapio-atual.jpeg.asset.json";
import pix from "@/assets/pix-atual.jpeg.asset.json";
import wifi from "@/assets/wifi-atual.jpeg.asset.json";
import whatsapp from "@/assets/whatsapp-atual.jpeg.asset.json";
import videoApresentacao from "@/assets/video-apresentacao.mp4.asset.json";
import videoPoster from "@/assets/video-apresentacao-poster.jpg.asset.json";
import videoConexao from "@/assets/video-conexao.mp4.asset.json";
import videoConexaoPoster from "@/assets/video-conexao-poster.jpg.asset.json";
import videoCartoes from "@/assets/cartoes-demonstracao.mp4.asset.json";
import videoCartoesPoster from "@/assets/cartoes-demonstracao-poster.jpg.asset.json";
import cartaoGoogle from "@/assets/cartao-google.jpg.asset.json";
import cartaoInstagram from "@/assets/cartao-instagram.jpg.asset.json";
import cartaoWhatsapp from "@/assets/cartao-whatsapp.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Plaquinhas NFC e Cartões Inteligentes em Nova Friburgo | PlacaSmartNF" },
    { name: "description", content: "Plaquinhas NFC e QR Code por R$ 100 e cartões inteligentes por R$ 70 em Nova Friburgo e região. Personalização e configuração incluídas." },
    { property: "og:title", content: "Plaquinhas NFC e Cartões Inteligentes em Nova Friburgo | PlacaSmartNF" },
    { property: "og:description", content: "Tecnologia que conecta seu negócio em Nova Friburgo e região. Conheça as plaquinhas e os cartões inteligentes Google, Instagram e WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: mediaUrl(hero) },
    { name: "twitter:image", content: mediaUrl(hero) },
  ] }),
  component: Index,
});

function Brand() {
  return <span className="brand"><Nfc className="brand-icon" aria-hidden="true" />Placa<strong>Smart</strong>NF</span>;
}

function LazyVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const loadVideo = () => {
      if (video.getAttribute("src")) return;
      video.src = src;
      video.load();
      void video.play().catch(() => {
        // O navegador pode exigir uma interação; o vídeo continua disponível com o pôster.
      });
    };

    if (!("IntersectionObserver" in window)) {
      loadVideo();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadVideo();
        observer.disconnect();
      }
    }, { rootMargin: "300px 0px" });

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return <video ref={videoRef} poster={poster} autoPlay muted loop playsInline preload="none" aria-label={label} />;
}

const products = [
  { name: "Google Azul", tag: "Mais avaliações", image: mediaUrl(googleAzul), description: "Facilite as avaliações dos seus clientes e fortaleça a presença do seu negócio no Google." },
  { name: "Google Preta", tag: "Mais avaliações", image: mediaUrl(googlePreta), description: "Facilite as avaliações dos seus clientes e fortaleça a presença do seu negócio no Google." },
  { name: "Instagram", tag: "Mais conexões", image: mediaUrl(instagram), description: "Conecte seus clientes ao seu perfil e transforme cada visita em uma nova conexão." },
  { name: "Cardápio", tag: "Mais praticidade", image: mediaUrl(cardapio), description: "Seu cardápio digital ao alcance de um toque. Uma experiência prática à mesa." },
  { name: "Pix", tag: "Mais agilidade", image: mediaUrl(pix), description: "Deixe o acesso ao pagamento via Pix mais simples e prático para seus clientes." },
  { name: "Wi-Fi", tag: "Mais hospitalidade", image: mediaUrl(wifi), description: "Compartilhe a senha do seu Wi-Fi com um toque. Seus clientes conectam sozinhos, sem precisar perguntar." },
  { name: "WhatsApp", tag: "Mais atendimento", image: mediaUrl(whatsapp), description: "Abra a conversa com seu negócio direto no WhatsApp. O cliente aproxima o celular ou escaneia o QR Code e fala com você na hora." },
] as const;

const faqs = [
  { q: "Funciona em qualquer celular?", a: "Sim. O QR Code funciona em qualquer celular com câmera, e o NFC funciona na maioria dos smartphones modernos, Android e iPhone." },
  { q: "Precisa instalar algum aplicativo?", a: "Não. Ao aproximar o celular ou escanear o QR Code, o conteúdo abre direto na tela do cliente, sem baixar nada." },
  { q: "A plaquinha precisa de bateria ou recarga?", a: "Não. A tecnologia NFC não usa bateria e não precisa de manutenção. É só posicionar a plaquinha e usar." },
  { q: "O celular do cliente precisa de internet?", a: "Sim, para abrir a avaliação do Google, o perfil do Instagram, o cardápio ou o Pix." },
  { q: "E se eu mudar o cardápio ou o perfil?", a: "A plaquinha é configurada para o seu negócio. Se precisar de algum ajuste, é só falar com a gente pelo WhatsApp." },
  { q: "Quanto tempo a plaquinha dura?", a: "Ela é feita em material resistente e não tem validade: sem bateria e sem partes que desgastam com o uso." },
];

const smartCards = [
  { name: "Google", interest: "Cartão Google", tag: "Mais avaliações", image: mediaUrl(cartaoGoogle), description: "Leve a avaliação do seu negócio até o cliente. Com um toque por NFC ou a leitura do QR Code, o cartão abre a página de avaliações no Google." },
  { name: "Instagram", interest: "Cartão Instagram", tag: "Mais conexões", image: mediaUrl(cartaoInstagram), description: "Seu perfil sempre à mão. O cliente aproxima o celular do cartão ou escaneia o QR Code para acessar seu Instagram e acompanhar o seu negócio." },
  { name: "WhatsApp", interest: "Cartão WhatsApp", tag: "Mais atendimento", image: mediaUrl(cartaoWhatsapp), description: "Transforme cada encontro em uma conversa. Com NFC ou QR Code, o cartão leva o cliente direto ao WhatsApp do seu negócio para tirar dúvidas e pedir informações." },
] as const;

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const saveInterest = useServerFn(savePlaqueInterest);
  const trackInterest = (productName: InterestProduct, source: InterestSource) => {
    void saveInterest({ data: { productName, source } }).catch((error: unknown) => {
      console.error("Não foi possível salvar o interesse da plaquinha.", error);
    });
  };
  return <>
    <header className="site-header">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <a href="#inicio" aria-label="PlacaSmartNF início"><Brand /></a>
        <nav aria-label="Navegação principal" className="desktop-nav flex items-center gap-8">
          <a className="nav-link" href="#plaquinhas">Nossas plaquinhas</a>
          <a className="nav-link" href="#cartoes">Cartões inteligentes</a>
          <a className="nav-link" href="#como-funciona">Como funciona</a>
          <a className="nav-link" href="#duvidas">Dúvidas</a>
          <a className="nav-social" href={instagramUrl()} target="_blank" rel="noopener noreferrer" aria-label="Abrir o Instagram @consultorgoogle_"><Instagram /></a>
          <Button asChild variant="hero"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "header")}><MessageCircle /> FALE COM A GENTE <ArrowUpRight /></a></Button>
        </nav>
        <div className="mobile-nav"><Button variant="ghost" size="icon" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
      </div>
    </header>
    {menuOpen && <nav aria-label="Navegação móvel" className="mobile-nav border-b border-border bg-background px-5 py-5"><div className="flex flex-col gap-5"><a href="#plaquinhas" onClick={() => setMenuOpen(false)}>Nossas plaquinhas</a><a href="#cartoes" onClick={() => setMenuOpen(false)}>Cartões inteligentes</a><a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a><a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a><a href="#contato" onClick={() => setMenuOpen(false)}>Fale com a gente</a><a href={instagramUrl()} target="_blank" rel="noopener noreferrer">Instagram @consultorgoogle_</a></div></nav>}
    <main>
      <section id="inicio" className="hero">
        <div className="container-page hero-inner">
          <video className="hero-photo" src={mediaUrl(videoApresentacao)} poster={mediaUrl(videoPoster)} autoPlay muted loop playsInline preload="auto" aria-label="Apresentação contínua dos modelos de plaquinhas inteligentes" onPause={(event) => {
            // Retoma pausas automáticas ao rolar, sem forçar reprodução em abas suspensas.
            if (document.visibilityState === "visible") {
              void event.currentTarget.play().catch(() => {});
            }
          }} />
          <div className="hero-shade" />
          <div className="hero-copy reveal">
            <div className="eyebrow text-primary"><span className="eyebrow-dot" /> MODERNIZE SEU NEGÓCIO COM TECNOLOGIA!</div>
            <h1>PLAQUINHAS E CARTÕES<br /><em>INTELIGENTES</em><br />NFC E QR CODE<br />DINÂMICO</h1>
            <p className="hero-slogan">Tecnologia que conecta seu negócio.</p>
            <p className="hero-description">Plaquinhas NFC e cartões inteligentes em Nova Friburgo e região para facilitar avaliações no Google, conexões no Instagram, cardápios digitais, pagamentos via Pix e muito mais.</p>
            <div className="hero-actions"><Button asChild variant="hero"><a href="#plaquinhas">CONHEÇA NOSSOS PRODUTOS <ArrowDown /></a></Button><Button asChild variant="heroOutline"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "hero")}><MessageCircle /> FALE COM UM ESPECIALISTA</a></Button></div>
            <div className="hero-footnote"><span className="flex items-center gap-1.5"><MapPin size={13} /> Nova Friburgo e região</span><span className="flex items-center gap-1.5"><Check size={13} className="text-primary" /> Atendimento com Cássio</span></div>
            <div className="mt-7"><Brand /></div>
          </div>
        </div>
      </section>
      <div className="benefit-band"><div className="container-page grid grid-cols-2 gap-x-4 md:grid-cols-4"><div className="benefit-item"><Nfc /> Tecnologia NFC</div><div className="benefit-item"><QrCode /> QR Code integrado</div><div className="benefit-item"><Smartphone /> Conexão pelo celular</div><div className="benefit-item"><Zap /> Mais praticidade no dia a dia</div></div></div>
      <section id="plaquinhas" className="catalog">
        <div className="container-page">
          <div className="catalog-top"><div><span className="eyebrow">CONEXÕES INTELIGENTES, POSSIBILIDADES REAIS</span><h2 className="section-heading">Uma plaquinha.<br />Novas possibilidades.</h2></div><p className="paper-description">Escolha a solução que combina com o seu negócio. Mais facilidade para seus clientes, mais oportunidades para você.</p></div>
          <div className="product-grid">{products.map(product => <article key={product.name} className="product"><img className="product-photo" src={product.image} alt={`Plaquinha inteligente ${product.name} com NFC e QR Code`} loading="lazy" /><div className="product-body"><span className="product-tag">{product.tag}</span><h3>{product.name}</h3><p>{product.description}</p><div className="product-pricing"><strong>{plaquePrice}</strong><span>{purchaseConditions.includedServices.join(" e ")} incluídas</span></div><a className="product-link" href={whatsappUrl(product.name)} target="_blank" rel="noopener noreferrer" aria-label={`Quero minha plaquinha ${product.name}`} onClick={() => trackInterest(product.name, "catalog")}>QUERO ESSA PLAQUINHA <ArrowUpRight size={17} /></a></div></article>)}</div>
        </div>
      </section>
      <section id="cartoes" className="catalog smart-card-catalog" aria-labelledby="cards-heading">
        <div className="container-page">
          <div className="catalog-top"><div><span className="eyebrow">NOVOS PRODUTOS · NFC E QR CODE</span><h2 id="cards-heading" className="section-heading">Cartões inteligentes</h2></div><p className="paper-description">A mesma conexão das plaquinhas, agora em cartão. Aproxime o celular ou escaneie o QR Code para acessar o seu negócio.</p></div>
          <div className="product-grid smart-card-grid">{smartCards.map(card => <article key={card.name} className="product"><img className="product-photo smart-card-photo" src={card.image} alt={`Cartão inteligente ${card.name} com NFC e QR Code`} loading="lazy" /><div className="product-body"><span className="product-tag">{card.tag}</span><h3>{card.name}</h3><p>{card.description}</p><div className="product-pricing"><strong>{smartCardPrice}</strong></div><Button asChild variant="ghost" className="product-link smart-card-link"><a href={whatsappCardUrl(card.name)} target="_blank" rel="noopener noreferrer" aria-label={`Quero meu cartão ${card.name}`} onClick={() => trackInterest(card.interest, "catalog")}>QUERO ESSE CARTÃO <ArrowUpRight size={17} /></a></Button></div></article>)}</div>
        </div>
      </section>
      <section id="condicoes" className="purchase-section" aria-labelledby="purchase-heading">
        <div className="container-page">
          <div className="purchase-top"><div><span className="eyebrow text-primary">DO SEU JEITO, PRONTA PARA CONECTAR</span><h2 id="purchase-heading" className="section-heading">Condições de compra</h2></div><Button asChild variant="hero"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "purchase")}><MessageCircle /> PEDIR PELO WHATSAPP <ArrowUpRight /></a></Button></div>
          <dl className="purchase-grid">
            <div><dt><CreditCard aria-hidden="true" /> Pagamento</dt><dd>{purchaseConditions.paymentMethods.join(", ")}.</dd></div>
            <div><dt><Truck aria-hidden="true" /> Entrega</dt><dd>Atendemos {purchaseConditions.delivery.region}. {purchaseConditions.delivery.note}</dd></div>
            <div><dt><Check aria-hidden="true" /> Incluído no valor</dt><dd>{purchaseConditions.includedServices.join(" e ")} da plaquinha.</dd></div>
          </dl>
        </div>
      </section>
      <section id="em-acao" className="video-section">
        <div className="container-page video-inner">
          <div className="video-copy reveal">
            <span className="eyebrow text-primary"><span className="eyebrow-dot" /> VEJA EM AÇÃO</span>
            <h2 className="section-heading">A conexão acontece<br />em segundos.</h2>
            <p className="video-description">Assista como é simples: o cliente aproxima o celular ou escaneia o QR Code da plaquinha e acessa na hora a avaliação, o perfil, o cardápio ou o Pix do seu negócio.</p>
            <Button asChild variant="hero"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "video")}><MessageCircle /> QUERO MINHA PLAQUINHA <ArrowUpRight /></a></Button>
          </div>
          <div className="video-stack">
            <figure className="video-frame video-frame-square">
              <LazyVideo src={mediaUrl(videoApresentacao)} poster={mediaUrl(videoPoster)} label="Vídeo apresentando os modelos de plaquinha inteligente PlacaSmartNF" />
              <figcaption className="video-caption">Os modelos</figcaption>
            </figure>
            <figure className="video-frame">
              <LazyVideo src={mediaUrl(videoConexao)} poster={mediaUrl(videoConexaoPoster)} label="Vídeo mostrando um celular conectando à plaquinha inteligente PlacaSmartNF" />
              <figcaption className="video-caption">Na prática</figcaption>
            </figure>
            <figure className="video-frame">
              <LazyVideo src={mediaUrl(videoCartoes)} poster={mediaUrl(videoCartoesPoster)} label="Vídeo mostrando os cartões inteligentes PlacaSmartNF" />
              <figcaption className="video-caption">Cartões inteligentes</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section id="como-funciona" className="how-section"><div className="container-page"><span className="eyebrow text-primary">TECNOLOGIA SIMPLES. EXPERIÊNCIA INTELIGENTE.</span><h2 className="section-heading">Um toque faz a conexão.</h2><div className="step-grid"><div className="step"><span className="step-number">01 / ESCOLHA</span><h3>A plaquinha certa para você</h3><p>Google, Instagram, Cardápio, Pix, Wi-Fi ou WhatsApp. Escolha o modelo para a necessidade do seu negócio.</p></div><div className="step"><span className="step-number">02 / CONECTE</span><h3>Aproxime. Escaneie. Pronto.</h3><p>Seu cliente aproxima um celular compatível com NFC ou escaneia o QR Code da plaquinha.</p></div><div className="step"><span className="step-number">03 / TRANSFORME</span><h3>Uma experiência mais prática</h3><p>O acesso à avaliação, ao perfil, ao cardápio, ao Pix, à rede Wi-Fi ou à conversa no WhatsApp fica à mão, sem complicação.</p></div></div></div></section>
      <section id="duvidas" className="faq-section">
        <div className="container-page faq-inner">
          <div className="faq-intro reveal">
            <span className="eyebrow text-primary"><span className="eyebrow-dot" /> PERGUNTAS FREQUENTES</span>
            <h2 className="section-heading">Ficou alguma dúvida?</h2>
            <p className="faq-description">Reunimos as respostas para as perguntas mais comuns sobre as plaquinhas inteligentes.</p>
            <Button asChild variant="heroOutline"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "faq")}><MessageCircle /> FALAR COM O CÁSSIO</a></Button>
          </div>
          <div className="faq-list">
            {faqs.map(faq => <details key={faq.q} className="faq-item"><summary>{faq.q}<ChevronDown aria-hidden="true" /></summary><p>{faq.a}</p></details>)}
          </div>
        </div>
      </section>
      <section id="contato" className="contact-section"><div className="container-page contact-inner"><div><span className="eyebrow">PLACASMARTNF — TECNOLOGIA QUE CONECTA SEU NEGÓCIO!</span><h2>Seu negócio merece<br />essa conexão.</h2><p>Sua empresa merece uma experiência mais moderna, inteligente e profissional.<br />Modernize seu negócio com tecnologia!</p></div><div><Button asChild variant="ink"><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "contact")}><MessageCircle /> FALE COM UM ESPECIALISTA <ArrowUpRight /></a></Button><p className="mt-3 text-center">Cássio Domingos · (22) 98160-5225</p><a className="contact-instagram" href={instagramUrl()} target="_blank" rel="noopener noreferrer"><Instagram size={16} /> SEGUIR @consultorgoogle_</a><Button asChild variant="ink" className="mt-4 w-full"><a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer"><Star /> AVALIE NO GOOGLE <ArrowUpRight /></a></Button></div></div></section>
    </main>
    <footer className="site-footer"><div className="container-page"><div className="footer-main"><div><a href="#inicio" aria-label="PlacaSmartNF início"><Brand /></a><p className="mt-3 text-xs text-muted-foreground">Tecnologia que conecta seu negócio.</p></div><div className="footer-contact"><p className="font-semibold text-foreground">Vamos conectar seu negócio?</p><p>Responsável pelo atendimento: Cássio Domingos.</p><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackInterest(GENERAL_INTEREST, "footer")}>WhatsApp: (22) 98160-5225.</a><a href={instagramUrl()} target="_blank" rel="noopener noreferrer">Instagram: @consultorgoogle_.</a><p>Atendimento em Nova Friburgo e região.</p></div></div><div className="footer-bottom"><p>© PlacaSmartNF. Todos os direitos reservados.</p><p className="font-semibold text-foreground">MODERNIZE. CONECTE. DESTAQUE-SE!</p></div></div></footer>
  </>;
}
