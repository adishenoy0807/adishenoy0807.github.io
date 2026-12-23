/* Pixel sprites: the colour palette, every sprite drawing, spr() to turn one into SVG rects and hit() for a click area. */
/* ======= Pixel sprites ======= */
const P={k:'#1b1b2f',w:'#ffffff',g:'#9aa4b8',d:'#4a5068',y:'#f8c838',Y:'#fff1a8',o:'#f08a24',r:'#e04848',b:'#3a7bd5',l:'#8fd0ff',n:'#7a4a22',N:'#b0743e',G:'#3aa048',L:'#86d670',p:'#8a5cd8',m:'#e9e6c9',c:'var(--cloud)',C:'var(--cloud2)',S:'#f4f8ff',B:'#c9d6f0',P:'#ff8fbf',Q:'#ffd6e6',R:'#b0302a',U:'#6b3e1a',W:'#5f9cf0',V:'#b6d4ff'};
const SP={
 coin:['..kkkk..','.kyyyyk.','kyyYyyyk','kyyYyyyk','kyyYyyyk','kyyyyyyk','.kyyyyk.','..kkkk..'],
 q:['kkkkkkkk','kooooook','kowwwwok','koooowok','kooowwok','kooooook','kooowook','kooooook','kkkkkkkk'],
 floppy:['kkkkkkkkk.','kbbgggbbbk','kbbgdgbbbk','kbbgggbbbk','kbbbbbbbbk','kbwwwwwwbk','kbwddddwbk','kbwwwwwwbk','kbwddddwbk','kkkkkkkkkk'],
 trophy:['yyyyyyyyyy','y.yYyyyy.y','yyyYyyyyyy','.yyyyyyyy.','..yyyyyy..','...yyyy...','....yy....','....yy....','..oooooo..','..oooooo..'],
 cap:['....dddd....','..dgggggdd..','dddddddddddd','..dkkkkkkd.y','..dkkkkkkd.y','...dddddd..y','..........yy'],
 brief:['...nnnn...','...n..n...','nnnnnnnnnn','nNNNNNNNNn','nNNNyyNNNn','nNNNNNNNNn','nNNNNNNNNn','nnnnnnnnnn'],
 palette:['..NNNNNN..','.NNrNNbNN.','NNNNNNNNNN','NyNNN..NNN','NNNN....NN','NGNNN..NN.','.NNNNNNN..','..NNNNN...'],
 window:['kkkkkkkkkkkk','kryGbbbbbbbk','kkkkkkkkkkkk','kwwwwwwwwwwk','kwllllwgggwk','kwllllwwwwwk','kwllllwgggwk','kwwwwwwwwwwk','kkkkkkkkkkkk'],
 laptop:['..kkkkkkkk..','..kllllllk..','..kllGllLk..','..kllllllk..','..kkkkkkkk..','kggggggggggk','kddddddddddk'],
 snake:['......GGG.','.....GkGGr','.....GGG..','..GGGGG...','.GG.......','.GGGGGG...','......GG..','GGGGGGG...'],
 arcade:['pppppppp','pyyyyyyp','pkkkkkkp','pkLlLlkp','pkllllkp','pkkkkkkp','pppppppp','pprpbppp','pppppppp','pp.kk.pp','pppppppp','pppppppp'],
 cone:['...oo...','...oo...','..owwo..','..oooo..','.owwwwo.','.oooooo.','oooooooo','kkkkkkkk'],
 sun:['...yyyy...','..yyyyyy..','.yyYYyyyy.','yyYYyyyyyy','yyyyyyyyyy','yyyyyyyyyy','yyyyyyyyyy','.yyyyyyyy.','..yyyyyy..','...yyyy...'],
 moon:['...mmmm...','..mmmm....','.mmmm.....','mmmm......','mmmm......','mmmm......','mmmmm.....','.mmmmm....','..mmmmmm..','...mmmm...'],
 cloud:['.....cccc.......','...cccccccc.cc..','.cccccccccccccc.','cccccccccccccccc','cccccccccccccccc','.CCCCCCCCCCCCCC.'],
 tree:['..GGGG..','.GGLGGG.','GGGGGLGG','GLGGGGGG','GGGGGGGG','.GGGGGG.','...nn...','...nn...','...nn...','...nn...','...nn...','...nn...'],
 /* seasonal ground props */
 snowman:['...kkk...','..kkkkk..','...SSS...','..SkSkS..','..SSSoo..','...SSS...','..rrrrr..','.SSSkSSS.','SSSSSSSSB','SSSSkSSSB','SSSSSSSSB','.SSSSSSB.'],
 snowpile:['..SSSS..','.SSSSSSB','SSSSSSSB'],
 tulips:['.P.....r.','PPP...rrr','PPP.Q.rrr','.G.QQQ.G.','.G..G..G.','GG..G.GG.','.G..GG.G.'],
 sunflower:['..yyy..','.yUUUy.','yUUUUUy','.yUUUy.','..yyy..','...G...','.GGG...','...G...','...GGG.','...G...','...G...'],
 mushroom:['..rrr..','.rwrrr.','rrrrwrr','rwrrrrr','..mmm..','..mmm..','..mmm..'],
 puddle:['..WWWWWW..','.WVWWWWVW.','WWWWWWWWWW'],
 leafpile:['...oR...','..oRyo..','.yRoyoRo','oyoRoyoR'],
 pumpkin:['...nG...','.oooooo.','ooRooRoo','oooooooo','ooRooRoo','.oooooo.'],
 diya:['...y...','..yYy..','...o...','NNNNNNN','.NnnnN.','..NNN..']
};
function hit(n,cx,cy,s,p){const R=SP[n],w=Math.max(...R.map(r=>r.length))*s+p*2,h=R.length*s+p*2;return `<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="transparent"/>`}
function spr(n,cx,cy,s,pal){const R=SP[n],w=Math.max(...R.map(r=>r.length))*s,h=R.length*s,x0=cx-w/2,y0=cy-h/2;let o='';R.forEach((r,j)=>{let i=0;while(i<r.length){const c=r[i];if(c==='.'){i++;continue}let k=i;while(k<r.length&&r[k]===c)k++;o+=`<rect x="${x0+i*s}" y="${y0+j*s}" width="${(k-i)*s}" height="${s}" fill="${(pal&&pal[c])||P[c]}"/>`;i=k}});return o}

export { P, SP, hit, spr };
