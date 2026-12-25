export const brandConfig = {
  name: "Kaique Systems",

  // Contatos
  contact: {
    // Temporário: voltar para contato@kaiquesystems.com.br quando a caixa estiver pronta.
    email: "kaique.eng.br@gmail.com",
    // Chave do Web3Forms. As mensagens do formulário vão para o e-mail usado ao gerar
    // a chave, que pode ser diferente do e-mail acima. Para mudar o destino, troque a chave.
    // É pública por natureza: só permite enviar mensagens para esse destino.
    web3formsKey: "d4a710a5-b030-4043-9b0c-9cc86f0389ca",
    location: "Recife, Pernambuco",
    address: [
      "Rua Capitão Zuzinha, 231",
      "Boa Viagem, Recife - PE",
      "CEP 51030-420",
    ],
  },

  // Links de navegação
  navLinks: [
    { name: "Serviços", href: "#servicos" },
    // Fora do site temporariamente, junto com o bloco em app/page.tsx
    // { name: "Produtos", href: "#produtos" },
    { name: "Como trabalhamos", href: "#como-trabalhamos" },
    { name: "Sobre", href: "#sobre" },
  ],
};
