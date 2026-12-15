const OLC_A='23456789CFGHJMPQRVWX',OLC_R=[20,1,.05,.0025,.000125];
function olcDecode(code){code=code.replace('+','').toUpperCase();let la=-90,ln=-180,sl=0,sn=0;
 for(let i=0;i<5&&2*i+1<code.length;i++){const a=OLC_A.indexOf(code[2*i]),b=OLC_A.indexOf(code[2*i+1]);if(a<0||b<0)return null;la+=a*OLC_R[i];ln+=b*OLC_R[i];sl=sn=OLC_R[i]}
 if(code.length>10){const g=OLC_A.indexOf(code[10]);if(g<0)return null;sl=OLC_R[4]/5;sn=OLC_R[4]/4;la+=Math.floor(g/4)*sl;ln+=(g%4)*sn}
 return[la+sl/2,ln+sn/2]}
function olcRecover(short,ref){const s=short.toUpperCase(),sep=s.indexOf('+');if(sep<0)return null;if(sep>=8)return olcDecode(s);
 const pad=8-sep,res=Math.pow(20,2-pad/2),half=res/2;let la=ref[0]+90,ln=ref[1]+180,pre='';
 for(let i=0;pre.length<pad;i++){const a=Math.floor(la/OLC_R[i]),b=Math.floor(ln/OLC_R[i]);la-=a*OLC_R[i];ln-=b*OLC_R[i];pre+=OLC_A[a]+OLC_A[b]}
 const c=olcDecode(pre.slice(0,pad)+s);if(!c)return null;let[x,y]=c;
 if(ref[0]+half<x&&x-res>=-90)x-=res;else if(ref[0]-half>x&&x+res<=90)x+=res;
 if(ref[1]+half<y)y-=res;else if(ref[1]-half>y)y+=res;return[x,y]}
if(typeof module!=='undefined')module.exports={olcRecover};
