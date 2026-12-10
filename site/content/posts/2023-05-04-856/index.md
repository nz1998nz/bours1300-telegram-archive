+++
title = ""
date = 2023-05-04T10:09:56+00:00
description = "true==function() { var minimumm=[ih][0].PriceMin; var n; for(n=0; n&lt;22; n++) if(minimumm&gt;[ih][n].PriceMin) minimumm=[ih][n].PriceMin; var maximumm=[ih][0].PriceMax; var n; for(n=0; n&lt;22; n++)…"

[taxonomies]
days = ["2023-05-04"]

[extra]
id = 856
day = "2023-05-04"
tg_url = "https://t.me/tradetogetherisbest/856"
next_id = 857
next_title = ""
next_body = "#فیلتر فیبو و اصلاح روند"
prev_id = 855
prev_title = ""
prev_body = "#فیلتر سرانه خرید بالای ۳۰ میلیون تومان در سه روز قبل\nو قدرت خریدار بالای ۰.۹"
views = 526
ids = [856]
+++

true==function()  
{  
    var minimumm=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;22; n++)  
if(minimumm&gt;\[ih\]\[n\].PriceMin)  
   minimumm=\[ih\]\[n\].PriceMin;  

var maximumm=\[ih\]\[0\].PriceMax;  
var n;  
for(n=0; n&lt;22; n++)  
if(maximumm&lt;\[ih\]\[n\].PriceMax)  
   maximumm=\[ih\]\[n\].PriceMax;  

var minimum=\[ih\]\[0\].PriceMin;  
var n;  
for(n=0; n&lt;44; n++)  
if(minimum&gt;\[ih\]\[n\].PriceMin)  
   minimum=\[ih\]\[n\].PriceMin;  

var maximum=\[ih\]\[0\].PriceMax;  
var n;  
for(n=0; n&lt;44; n++)  
if(maximum&lt;\[ih\]\[n\].PriceMax)  
   maximum=\[ih\]\[n\].PriceMax;  
var hajm = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ih\]\[i\].QTotTran5J;  
}  
var ave = sum / day;  
return ave;  
}  
var buyia = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Buy\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
var buyiia = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Buy\_CountI;  
}  
var ave = sum ;  
return ave;  
}  
var sellia = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Sell\_I\_Volume;  
}  
var ave = sum ;  
return ave;  
}  
var selliia = function(day)  
{  
var sum = 0;  
for(i = 0; i &lt; day; i++)  
{  
sum = sum + \[ic\]\[i\].Sell\_CountI;  
}  
var ave = sum ;  
return ave;  
}  
(cfield7) = ((buyia(5))/(sellia(5))).toFixed(2);  
(cfield6)=(((sellia(5))/(selliia(5)))/((buyia(5))/(buyiia(5)))).toFixed(2);  
(cfield5) = minimumm;  
(cfield4) = maximumm;  
(cfield0)= minimum;  
(cfield1)= maximum;  
(cfield2)=((((cfield1)-(pl))/((cfield1)-(cfield0)))\*100).toFixed(2);  
(cfield3)=((((cfield4)-(\[ih\]\[1\].PDrCotVal))/((cfield4)-(cfield5)))\*100).toFixed(2);  
if (  (pl) &lt;  ((((cfield4)-(cfield5))\*0.3)+(cfield5))   &&  (pl) &gt;  ((((cfield4)-(cfield5))\*0.1)+(cfield5)) && (pl)&lt;((((cfield1)-(cfield0))\*0.38)+(cfield0)) )  
return true;  
}();
