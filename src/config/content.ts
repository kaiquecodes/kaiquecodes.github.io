import { Code2, Layers, PanelsTopLeft, Wrench, type LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  /** Como o cliente descreveria o que precisa. */
  need: string;
  title: string;
  description: string;
  includes: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "sob-encomenda",
    need: "Um sistema sob medida",
    title: "Desenvolvimento sob encomenda",
    description:
      "Criamos o sistema a partir do jeito que a sua empresa trabalha, em vez de adaptar a empresa a um programa pronto.",
    includes: ["Plataformas personalizadas", "Aplicações web", "Aplicativos para celular"],
    icon: Code2,
  },
  {
    id: "produtos-prontos",
    need: "Um produto pronto",
    title: "Produtos próprios (SaaS)",
    description:
      "Sistemas nossos, feitos para setores específicos. Você assina e usa, sem esperar um desenvolvimento do zero.",
    includes: ["Prontos para uso", "Feitos para cada setor", "Acompanham o seu crescimento"],
    icon: Layers,
  },
  {
    id: "consultoria",
    need: "Melhorar meus sistemas",
    title: "Consultoria em TI e arquitetura",
    description:
      "Analisamos o que você já usa e ajudamos a corrigir, modernizar ou deixar mais rápido.",
    includes: [
      "Revisão de infraestrutura",
      "Liderança técnica",
      "Modernização de sistemas antigos",
      "Melhoria de desempenho",
    ],
    icon: Wrench,
  },
  {
    id: "web-design",
    need: "Um site fácil de usar",
    title: "Web design e experiência",
    description:
      "Desenhamos sites e telas em que as pessoas encontram o que procuram e conseguem concluir o que vieram fazer.",
    includes: ["Desenho de telas (UI/UX)", "Páginas rápidas", "Foco em conversão"],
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
    title: "Concepção",
    description: "Entendemos o problema e definimos com você o que será feito.",
  },
  {
    title: "Desenho das telas",
    description: "Você vê como o sistema vai funcionar antes de ele ser programado.",
  },
  {
    title: "Desenvolvimento",
    description: "Entregamos em partes, para você acompanhar e ajustar no caminho.",
  },
  {
    title: "Implantação",
    description: "Colocamos o sistema no ar, na nuvem, pronto para a sua equipe usar.",
  },
];

export const principles = [
  {
    title: "Entregas contínuas",
    description: "Trabalhamos com métodos ágeis e mostramos o andamento com transparência.",
  },
  {
    title: "Foco no negócio",
    description: "Cada decisão técnica parte do problema que a sua empresa quer resolver.",
  },
  {
    title: "Preparado para crescer",
    description: "A arquitetura do sistema acompanha o aumento da demanda.",
  },
];
