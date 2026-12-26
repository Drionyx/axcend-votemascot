const glyphs=[
'M0 131Q0 0 134 0H226Q360 0 360 131V469Q360 600 226 600H134Q0 600 0 469Z M129 151V449Q129 485 166 485H194Q231 485 231 449V151Q231 115 194 115H166Q129 115 129 151Z',
'M9 103L153 0H267V478H355V600H12V478H125V168L9 240Z',
'M4 179V117Q4 0 126 0H236Q355 0 355 117V195Q355 255 303 312L133 477H358V600H0V467Q0 430 40 391L208 217Q224 200 224 173V145Q224 115 193 115H165Q136 115 136 146V179Z',
'M3 0H352V112L216 246H243Q355 246 355 360V474Q355 600 228 600H125Q1 600 1 475V418H130V452Q130 484 161 484H194Q225 484 225 453V380Q225 349 193 349H85V243L218 116H3Z',
'M131 0H266L112 365H185L215 212H316V365H366V480H316V600H184V480H0V353Z',
'M14 0H348V117H135L130 232Q155 192 218 192H245Q357 192 357 316V477Q357 600 232 600H125Q1 600 1 476V413H130V452Q130 484 161 484H194Q226 484 226 452V334Q226 303 195 303H166Q137 303 133 336H4Z',
'M1 144Q1 0 132 0H232Q355 0 355 122V162H228V147Q228 114 198 114H164Q132 114 132 149V248Q158 214 209 214H244Q359 214 359 333V475Q359 600 232 600H129Q1 600 1 475Z M132 356V452Q132 485 166 485H194Q228 485 228 452V356Q228 323 194 323H166Q132 323 132 356Z',
'M0 0H360V117L176 600H32L225 123H0Z',
'M12 120Q12 0 135 0H225Q348 0 348 120V185Q348 262 285 282Q360 302 360 385V478Q360 600 235 600H125Q0 600 0 478V385Q0 302 75 282Q12 262 12 185Z M136 143V196Q136 231 168 231H192Q224 231 224 196V143Q224 110 192 110H168Q136 110 136 143Z M130 370V453Q130 487 164 487H196Q230 487 230 453V370Q230 336 196 336H164Q130 336 130 370Z',
'M359 456Q359 600 228 600H128Q5 600 5 478V438H132V453Q132 486 162 486H196Q228 486 228 451V352Q202 386 151 386H116Q1 386 1 267V125Q1 0 128 0H231Q359 0 359 125Z M228 244V148Q228 115 194 115H166Q132 115 132 148V244Q132 277 166 277H194Q228 277 228 244Z'
];
export function cupNumber(i){
 if(i>10)return '<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg"><text font-family="sans-serif" font-size="125" font-weight="900" stroke="#44124d" stroke-width="14" paint-order="stroke" fill="#ffdc68" text-anchor="end" x="308" y="300">'+Number(i)+'</text></svg>';
 const shape=i===10?'<path d="M0 88 117 0H217V600H77V179L0 230Z"/><path transform="translate(268 0)" d="'+glyphs[0]+'"/>':'<path d="'+glyphs[i]+'"/>';
 const layer=(w,c,x=0,y=0,fill=c)=>'<use href="#letters" transform="translate('+x+' '+y+')" stroke-width="'+w+'" stroke="'+c+'" fill="'+fill+'"/>';
 const bevel=(id,stops,dir='y')=>'<linearGradient id="'+id+'" x2="'+(dir==='x'?1:0)+'" y2="'+(dir==='x'?0:1)+'">'+stops.map(([pos,cl])=>'<stop offset="'+pos+'%" stop-color="#'+cl+'"/>').join('')+'</linearGradient>';
 return `<svg viewBox="0 0 1254 1254" xmlns="http://www.w3.org/2000/svg">
 <defs>
 ${bevel('front',[[0,'fffffe'],[25,'fffce0'],[47,'ffe589'],[48,'ffcf49'],[72,'ffac11'],[90,'ffe257'],[100,'fff6ae']])}
 ${bevel('gold',[[0,'ffed7c'],[14,'fffac6'],[28,'ffb833'],[46,'ffa114'],[62,'ffffc7'],[83,'ffd749'],[100,'fff19b']],'x')}
 ${bevel('extrude',[[0,'4c1188'],[32,'8a32eb'],[51,'371257'],[83,'9114cc'],[100,'320e69']])}
 ${bevel('amber',[[0,'b04300'],[21,'ffac00'],[57,'a74401'],[70,'e57700'],[100,'964003']])}
 <g id="letters">${shape}</g>
 <path id="star" d="M0 -74Q8 -9 60 0Q9 7 0 76Q-6 7 -60 0Q-7 -8 0 -74Z" stroke-linejoin="round"/>
 </defs>
 <g transform="${i===10?'translate(702 575) skewX(-6) scale(.806 .975)':'translate(839 532) skewX(-7) scale(1 1.045)'}" fill-rule="evenodd" stroke-linejoin="round" stroke-linecap="round">
 ${layer(87,'#21062a',-7,31)}${layer(87,'#260724')}${layer(71,'url(#extrude)',-6,26)}${layer(67,'#411165',-2,11)}
 ${layer(55,'#4d1055')}${layer(39,'url(#gold)')}${layer(27,'url(#amber)',0,5)}${layer(9,'#fffee0',0,-1,'url(#front)')}
 </g>
 <g fill="#fff" stroke="#ffd944"><use href="#star" transform="translate(${i===1?1084:i===10?1050:1098} ${i===10?561:520}) rotate(9)" stroke-width="5"/></g>
 </svg>`
}
