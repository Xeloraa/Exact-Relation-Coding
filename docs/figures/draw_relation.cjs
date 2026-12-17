// Illustrative binary matrix; not measured research results.
function draw(theme){
 const p=theme==="dark"?{bg:"#17212a",ink:"#dce4e5",muted:"#a9b9c2",line:"#536977",accent:"#e0a7b7",cell:"#283945",dep:"#4d3748"}:{bg:"#f4efe7",ink:"#344852",muted:"#526b76",line:"#a5b5b8",accent:"#8d4867",cell:"#e3e9e6",dep:"#ecd4dd"};
 const a=[],rect=(x,y,w,h,c,s="none",rx=0)=>a.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${s}"/>`),text=(x,y,t,size=12,c=p.ink,anchor="start",font="monospace")=>a.push(`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${c}" text-anchor="${anchor}">${t.replaceAll("&","&amp;").replaceAll("<","&lt;")}</text>`),line=(d)=>a.push(`<path d="${d}" stroke="${p.line}" stroke-width="1" fill="none"/>`);
 rect(0,0,760,252,p.bg);
 const rows=[[0,0],[0,1],[1,0],[1,1],[1,0],[0,1]];
 function matrix(x, full){const n=full?3:2;for(let j=0;j<n;j++)text(x+j*27+12,75,["a","b","c"][j],12,j===2?p.accent:p.muted,"middle");rows.forEach(([u,v],i)=>{for(let j=0;j<n;j++){const val=[u,v,u^v][j],X=x+j*27,Y=83+i*22;rect(X,Y,24,19,j===2?p.dep:p.cell);text(X+12,Y+14,String(val),12,j===2?p.accent:p.ink,"middle");}});}
 text(28,29,"A / SOURCE",11,p.muted);text(28,49,"A planted relation",17);matrix(30,true);
 line("M126 146H170m-5 -4 5 4 -5 4");
 text(190,29,"B / TRANSMIT",11,p.muted);text(190,49,"Independent bits + relation",17);matrix(192,false);
 rect(260,83,174,62,p.cell,p.line,4);text(272,101,"relation over GF(2)",10,p.muted);text(347,126,"c = a ⊕ b",19,p.accent,"middle");
 rect(260,153,174,60,p.bg,p.line,4);text(272,171,"also counted",10,p.muted);text(272,188,"header, mask, CRC,",11);text(272,202,"leftovers, framing",11);
 line("M453 146H507m-5 -4 5 4 -5 4");
 text(529,29,"C / RECONSTRUCT",11,p.muted);text(529,49,"Exact recovery",17);matrix(531,true);
 text(635,112,"c",15,p.accent);text(635,129,"derived",11,p.muted);text(635,145,"from a,b",11,p.muted);line("M613 105H627V149H613");
 line("M28 225H732");text(28,240,"Toy illustration only; no compression gain is implied.",11,p.muted);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="252" viewBox="0 0 760 252" role="img"><title>Exact reconstruction of a binary XOR column</title><desc>Six rows with independent binary columns a and b and dependent c equal to a XOR b. The transmission includes independent values and a relation with other required overhead. All three columns are recovered exactly. No net gain is implied.</desc>${a.join("")}</svg>\n`;
}
const fs = require('node:fs');
const path = require('node:path');
for (const theme of ['light','dark']) fs.writeFileSync(path.join(__dirname, `relation-${theme}.svg`), draw(theme));
