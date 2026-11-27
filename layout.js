// La postal: una sola fuente para imprimir (postal.html) y para la demo sin cámara (index.html).
// Medidas en mm. 1 unidad de la casa = 0,45 mm; el QR (sin margen) mide 100 unidades = 45 mm.
window.CARD = {W:150, H:105, U:.45, CX:50, CY:52.5, HW:90, HH:70, INK:'#121212', PAPER:'#ededed', RED:'#9a1e20', BLUE:'#5769a4'};
window.cardSVG = function(o){
  o = o || {};
  const C = CARD, U = C.U, ink = C.INK;
  const X0 = C.CX - C.HW*U, X1 = C.CX + C.HW*U, Y0 = C.CY - C.HH*U, Y1 = C.CY + C.HH*U;
  const rect = (off,w,col)=>'<rect x="'+(X0-off*U)+'" y="'+(Y0-off*U)+'" width="'+(X1-X0+2*off*U)+'" height="'+(Y1-Y0+2*off*U)+'" fill="none" stroke="'+(col||ink)+'" stroke-width="'+w+'"/>';
  const line = (x1,y1,x2,y2,w)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+ink+'" stroke-width="'+(w||.15)+'"/>';
  const label = (x,y,title,lines)=>{let s=TT.word(title,x,y,1.5,{fill:ink})+line(x,y+1.1,x+30,y+1.1,.12);
    lines.forEach((l,i)=>{s+=TT.word(l,x,y+4.2+i*3.2,1.35,{fill:'#3a3a3a'});});return s;};
  // letras chiquitas que ya empezaron a aparecer sobre el papel (posiciones fijas)
  let seed=11;const r=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const KS=[...'ACDEHKLMNRSTUVYZ',...'acdefgmnorstuy'];let specks='';
  for(let i=0;i<16;i++){let x,y,tries=0;do{x=3+r()*92;y=3+r()*99;tries++;}while(tries<50&&((x>X0-7&&x<X1+7&&y>Y0-9&&y<Y1+7)||(y>90&&y<104)||y<15));
    specks+=TT.word(KS[Math.floor(r()*KS.length)],x,y,.7+r()*1.1,{fill:ink});}
  const rx=99, rw=46;
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 150 105" width="150mm" height="105mm">'+
    '<rect width="150" height="105" fill="'+C.PAPER+'"/>'+
    // ventana: el marco impreso coincide con la abertura de la casa
    rect(0,.12)+rect(6,.45)+rect(11,.15)+
    TT.word('escaneame',C.CX,Y0-11*U-2.2,2.3,{align:'center',fill:ink})+
    // columna editorial
    line(rx,8,rx+rw,8,.2)+
    TT.word('CASA',rx,20,8.5,{fill:ink})+TT.word('TOMADA',rx,32,8.5,{fill:ink})+
    line(rx,36,rx+rw,36,.2)+
    (o.facade?'<image href="'+o.facade+'" xlink:href="'+o.facade+'" x="'+rx+'" y="39" width="'+rw+'" height="36.8" preserveAspectRatio="xMidYMid slice"/>':'<rect x="'+rx+'" y="39" width="'+rw+'" height="36.8" fill="#cfcfcf"/>')+
    '<rect x="'+(rx+rw-9)+'" y="39" width="9" height="9" fill="'+C.BLUE+'"/>'+
    label(rx,82,'lugar',['villa ocampo','san isidro'])+
    label(rx,95,'tipografia',['trauma.type'])+
    label(C.CX-C.HW*U,95,'texto',['casa tomada','julio cortazar, 1946'])+
    label(C.CX+4,95,'ruido',['impreciso y sordo'])+
    '<g opacity=".5">'+specks+'</g>'+
    (o.qr||'')+
    (o.url?'<text x="146" y="103" text-anchor="end" font-family="Arial,sans-serif" font-size="1.6" fill="#777">'+String(o.url).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')+'</text>':'')+
    '</svg>';
};
