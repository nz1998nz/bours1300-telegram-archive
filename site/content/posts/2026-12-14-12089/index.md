+++
title = ""
date = 2026-12-14T10:11:15+00:00
description = "true==function() { // 1. محاسبه میانگین حجم 21 روز گذشته (تقریباً یک ماه) var sumMonth = 0; for(var i = 0; i &lt;= 20; i++) { sumMonth += [ih][i].QTotTran5J; } var avgMonth = sumMonth / 21; // 2. خشک…"

[taxonomies]
days = ["2026-12-14"]

[extra]
id = 12089
day = "2026-12-14"
tg_url = "https://t.me/Bours1300/12089"
next_id = 12091
next_title = ""
next_body = "true == function() {\nvar min5 = 999999999, min10 = 999999999, min15 = 999999999, min20 = 999999999;\nvar min22 = 999999999, min44 = 999999999, min60 = 999999999;\nfor (var i = 0; i &lt; 60; i++) {\nif (typeof [ih][i] !== \"undefined\" && [ih][i].PriceMin &gt; 0) {\nvar pmin = [ih][i].PriceMin;\nif (i &lt; 5 && pmin &lt; min5) min5 = pmin;\nif (i &lt; 10 && pmin &lt; min10) min10 = pmin;\nif (i &lt; 15 && pmin &lt; min15) min15 = pmin;\nif (i &lt; 20 && pmin &lt; min20) min20 = pmin;\nif (i &lt; 22 && pmin &lt; min22) min22 = pmin;\nif (i &lt; 44 && pmin &lt; min44) min44 = pmin;\nif (pmin &lt; min60) min60 = pmin;\n}\n}\nif (min5 === 999999999 min10 === 999999999 min15 === 999999999 min20 === 999999999\nmin22 === 999999999 min44 === 999999999 min60 === 999999999) return false;\nvar near5 = ((pl) - min5) / min5 &lt; 0.03;\nvar near10 = ((pl) - min10) / min10 &lt; 0.03;\nvar near15 = ((pl) - min15) / min15 &lt; 0.03;\nvar near20 = ((pl) - min20) / min20 &lt; 0.03;\nvar near22 = ((pl) - min22) / min22 &lt;…"
prev_id = 12087
prev_title = ""
prev_body = "true==function()\n{\nif([ih][0].PClosing!=(pc) && [ih][0].ZTotTran!=(tno) && [ih][0].QTotCap!=(tval)){\nvar len=[ih].length;\nif(typeof [ih][0].fixed =='undefined'){\nfor(var i=len;i&gt;0;i--){\nif(typeof [ih][i] =='undefined'){\n[ih][i]={};\n}\n[ih][i].PriceFirst=[ih][i-1].PriceFirst;\n[ih][i].PClosing=[ih][i-1].PClosing;\n[ih][i].PDrCotVal=[ih][i-1].PDrCotVal;\n[ih][i].ZTotTran=[ih][i-1].PriceFirst;\n[ih][i].QTotTran5J=[ih][i-1].QTotTran5J;\n[ih][i].QTotCap=[ih][i-1].QTotCap;\n[ih][i].PriceChange=[ih][i-1].PriceChange;\n[ih][i].PriceMin=[ih][i-1].PriceMin;\n[ih][i].PriceMax=[ih][i-1].PriceMax;\n[ih][i].PriceYesterday=[ih][i-1].PriceYesterday;\n}\n[ih][0].fixed=1;\n}\n[ih][0].PriceFirst=(pf);\n[ih][0].PClosing=(pc);\n[ih][0].PDrCotVal=(pl);\n[ih][0].ZTotTran=(tno);\n[ih][0].QTotTran5J=(tvol);\n[ih][0].QTotCap=(tval);\n[ih][0].PriceChange=(pcc);\n[ih][0].PriceMin=(pmin);\n[ih][0].PriceMax=(pmax);\n[ih][0].PriceYesterday=(py);\n}\nfunction sma (start,day){\nvar sum=0;\nfor (var i=start;i&lt;start+day;i++)\n{\nsum +=…"
views = 122
ids = [12089, 12090]
+++

> ↩ [true==function { // 1. محاسبه میانگین حجم 21 روز گذشته تقریباً یک ماه var sumMonth = 0;…](@/posts/2026-12-14-12089/index.md)

true==function() {  
  // 1. محاسبه میانگین حجم 21 روز گذشته (تقریباً یک ماه)  
  var sumMonth = 0;  
  for(var i = 0; i &lt;= 20; i++) {  
    sumMonth += \[ih\]\[i\].QTotTran5J;  
  }  
  var avgMonth = sumMonth / 21;  

  // 2. خشک شدن: میانگین حجم 6 روز اخیر کمتر از 50% میانگین ماهانه  
  var sum6 = 0;  
  for(var j = 0; j &lt;= 5; j++) {  
    sum6 += \[ih\]\[j\].QTotTran5J;  
  }  
  var avg6 = sum6 / 6;  
  var IsDry = avg6 &lt; 0.5 \* avgMonth;  

  // 3. ورود سرمایه امروز: سرانه خرید حقیقی &gt; 2 برابر سرانه فروش حقیقی  
  var Power = ((ct).Buy\_I\_Volume / (ct).Buy\_CountI) &gt; 2 \* ((ct).Sell\_I\_Volume / (ct).Sell\_CountI);  

  // 4. حجم خرید حقیقی بیشتر از حجم فروش حقیقی (خالص ورود پول)  
  var MoneyIn = (ct).Buy\_I\_Volume &gt; (ct).Sell\_I\_Volume;  

  // 5. حجم امروز افزایش یافته (نسبت به دوره خشک شدن قبلی)  
  var VolSpike = (tvol) &gt; avg6;  

  // 6. در صف خرید نباشد (آخرین قیمت به سقف مجاز نرسیده باشد)  
  var NotLimitUp = (pl) != (tmax);  

  // 7. شرط جدید: نزدیک کف 20 روزه (حداکثر 3% بالاتر از کمترین قیمت 20 روز اخیر)  
  var NearLow = (pl) &lt;= (\[ih\]\[0\].PriceMin \* 1.03);  

  if (IsDry && Power && MoneyIn && VolSpike && NotLimitUp && NearLow) {  
    return true;  
  }  
}()

سهام خشک در کف ۲۲روزه
