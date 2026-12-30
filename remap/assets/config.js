// Preencha para ligar cada parte do site. Vazio = a parte fica desligada.
window.REMAP = {
  repo: 'MarcosToledo/remap', // links do código
  montar: { og: 'RemapOGV5', machine: 'RemapMachineV8' }, // ex.: og: 'RemapOGV4' -> liga o botão Montar. Antes, rode src/diferencas.py com o .remap da versão
  soEmulador: ['RemapOGV5'], // versões que ainda não rodaram numa pedaleira: mostra o aviso perto do download. Testou? Tire daqui
  oficial: 'https://res.hotoneaudio.com/prod/support/Ampero%20Mini_firmware_V2.2.1773025831434.zip', // V2.2 no servidor da Hotone. Vazio = página de suporte
  tally: '',       // ex.: 'wAbCdE'  -> liga o cadastro (código do formulário em tally.so/r/CÓDIGO)
  goatcounter: '', // ex.: 'remap'   -> liga a contagem de visitas e de firmwares montados (remap.goatcounter.com)
};
