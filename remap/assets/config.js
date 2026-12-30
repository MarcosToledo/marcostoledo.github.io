// Preencha para ligar cada parte do site. Vazio = a parte fica desligada.
window.REMAP = {
  repo: 'MarcosToledo/remap', // links do código
  montar: { og: 'RemapOGV5', machine: 'RemapMachineV8' }, // ex.: og: 'RemapOGV4' -> liga o botão Montar. Antes, rode src/diferencas.py com o .remap da versão
  sha: { // impressão digital de cada .bin, igual a patches/SHA256SUMS no repositório remap. O montador só entrega o arquivo se bater
    RemapOGV5: '375f6ed7dc70e44e734ef1b8f85e5b2dbcbaff0ae314b9104cdd29659b3e7807',
    RemapMachineV8: '25c42bd45af3fce42035f7e1845beec4533c3f70e1e5a49d6f8a56ee4da26580' },
  soEmulador: [], // versões que ainda não rodaram numa pedaleira: mostra o aviso perto do download. Testou? Tire daqui
  oficial: 'https://res.hotoneaudio.com/prod/support/Ampero%20Mini_firmware_V2.2.1773025831434.zip', // V2.2 no servidor da Hotone. Vazio = página de suporte
  tally: '',       // ex.: 'wAbCdE'  -> liga o cadastro (código do formulário em tally.so/r/CÓDIGO)
  goatcounter: 'marcostoledo', // ex.: 'remap'   -> liga a contagem de visitas, downloads e falhas (remap.goatcounter.com)
};
