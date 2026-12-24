import { Code2, Layers, PanelsTopLeft, Wrench, type LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  /** Como o cliente descreveria o que precisa. */
  need: string;
  title: string;
  /** O ganho para o cliente, em uma frase. */
  benefit: string;
  description: string;
  /** Para quem o serviço faz sentido. */
  audience: string;
  includes: string[];
  callToAction: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "sob-encomenda",
    need: "Um sistema sob medida",
    title: "Desenvolvimento sob encomenda",
    benefit: "Um sistema que se adapta à sua empresa, e não o contrário.",
    description:
      "Programas genéricos obrigam a equipe a criar atalhos, planilhas paralelas e retrabalho. Nós partimos da sua rotina real e construímos o que ela precisa, com espaço para crescer junto com o negócio.",
    audience: "Para quem depende de planilhas ou de programas que não conversam entre si.",
    includes: [
      "Plataformas web que reúnem a operação em um só lugar",
      "Aplicativos de celular para a sua equipe ou seus clientes",
      "Telas desenhadas para quem vai usar todos os dias",
      "Implantação na nuvem",
    ],
    callToAction: "Quero um sistema sob medida",
    icon: Code2,
  },
  {
    id: "produtos-prontos",
    need: "Um sistema já pronto",
    title: "Produtos próprios (SaaS)",
    benefit: "Comece mais rápido, sem esperar um projeto do zero.",
    description:
      "Desenvolvemos sistemas próprios para setores específicos, oferecidos por assinatura. Conte qual é o seu ramo: se um deles atender, você começa por ele. Se não, mostramos o caminho sob medida.",
    audience: "Para quem tem uma necessidade comum no setor e quer resolver logo.",
    includes: [
      "Funções pensadas para a rotina do setor",
      "Assinatura no lugar de um projeto completo",
      "Estrutura que acompanha o seu crescimento",
    ],
    callToAction: "Perguntar sobre o meu setor",
    icon: Layers,
  },
  {
    id: "consultoria",
    need: "Melhorar o que já uso",
    title: "Consultoria em TI e arquitetura",
    benefit: "Descubra o que trava os seus sistemas e o que corrigir primeiro.",
    description:
      "Sistema lento, instável ou que ninguém mais quer mexer custa caro todos os dias. Analisamos a sua tecnologia, explicamos os problemas em linguagem clara e ajudamos a resolver na ordem que mais importa para o negócio.",
    audience: "Para quem não sabe se é hora de corrigir, modernizar ou trocar.",
    includes: [
      "Revisão da infraestrutura, com riscos e gargalos",
      "Modernização de sistemas antigos",
      "Melhoria de desempenho",
      "Liderança técnica para orientar a sua equipe",
    ],
    callToAction: "Quero melhorar meus sistemas",
    icon: Wrench,
  },
  {
    id: "web-design",
    need: "Um site que vende",
    title: "Web design e experiência",
    benefit: "Um site que explica, convence e facilita o contato.",
    description:
      "Quem chega ao seu site precisa entender rápido o que você oferece e o que fazer em seguida. Organizamos o conteúdo, desenhamos as telas e cuidamos da velocidade para que mais visitas virem conversas com clientes.",
    audience: "Para quem tem um site parado ou recebe visitas que não viram contato.",
    includes: [
      "Desenho das telas (UI/UX)",
      "Páginas rápidas no computador e no celular",
      "Conteúdo organizado para levar ao contato",
    ],
    callToAction: "Quero um site que vende",
    icon: PanelsTopLeft,
  },
];

export interface Product {
  name: string;
  audience: string;
  description: string;
  platform: string;
}

export const products: Product[] = [
  {
    name: "Medisens",
    audience: "Para clínicas",
    description: "Gestão completa da clínica em um só sistema.",
    platform: "Web, na nuvem",
  },
  {
    name: "Trimvi",
    audience: "Para salões de beleza",
    description: "Agendamento online para os clientes marcarem o próprio horário.",
    platform: "Aplicativo multiplataforma",
  },
  {
    name: "santa_tef",
    audience: "Para lojas com ponto de venda",
    description: "Integra as transações de pagamento ao sistema de caixa (PDV).",
    platform: "Aplicativo em Flutter",
  },
  {
    name: "12patinhas",
    audience: "Para adoção de animais",
    description: "Plataforma de adoção que usa inteligência artificial para comparar fotos.",
    platform: "Aprendizado de máquina",
  },
];

export const steps = [
  {
    title: "Conversa e diagnóstico",
    description: "Ouvimos como a empresa funciona hoje e definimos com você o que resolver primeiro.",
  },
  {
    title: "Desenho das telas",
    description: "Você vê como o sistema vai funcionar e pede ajustes antes de a programação começar.",
  },
  {
    title: "Entregas em partes",
    description: "Desenvolvemos aos poucos, para você testar cedo e mudar o rumo sem desperdício.",
  },
  {
    title: "Sistema no ar",
    description: "Colocamos tudo na nuvem, pronto para a sua equipe começar a usar.",
  },
];

export const principles = [
  {
    title: "Transparência do começo ao fim",
    description: "Você sabe o que está sendo feito, o que vem depois e por quê.",
  },
  {
    title: "O negócio vem antes da tecnologia",
    description:
      "Recomendamos o que resolve o problema da sua empresa, mesmo quando a resposta é a mais simples.",
  },
  {
    title: "Preparado para crescer",
    description:
      "Planejamos o sistema para receber mais usuários e novas funções conforme a empresa avança.",
  },
];
