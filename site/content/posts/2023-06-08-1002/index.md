+++
title = ""
date = 2023-06-08T15:10:34+00:00
description = "true==function() { var min=[ih][0].PriceMin; var n; for(n=0; n&lt;20; n++) if(min&gt;[ih][n].PriceMin) min=[ih][n].PriceMin; var max=[ih][0].PriceMin; var n; for(n=0; n&lt;20; n++)…"

[taxonomies]
days = ["2023-06-08"]

[extra]
id = 1002
day = "2023-06-08"
tg_url = "https://t.me/tradetogetherisbest/1002"
next_id = 1003
next_title = ""
next_body = "فیلترEND"
prev_id = 1001
prev_title = ""
prev_body = "💸\nرکن سوم زمان\n#فنفت"
views = 978
ids = [1002]
+++

true==function()  
{  
var min=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;20; n++)  
if(min&gt;\[ih\]\[n\].PriceMin)  
   min=\[ih\]\[n\].PriceMin;  

 var max=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;20; n++)  
if(max&lt;\[ih\]\[n\].PriceMin)  
   max=\[ih\]\[n\].PriceMin;  

var minb=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;20; n++)  
if(minb&gt;\[ih\]\[n\].PriceMin)  
   minb=\[ih\]\[n\].PriceMin;  

 var maxb=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;20; n++)  
if(maxb&lt;\[ih\]\[n\].PriceMin)  
   maxb=\[ih\]\[n\].PriceMin;  
var buyg = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Buy\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
var buygi = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Buy\_CountI;  
}  
var ave = sum ;  
return ave;  
}  
var sellg = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Sell\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
var sellgi = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Sell\_CountI;  
}  
var ave = sum ;  
return ave;  
}  
var haj = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ih\]\[i\].QTotTran5J;  
}  
var ave = sum / day;  
return ave;  
}  
var hajm = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ih\]\[i\].PriceFirst;  
}  
var ave = sum / day;  
return ave;  
}  
var hajmm = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ih\]\[0\].PDrCotVal;  
}  
var ave = sum / day;  
return ave;  
}  
var volb = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Buy\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
var vols = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Sell\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
(cfield0)= (( (ct).Buy\_I\_Volume/(ct).Buy\_CountI ) / ( (ct).Sell\_I\_Volume / (ct).Sell\_CountI ) ).toFixed(2);  
(cfield1) = ((((buyg(4))/(buygi(4)))/((sellg(4))/(sellgi(4))))).toFixed(2);  
(cfield2) = ((((buyg(19))/(buygi(19)))/((sellg(19))/(sellgi(19))))).toFixed(2);  
(cfield3)= (((min)+(max))/2).toFixed();  
(cfield4)= (((minb)+(maxb))/2).toFixed();  
(cfield5) = (haj(5) / haj(21)).toFixed(2);  
(cfield6) = (((volb(19))/(vols(19)))).toFixed(2);  
(cfield7) = ((buyg(6))/(sellg(6))).toFixed(2);  
if (  \[ih\]\[0\].PriceMin &lt;= \[ih\]\[0\].PriceFirst  
&&  
\[ih\]\[0\].PriceMin &lt; \[ih\]\[0\].PDrCotVal && \[ih\]\[0\].PriceFirst &lt; \[ih\]\[0\].PDrCotVal  
&&  
 0.045  &lt;  (\[ih\]\[0\].PDrCotVal - \[ih\]\[0\].PriceMin)/  \[ih\]\[0\].PDrCotVal  
 &&  
 1&lt;((\[ic\]\[0\].Buy\_I\_Volume / \[ic\]\[0\].Buy\_CountI ) / (\[ic\]\[0\].Sell\_I\_Volume / \[ic\]\[0\].Sell\_CountI ))  

 && \[ih\]\[5\].PriceMax &lt; (pl)  
 )  

return true;  
}()
