// Preencha para ligar cada parte do site. Vazio = a parte fica desligada.
window.REMAP = {
  repo: 'MarcosToledo/remap', // links do código
  montar: { og: 'RemapOGV6', machine: 'RemapMachineV9' }, // ex.: og: 'RemapOGV4' -> liga o botão Montar. Antes, rode src/diferencas.py com o .remap da versão
  sha: { // impressão digital de cada .bin, igual a patches/SHA256SUMS no repositório remap. O montador só entrega o arquivo se bater
    RemapOGV6: '687d7b7877fcfec5f690f8e2dde8967ab7901f7c6a143f49f5cd8c68bf76294a',
    RemapMachineV9: '4506a8301629131915e8306639eece93d477a776d835c85383cdc9dd5c5f017f' },
  soEmulador: [], // mostra "ainda não testada" perto do download das versões listadas. Vazio por decisão do Marcos (01/01/2027)
  oficial: 'https://res.hotoneaudio.com/prod/support/Ampero%20Mini_firmware_V2.2.1773025831434.zip', // V2.2 no servidor da Hotone. Vazio = página de suporte
  aviso: true, // aviso amarelo de novidade (bloco #novo do index.html). false = sem aviso
  tally: '',       // ex.: 'wAbCdE'  -> liga o cadastro (código do formulário em tally.so/r/CÓDIGO)
  goatcounter: 'marcostoledo', // ex.: 'remap'   -> liga a contagem de visitas, downloads e falhas (remap.goatcounter.com)
};
