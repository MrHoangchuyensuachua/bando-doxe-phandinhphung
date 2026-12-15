// Giải link rút gọn Google Maps (maps.app.goo.gl) -> toạ độ. Triển khai: Deploy > Web app > Execute as: Me, Who has access: Anyone
function doGet(e){
  var u=String((e&&e.parameter&&e.parameter.u)||'');
  if(!/^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs)\//.test(u))return out({err:'bad link'});
  var loc=u;
  for(var i=0;i<6;i++){
    var r=UrlFetchApp.fetch(loc,{followRedirects:false,muteHttpExceptions:true});
    var h=r.getHeaders(),l=h['Location']||h['location'];
    if(!l)break;loc=l;
  }
  var m=loc.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||loc.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||loc.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if(!m){
    var html=UrlFetchApp.fetch(loc,{muteHttpExceptions:true,headers:{'Accept-Language':'vi'}}).getContentText();
    m=html.match(/center=(-?\d+\.\d+)%2C(-?\d+\.\d+)/)||html.match(/@(-?\d+\.\d+),(-?\d+\.\d+),\d/)||html.match(/\[null,null,(-?\d+\.\d+),(-?\d+\.\d+)\]/);
  }
  return out(m?{url:loc,lat:+m[1],lng:+m[2]}:{url:loc});
}
function out(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
