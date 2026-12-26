+++
title = ""
date = 2026-12-14T09:56:21+00:00
description = "true==function() { if([ih][0].PClosing!=(pc) && [ih][0].ZTotTran!=(tno) && [ih][0].QTotCap!=(tval)){ var len=[ih].length; if(typeof [ih][0].fixed =='undefined'){ for(var i=len;i&gt;0;i--){ if(typeof…"

[taxonomies]
days = ["2026-12-14"]

[extra]
id = 12087
day = "2026-12-14"
tg_url = "https://t.me/Bours1300/12087"
next_id = 12089
next_title = ""
next_body = "true==function() {\n// 1. محاسبه میانگین حجم 21 روز گذشته (تقریباً یک ماه)\nvar sumMonth = 0;\nfor(var i = 0; i &lt;= 20; i++) {\nsumMonth += [ih][i].QTotTran5J;\n}\nvar avgMonth = sumMonth / 21;\n// 2. خشک شدن: میانگین حجم 6 روز اخیر کمتر از 50% میانگین ماهانه\nvar sum6 = 0;\nfor(var j = 0; j &lt;= 5; j++) {\nsum6 += [ih][j].QTotTran5J;\n}\nvar avg6 = sum6 / 6;\nvar IsDry = avg6 &lt; 0.5 avgMonth;\n// 3. ورود سرمایه امروز: سرانه خرید حقیقی &gt; 2 برابر سرانه فروش حقیقی\nvar Power = ((ct).BuyIVolume / (ct).BuyCountI) &gt; 2 ((ct).SellIVolume / (ct).SellCountI);\n// 4. حجم خرید حقیقی بیشتر از حجم فروش حقیقی (خالص ورود پول)\nvar MoneyIn = (ct).BuyIVolume &gt; (ct).SellIVolume;\n// 5. حجم امروز افزایش یافته (نسبت به دوره خشک شدن قبلی)\nvar VolSpike = (tvol) &gt; avg6;\n// 6. در صف خرید نباشد (آخرین قیمت به سقف مجاز نرسیده باشد)\nvar NotLimitUp = (pl) != (tmax);\n// 7. شرط جدید: نزدیک کف 20 روزه (حداکثر 3% بالاتر از کمترین قیمت 20 روز اخیر)\nvar NearLow = (pl) &lt;= ([ih][0].PriceMin 1.03);\nif (IsDry && Power &&…"
prev_id = 12086
prev_title = ""
prev_body = "تشخیص تقاضا قبل از صف خرید شدن 👆🏻👆🏻"
views = 111
ids = [12087, 12088]
+++

> ↩ [true==function { ifih0.PClosing!=pc && ih0.ZTotTran!=tno && ih0.QTotCap!=tval{ var…](@/posts/2026-12-14-12087/index.md)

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
\[ih\]\[i\].ema= ( \[ih\]\[i\].PDrCotVal  - \[ih\]\[i+1\].ema ) \* x +\[ih\]\[i+1\].ema;  
}  
}  
return \[ih\]\[start\].ema;  
}  
(cfield0)=parseFloat(ema(0,7).toFixed(2))  
if (  
(pl)&gt;(0.95\*(pmax)) && (pl)&gt;=(pc) && (pl)&gt;=(pf)&&(pe)&gt;0&&(pe)&lt;25&&(tval)&gt;100000000000  
 && ema(0,10) &gt; ema (0,20)  && ema(2,10) &lt; ema (2,20))  
return true;  
}()

کراسema10با ema20باارزش معاملات بالای 10میلیارد تومان
