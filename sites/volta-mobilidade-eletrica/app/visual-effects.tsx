'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';

type Point = [number, number];
const stages = [
  { title: 'Cada peça tem um propósito.', description: 'Do quadro às rodas, descubra os elementos que dão forma ao seu próximo caminho.', name: 'Desmontada' },
  { title: 'As conexões mudam tudo.', description: 'As peças se aproximam. Estrutura, direção e transmissão começam a trabalhar juntas.', name: 'Pré-montada' },
  { title: 'Agora, é com você.', description: 'Uma bicicleta completa. Novas possibilidades para viver a cidade no seu ritmo.', name: 'Montada' },
];

function Wheel({ cx, cy, electric = false }: { cx: number; cy: number; electric?: boolean }) {
  return <>
    <circle cx={cx} cy={cy} r="82" className="tire" />
    <circle cx={cx} cy={cy} r="74" className="rim" />
    {Array.from({ length: 20 }, (_, index) => {
      const angle = index * Math.PI / 10;
      return <line key={index} x1={cx} y1={cy} x2={cx + Math.cos(angle) * 73} y2={cy + Math.sin(angle) * 73} className="spoke" />;
    })}
    <circle cx={cx} cy={cy} r={electric ? 19 : 8} className={electric ? 'motor-hub' : 'hub'} />
    {electric && <path d={`M${cx+3} ${cy-12} l-10 15 h8 l-4 10 13-16 h-8z`} className="energy-mark" />}
  </>;
}

function BikeDrawing({ progress, electric }: { progress: number; electric: boolean }) {
  // Components share the same assembled coordinates. Their offsets converge with scroll.
  const spread = 1 - progress;
  const part = (offset: Point, children: React.ReactNode, name: string) => (
    <g key={name} transform={`translate(${offset[0] * spread} ${offset[1] * spread})`} className="bike-part">{children}</g>
  );
  return <svg viewBox="0 0 960 530" role="img" aria-label={`Ilustração técnica de bicicleta ${electric ? 'elétrica' : 'convencional'} ${progress < .25 ? 'desmontada' : progress < .8 ? 'pré-montada' : 'montada'}`}>
    <defs>
      <pattern id="technical-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".07" strokeWidth=".8" /></pattern>
    </defs>
    <rect width="960" height="530" fill="url(#technical-grid)" />
    <g className="construction-lines" opacity={spread * .6}>
      <path d="M150 335H850M285 120V440M695 120V440M480 80V460" />
      <circle cx="285" cy="335" r="100" /><circle cx="695" cy="335" r="100" />
    </g>
    {part([-160, 45], <Wheel cx={285} cy={335} electric={electric} />, 'rear-wheel')}
    {part([165, 45], <Wheel cx={695} cy={335} />, 'front-wheel')}
    {part([0, -48], <>
      <path d="M285 335L405 205L464 335Z M405 205L617 202L464 335 M617 202L639 244L464 335" className="frame" />
      <path d="M404 204L392 171" className="seat-post" />
      <circle cx="464" cy="335" r="15" className="hub" />
      <path d="M283 335L455 313Q483 314 483 335Q483 356 455 357L283 343Z" className="chain" />
    </>, 'frame')}
    {part([96, -62], <>
      <path d="M617 202L695 335M630 220L704 330" className="fork" />
      <path d="M616 202L601 155L634 141L651 147" className="handlebar" />
      <path d="M639 143L662 151" className="grip" />
      <path d="M620 173Q652 191 655 255" className="cable" />
    </>, 'steering')}
    {part([-30, -103], <path d="M365 168Q379 159 397 163L425 166Q432 173 414 177H373Q361 175 365 168Z" className="saddle" />, 'saddle')}
    {part([5, 97], <>
      <circle cx="464" cy="335" r="27" className="chainring" />
      <path d="M464 335L488 354M464 335L441 316" className="crank" />
      <path d="M479 354H503M428 316H450" className="pedal" />
    </>, 'transmission')}
    {electric && part([-70, -115], <g transform="rotate(-40 531 278)">
      <rect x="482" y="264" width="105" height="27" rx="8" className="battery" />
      <path d="M533 270L526 280H533L530 287L542 277H535L540 270Z" className="energy-mark" />
    </g>, 'battery')}
    {electric && part([140, -97], <>
      <rect x="607" y="137" width="24" height="17" rx="4" className="display" />
      <path d="M614 143H623M614 148H619" className="display-lines" />
    </>, 'display')}
    <path d="M168 437H813" className="ground-line" opacity={progress * .5} />
  </svg>;
}

export function AssemblyStory() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [electric, setElectric] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!section.current) return;
      const rect = section.current.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const raw = Math.min(1, Math.max(0, -rect.top / Math.max(1, distance)));
      // Holds at each end make the exploded and assembled states easy to inspect.
      setProgress(Math.min(1, Math.max(0, (raw - .08) / .82)));
    };
    const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    return () => {
      preference.removeEventListener('change', updatePreference);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  const stage = progress < .3 ? 0 : progress < .8 ? 1 : 2;
  return <section ref={section} id="por-dentro" className={'assembly-story' + (reducedMotion ? ' reduced-story' : '')}>
    <div className="assembly-pin">
      <div className="assembly-top">
        <div><span className="eyebrow">POR DENTRO DO MOVIMENTO</span><h2>Liberdade. <br /><em>Peça por peça.</em></h2></div>
        <div className="bike-switch" role="group" aria-label="Tipo de bicicleta na ilustração">
          <span className={electric ? 'current' : ''}>Bike elétrica</span>
          <button type="button" role="switch" aria-checked={!electric} aria-label="Exibir bike convencional" onClick={() => setElectric(value => !value)}><span /></button>
          <span className={!electric ? 'current' : ''}>Bike convencional</span>
        </div>
      </div>
      <div className="assembly-visual" data-stage={stage} data-bike={electric ? 'electric' : 'conventional'}>
        <BikeDrawing progress={reducedMotion ? 1 : progress} electric={electric} />
      </div>
      <div className="assembly-bottom">
        <div className="story-copy"><h3>{stages[reducedMotion ? 2 : stage].title}</h3><p>{stages[reducedMotion ? 2 : stage].description}</p></div>
        <ol className="assembly-stages" aria-label="Etapas da montagem">{stages.map((item, index) => <li key={item.name} aria-current={stage === index ? 'step' : undefined} className={stage >= index ? 'reached' : ''}><span />{item.name}</li>)}</ol>
      </div>
      <p className="assembly-note">Ilustração conceitual. Componentes e posições podem variar conforme o modelo.</p>
    </div>
  </section>;
}

const faqItems = [
  ['Como encontro uma bicicleta para a minha rotina?', 'Use os filtros do catálogo para explorar categorias, preços, potência e autonomia. Abra os detalhes dos modelos que combinam com seus trajetos e converse com a loja para confirmar a escolha.'],
  ['Como funciona a comparação de modelos?', 'Toque em Comparar no catálogo ou nos detalhes da bicicleta. Com duas ou três selecionadas, use Comparar agora para ver preços e especificações lado a lado.'],
  ['Como faço para comprar?', 'No modelo de seu interesse, escolha a versão e a cor disponíveis e toque em Tenho interesse — WhatsApp. A conversa será iniciada com as informações daquela bicicleta.'],
  ['A autonomia é igual em qualquer trajeto?', 'A autonomia pode variar com relevo, peso transportado, modo de assistência e condições de uso. Confira as informações de cada modelo e peça à loja uma orientação para o seu trajeto.'],
  ['Onde confirmo pagamento, entrega e garantia?', 'Os detalhes cadastrados aparecem na ficha do produto. Confirme as condições atualizadas de pagamento, entrega, disponibilidade e garantia diretamente com a loja.'],
];

export function FaqSection() {
  const [opened, setOpened] = useState<number | null>(null);
  return <section id="perguntas" className="faq-section section">
    <div className="faq-heading"><span className="eyebrow green">ANTES DA PRÓXIMA PEDALADA</span><h2>Boas perguntas.<br /><em>Respostas claras.</em></h2></div>
    <div className="faq-list">{faqItems.map(([question, answer], index) => {
      const expanded = opened === index;
      return <div key={question} className={'faq-item' + (expanded ? ' expanded' : '')}>
        <h3><button id={`faq-question-${index}`} aria-expanded={expanded} aria-controls={`faq-answer-${index}`} onClick={() => setOpened(expanded ? null : index)}>{question}<span aria-hidden="true">{expanded ? <Minus size={19} /> : <Plus size={19} />}</span></button></h3>
        <div id={`faq-answer-${index}`} className="faq-answer" role="region" aria-labelledby={`faq-question-${index}`} inert={!expanded} aria-hidden={!expanded}><div><p>{answer}</p></div></div>
      </div>;
    })}</div>
  </section>;
}

export function ProductSkeletons({ count = 3 }: { count?: number }) {
  return <div className="product-grid skeleton-grid" role="status" aria-label="Carregando bicicletas" aria-busy="true">
    {Array.from({ length: count }, (_, index) => <div className="product skeleton-card" key={index} aria-hidden="true"><div className="skeleton skeleton-photo" /><div className="skeleton-details"><div className="skeleton skeleton-label" /><div className="skeleton skeleton-title" /><div className="skeleton skeleton-copy" /><div className="skeleton skeleton-price" /></div></div>)}
    <span className="sr-only">Carregando bicicletas…</span>
  </div>;
}

export function usePageEffects(menuOpen: boolean) {
  const [navbarHidden, setNavbarHidden] = useState(false);
  useEffect(() => {
    let previousY = window.scrollY;
    let accumulated = 0;
    let lastDirection = 0;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      const delta = y - previousY;
      const direction = Math.sign(delta);
      if (direction !== lastDirection) accumulated = 0;
      accumulated += delta;
      if (y < 60 || menuOpen) setNavbarHidden(false);
      else if (Math.abs(accumulated) > 12) setNavbarHidden(direction > 0);
      previousY = y;
      lastDirection = direction;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.mask-reveal').forEach(element => element.classList.add('mask-visible'));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll('main h1, main h2, .footer-invitation h2').forEach(element => {
      element.classList.add('mask-reveal');
      if (element.parentElement) observer.observe(element.parentElement);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const nearEdge = event.clientX > document.documentElement.clientWidth - 22;
      document.documentElement.classList.toggle('scrollbar-peek', nearEdge);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.classList.remove('scrollbar-peek');
    };
  }, []);
  return navbarHidden && !menuOpen;
}
