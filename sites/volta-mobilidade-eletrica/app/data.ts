export type Product={id:string;brand:string;name:string;category:string;price:number;pix:number;installments:number;installment:number;interest:string;power:number|null;range:number|null;speed:number|null;battery:string;charge:string;load:string;warranty:string;status:string;description:string;colors:string[];versions:string[];images:string[];featured:boolean;demo:boolean};
export type Settings={name:string;tagline:string;about:string;mission:string;values:string;whatsapp:string;instagram:string;address:string;hours:string;maps:string;logo:string;storeImage:string;team:string;benefits:string};
const imageFiles:Record<string,string>={
 'photo-1485965120184-e220f721d03e':'fold-mini',
 'photo-1532298229144-0ec0c57515c7':'trail-pro',
 'photo-1576435728678-68d0fbf94e91':'fat-explorer',
 'photo-1544191696-15693072c251':'cruise-day',
 'photo-1713839603475-5de611632531':'cruise-day',
 'photo-1507035895480-2b3156c31fc8':'city-plus'
};
export function resolveImage(src:string|undefined){
 if(!src)return '/images/urban-electric.jpg';
 const match=Object.keys(imageFiles).find(id=>src.includes('images.unsplash.com/'+id));
 return match?'/images/'+imageFiles[match]+'.jpg':src;
}
const photo=(id:string)=>'/images/'+imageFiles[id]+'.jpg';
export const hero='/images/urban-electric.jpg';
export const initialSettings:Settings={name:'VOLTA',tagline:'Mobilidade em uma nova direção.',about:'Acreditamos em cidades mais leves e em trajetos que valem a pena. A VOLTA é uma marca conceitual criada para apresentar uma nova experiência de mobilidade elétrica.',mission:'Aproximar pessoas de uma mobilidade mais prática, consciente e livre.',values:'Liberdade, transparência e cuidado em cada escolha.',whatsapp:'',instagram:'',address:'Endereço não informado',hours:'Horários não informados',maps:'',logo:'',storeImage:photo('photo-1485965120184-e220f721d03e'),team:'Equipe e fotos oficiais serão apresentadas quando fornecidas pela loja.',benefits:'Escolha com clareza|Compare modelos e encontre o que combina com a sua rotina.\nConversa de verdade|Negocie diretamente com a loja pelo WhatsApp.\nTecnologia no seu ritmo|Explore diferentes estilos de mobilidade elétrica.\nTudo em um só lugar|Preços, especificações e detalhes para uma decisão informada.'};
export const initialProducts:Product[]=[
{id:'urbana-one',brand:'VOLTA',name:'Urban One',category:'Urbana',price:6490,pix:6165.5,installments:12,installment:540.84,power:350,range:50,images:['/images/urban-electric.jpg',photo('photo-1485965120184-e220f721d03e')],colors:['Verde floresta','Preto'],featured:true},
{id:'fold-mini',brand:'VOLTA',name:'Fold Mini',category:'Dobrável',price:5290,pix:5025.5,installments:10,installment:529,power:250,range:35,images:[photo('photo-1485965120184-e220f721d03e')],colors:['Areia','Preto'],featured:true},
{id:'trail-pro',brand:'VOLTA',name:'Trail Pro',category:'Mountain bike',price:9990,pix:9490.5,installments:12,installment:832.5,power:500,range:70,images:[photo('photo-1532298229144-0ec0c57515c7')],colors:['Grafite','Verde'],featured:true},
{id:'fat-explorer',brand:'VOLTA',name:'Fat Explorer',category:'Fat bike',price:8490,pix:8065.5,installments:12,installment:707.5,power:750,range:55,images:[photo('photo-1576435728678-68d0fbf94e91')],colors:['Preto'],featured:false},
{id:'cruise-day',brand:'VOLTA',name:'Cruise Day',category:'Passeio',price:5990,pix:5690.5,installments:10,installment:599,power:250,range:40,images:[photo('photo-1544191696-15693072c251')],colors:['Branco','Azul'],featured:false},
{id:'city-plus',brand:'VÉLO',name:'City Plus',category:'Urbana',price:7290,pix:6925.5,installments:12,installment:607.5,power:350,range:60,images:[photo('photo-1507035895480-2b3156c31fc8')],colors:['Cinza'],featured:false}
].map((p,i)=>({...p,interest:'Sem juros (demonstrativo)',speed:25,battery:i===2?'48 V / 14 Ah':'36 V / 10 Ah',charge:'4 a 6 horas',load:'120 kg',warranty:'12 meses (demonstrativo)',status:i===4?'Sob consulta':'Disponível',description:'Uma bicicleta para descobrir novas possibilidades no seu dia a dia. Este produto, seus preços e suas especificações são fictícios e servem apenas para demonstrar o catálogo. As fotos são ilustrativas e podem não representar bicicletas elétricas.',versions:['Padrão'],demo:true}));
export const money=(v:number)=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
