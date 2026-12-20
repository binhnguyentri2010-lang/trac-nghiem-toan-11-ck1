/* Hình vẽ theo các nét in trên đề. Nét khuất được tách khỏi nét thấy. */
(() => {
  const figs = {
    midAC: {
      desc:'Hình chóp S.ABCD, M thuộc SA, N thuộc SC.',
      p:{S:[101,21,-11,-4],A:[60,114,-12,5],B:[86,184,-8,15],C:[175,181,6,13],D:[211,142,12,5],M:[80.5,67.5,-12,1],N:[138,101,12,0]},
      solid:['SABCDS','BS','CS'],dash:['AD','MN']
    },
    box:{
      desc:'Hình hộp ABCD.A′B′C′D′.',
      p:{A:[91,140,-11,5],B:[202,140,11,4],C:[160,181,4,16],D:[49,181,-8,16],E:[125,30,-5,-10,'A′'],F:[236,30,6,-9,'B′'],G:[194,71,13,6,'C′'],H:[83,71,-13,5,'D′']},
      solid:['DCBFEHD','HGF','GC'],dash:['DAB','AE']
    },
    tetra:{
      desc:'Tứ diện ABCD, các cặp đoạn bằng nhau được đánh dấu trên AB, AC, AD.',
      p:{A:[138,21,0,-7],B:[22,135,-11,5],C:[129,186,0,16],D:[248,135,12,5],M:[80,78,-14,0],N:[133.5,103.5,10,16],P:[193,78,12,-2]},
      solid:['ABCDA','AC','MNP'],dash:['BD','MP'],ticks:[['AB',1],['AC',2],['AD',3]]
    },
    mismatch:{
      desc:'Hình chóp S.ABCD với M, N, P và tâm O như hình in.',
      p:{S:[48,23,0,-8],A:[98,113,1,19],B:[242,118,13,5],C:[178,185,6,15],D:[34,180,-9,14],M:[73,68,10,-5],N:[41,101.5,-11,5],P:[170,115.5,3,-8],O:[138,149,-2,18]},
      solid:['SDCBS','SC'],dash:['SAB','AD','AC','DB','NMPN','PO']
    },
    diagonals:{
      desc:'Hình chóp S.ABCD, AC cắt BD tại O.',
      p:{S:[99,24,-12,0],A:[79,118,6,-7],B:[28,181,-10,7],C:[190,159,8,13],D:[242,96,11,2],O:[134.6,138.5,-2,16]},
      solid:['SBCDS','SC'],dash:['SA','BAD','AC','BD']
    },
    section:{
      desc:'Hình chóp S.ABCD có I, J, E, F lần lượt thuộc SA, SB, SC, SD.',
      p:{S:[37,21,-9,-3],A:[96,123,-9,2],B:[243,116,12,3],C:[184,176,8,13],D:[37,183,-9,14],I:[66.5,72,-10,-1],J:[140,68.5,10,-4],E:[110.5,98.5,1,16],F:[37,102,-10,5]},
      solid:['SDCBS','SC','FEJ'],dash:['SAB','AD','FIJ']
    },
    trapezoid:{
      desc:'Hình chóp có đáy là hình thang ABCD, M thuộc SA và N thuộc SD.',
      p:{S:[133,22,-5,-7],A:[42,135,-11,4],B:[81,184,-4,16],C:[172,178,8,13],D:[230,122,12,4],M:[87.5,78.5,-13,-1],N:[181.5,72,13,-2]},
      solid:['SABCDS','BS','CS'],dash:['AD','MN']
    }
  };
  function draw(name) {
    const {desc,p,solid,dash,ticks=[]}=figs[name];
    const line=seq=>'<polyline points="'+[...seq].map(v=>p[v].slice(0,2).join(',')).join(' ')+'"/>';
    const tickmarks=ticks.map(([pair,n])=>{
      const [x,y]=p[pair[0]], [u,v]=p[pair[1]], angle=Math.atan2(v-y,u-x)*180/Math.PI;
      return [0.25,0.75].map(t=>'<g transform="translate('+(x+(u-x)*t)+' '+(y+(v-y)*t)+') rotate('+angle+')">'+Array.from({length:n},(_,i)=>'<path d="M'+(i-(n-1)/2)*3+' -4v8"/>').join('')+'</g>').join('');
    }).join('');
    const labels=Object.entries(p).map(([k,[x,y,dx,dy,label]])=>'<circle cx="'+x+'" cy="'+y+'" r="1.9"/><text x="'+(x+dx)+'" y="'+(y+dy)+'">'+(label||k)+'</text>').join('');
    return '<svg role="img" aria-label="'+desc+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 206" width="270" height="206" fill="currentColor"><g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+solid.map(line).join('')+'<g stroke-dasharray="5 5" stroke-width="1.35">'+dash.map(line).join('')+'</g>'+tickmarks+'</g><g text-anchor="middle" font-size="17" font-family="Times New Roman,serif" font-style="italic">'+labels+'</g></svg>';
  }
  // Chỉ đánh dấu các ký hiệu độc lập, giữ nguyên chữ trong đề.
  function math(s) {
    return s.replace(/(^|[^\p{L}′])([A-ZΑ-Ωα-ωabd][A-Z′]*)(?![\p{L}′])/gu,'$1<i>$2</i>').replace(/\n/g,'<br>');
  }
  window.HINH = {draw,math};
})();
