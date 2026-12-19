+++
title = ""
date = 2026-12-01T19:24:15+00:00
description = "true==function() { if([ih][0].PClosing!=(pc) && [ih][0].ZTotTran!=(tno) && [ih][0].QTotCap!=(tval)){ var len=[ih].length; if(typeof [ih][0].fixed =='undefined'){ for(var i=len;i&gt;0;i--){ if(typeof…"

[taxonomies]
days = ["2026-12-01"]

[extra]
id = 12073
day = "2026-12-01"
tg_url = "https://t.me/Bours1300/12073"
next_id = 12075
next_title = ""
next_body = "((qd1)(pd1)+(qd2)(pd2)+(qd3)(pd3)+parseInt(row.qd4) parseInt(row.pd4)+\nparseInt(row.qd5) parseInt(row.pd5))\n&gt;8((qo1)(po1)+(qo2)(po2)+(qo3)(po3)+parseInt(row.qo4) parseInt(row.po4)+\nparseInt(row.qo5) parseInt(row.po5)) &&\n(pl)&gt;(py) && (pl)!=(tmax) && (tno)&gt;2000\n((pl)&gt;1.01(pf) && (tno)&gt;10 && (pf)&gt;1.01(py) && !((l18)).match('[0-9]') && (cs) != 68)\nفیلتر ساده روند صعودی"
prev_id = 12067
prev_title = ""
prev_body = "هدیه من به شما\nفیلتر کد به کد\n➰〰〰〰〰"
views = 167
ids = [12073, 12074]
+++

> ↩ [true==function { ifih0.PClosing!=pc && ih0.ZTotTran!=tno && ih0.QTotCap!=tval{ var…](@/posts/2026-12-01-12073/index.md)

true==function()  
{  
    if(\[ih\]\[0\].PClosing!=(pc) && \[ih\]\[0\].ZTotTran!=(tno) && \[ih\]\[0\].QTotCap!=(tval)){  
        var len=\[ih\].length;  
        if(typeof \[ih\]\[0\].fixed =='undefined'){  
            for(var i=len;i&gt;0;i--){  
                if(typeof \[ih\]\[i\] =='undefined'){  
                    \[ih\]\[i\]={};  
                }  
                \[ih\]\[i\].PriceFirst=\[ih\]\[i-1\].PriceFirst;  
                \[ih\]\[i\].PClosing=\[ih\]\[i-1\].PClosing;  
                \[ih\]\[i\].PDrCotVal=\[ih\]\[i-1\].PDrCotVal;  
                \[ih\]\[i\].ZTotTran=\[ih\]\[i-1\].PriceFirst;  
                \[ih\]\[i\].QTotTran5J=\[ih\]\[i-1\].QTotTran5J;  
                \[ih\]\[i\].QTotCap=\[ih\]\[i-1\].QTotCap;  
                \[ih\]\[i\].PriceChange=\[ih\]\[i-1\].PriceChange;  
                \[ih\]\[i\].PriceMin=\[ih\]\[i-1\].PriceMin;  
                \[ih\]\[i\].PriceMax=\[ih\]\[i-1\].PriceMax;  
                \[ih\]\[i\].PriceYesterday=\[ih\]\[i-1\].PriceYesterday;  
            }  
            \[ih\]\[0\].fixed=1;  
        }  
        \[ih\]\[0\].PriceFirst=(pf);  
        \[ih\]\[0\].PClosing=(pc);  
        \[ih\]\[0\].PDrCotVal=(pl);  
        \[ih\]\[0\].ZTotTran=(tno);  
        \[ih\]\[0\].QTotTran5J=(tvol);  
        \[ih\]\[0\].QTotCap=(tval);  
        \[ih\]\[0\].PriceChange=(pcc);  
        \[ih\]\[0\].PriceMin=(pmin);  
        \[ih\]\[0\].PriceMax=(pmax);  
        \[ih\]\[0\].PriceYesterday=(py);  
    }  
function sma (start,day){  
var sum=0;  
   for (var i=start;i&lt;start+day;i++)  
         {  
               sum += \[ih\]\[i\].PDrCotVal  
         }  
         var avg=sum/day;  
         return avg;  
}  
function ema(start,day)  
{  
var len=\[ih\].length;  
var first=sma(len-day,day);  
var x=2/(day+1);  
for (var i=len-day;i&gt;=0;i--)  
{  
if (i==len-day)  
{  
\[ih\]\[i\].ema=first;  
}  
else{  
\[ih\]\[i\].ema= ( \[ih\]\[i\].PDrCotVal  - \[ih\]\[i+1\].ema ) \* x +\[ih\]\[i+1\].ema;  
}  
}  
return \[ih\]\[start\].ema;  
}  
(cfield0)=parseFloat(ema(0,7).toFixed(2))  
if (  
(pl)&gt;(0.95\*(pmax)) && (pl)&gt;=(pc) && (pl)&gt;=(pf)  
&& ema(0, 15) &gt; ema (0,30)  && ema(2,15) &lt; ema (2,30) &&  
((\[ih\]\[0\].QTotTran5J+\[ih\]\[1\].QTotTran5J+\[ih\]\[2\].QTotTran5J+\[ih\]\[3\].QTotTran5J+\[ih\]\[4\].QTotTran5J/5)/(z))&gt;0.01  
)  
return true;  
}()

کراس میانگین ema ،میانگین حجم معاملات بیش از یک درصد کل سهام
