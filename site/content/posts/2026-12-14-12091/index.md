+++
title = ""
date = 2026-12-14T10:13:21+00:00
description = "true == function() { var min5 = 999999999, min10 = 999999999, min15 = 999999999, min20 = 999999999; var min22 = 999999999, min44 = 999999999, min60 = 999999999; for (var i = 0; i &lt; 60; i++) { if…"

[taxonomies]
days = ["2026-12-14"]

[extra]
id = 12091
day = "2026-12-14"
tg_url = "https://t.me/Bours1300/12091"
next_id = 12094
next_title = ""
next_body = "//خط روند نزولی\nبا قابلیت تنظیم شکست خط ، آستانه شکست یا هردو،\nهمزمان با واگرایی RSI\nMAXDISTLOW: 40,\nاگر فاصله از کف ۶۰ روزه رو تغییر دهید سهام بیشتری نمایش داده می‌شود.\nبرای ترسیم خط هیچ آموزش خاصی لازم نیست کافیست کندل ها که فیلتر به شما می‌دهد را به هم متصل کنید،\nمثلاً حسیر که تصویر فرستادم فیلتر نوشته\n۳ - ۱۹ یعنی خط کندل ۳ روز قبل را به کندل ۱۹ روز قبل متصل کنید"
prev_id = 12089
prev_title = ""
prev_body = "true==function() {\n// 1. محاسبه میانگین حجم 21 روز گذشته (تقریباً یک ماه)\nvar sumMonth = 0;\nfor(var i = 0; i &lt;= 20; i++) {\nsumMonth += [ih][i].QTotTran5J;\n}\nvar avgMonth = sumMonth / 21;\n// 2. خشک شدن: میانگین حجم 6 روز اخیر کمتر از 50% میانگین ماهانه\nvar sum6 = 0;\nfor(var j = 0; j &lt;= 5; j++) {\nsum6 += [ih][j].QTotTran5J;\n}\nvar avg6 = sum6 / 6;\nvar IsDry = avg6 &lt; 0.5 avgMonth;\n// 3. ورود سرمایه امروز: سرانه خرید حقیقی &gt; 2 برابر سرانه فروش حقیقی\nvar Power = ((ct).BuyIVolume / (ct).BuyCountI) &gt; 2 ((ct).SellIVolume / (ct).SellCountI);\n// 4. حجم خرید حقیقی بیشتر از حجم فروش حقیقی (خالص ورود پول)\nvar MoneyIn = (ct).BuyIVolume &gt; (ct).SellIVolume;\n// 5. حجم امروز افزایش یافته (نسبت به دوره خشک شدن قبلی)\nvar VolSpike = (tvol) &gt; avg6;\n// 6. در صف خرید نباشد (آخرین قیمت به سقف مجاز نرسیده باشد)\nvar NotLimitUp = (pl) != (tmax);\n// 7. شرط جدید: نزدیک کف 20 روزه (حداکثر 3% بالاتر از کمترین قیمت 20 روز اخیر)\nvar NearLow = (pl) &lt;= ([ih][0].PriceMin 1.03);\nif (IsDry && Power &&…"
views = 105
ids = [12091, 12092]
+++

> ↩ [true == function { var min5 = 999999999, min10 = 999999999, min15 = 999999999, min20 =…](@/posts/2026-12-14-12091/index.md)

true == function() {  
    var min5 = 999999999, min10 = 999999999, min15 = 999999999, min20 = 999999999;  
    var min22 = 999999999, min44 = 999999999, min60 = 999999999;  
    for (var i = 0; i &lt; 60; i++) {  
        if (typeof \[ih\]\[i\] !== "undefined" && \[ih\]\[i\].PriceMin &gt; 0) {  
            var pmin = \[ih\]\[i\].PriceMin;  
            if (i &lt; 5 && pmin &lt; min5) min5 = pmin;  
            if (i &lt; 10 && pmin &lt; min10) min10 = pmin;  
            if (i &lt; 15 && pmin &lt; min15) min15 = pmin;  
            if (i &lt; 20 && pmin &lt; min20) min20 = pmin;  
            if (i &lt; 22 && pmin &lt; min22) min22 = pmin;  
            if (i &lt; 44 && pmin &lt; min44) min44 = pmin;  
            if (pmin &lt; min60) min60 = pmin;  
        }  
    }  

    if (min5 === 999999999 <span class="spoiler"> min10 === 999999999 </span> min15 === 999999999 <span class="spoiler"> min20 === 999999999 </span>  
        min22 === 999999999 <span class="spoiler"> min44 === 999999999 </span> min60 === 999999999) return false;  

    var near5 = ((pl) - min5) / min5 &lt; 0.03;  
    var near10 = ((pl) - min10) / min10 &lt; 0.03;  
    var near15 = ((pl) - min15) / min15 &lt; 0.03;  
    var near20 = ((pl) - min20) / min20 &lt; 0.03;  
    var near22 = ((pl) - min22) / min22 &lt; 0.03;  
    var near44 = ((pl) - min44) / min44 &lt; 0.03;  
    var near60 = ((pl) - min60) / min60 &lt; 0.03;  

    // صف خرید نباشد  
    var NotLimitUp = (pl) != (tmax);  
    // صف فروش نباشد  
    var NotLimitDown = (pl) != (tmin);  

    // حجم خرید حقیقی بیشتر از حجم فروش حقیقی  
    var BuyMoreThanSell = (ct).Buy\_I\_Volume &gt; (ct).Sell\_I\_Volume;  

    // حجم امروز بیشتر از میانگین حجم ۲۰ روزه  
    var sumVol20 = 0;  
    var countVol = 0;  
    for (var j = 0; j &lt; 20; j++) {  
        if (typeof \[ih\]\[j\] !== "undefined" && \[ih\]\[j\].QTotTran5J &gt; 0) {  
            sumVol20 += \[ih\]\[j\].QTotTran5J;  
            countVol++;  
        }  
    }  
    var avgVol20 = countVol &gt; 0 ? sumVol20 / countVol : 0;  
    var VolAboveAvg = (tvol) &gt; avgVol20;  

    return (near5 <span class="spoiler"> near10 </span> near15 <span class="spoiler"> near20 </span> near22 <span class="spoiler"> near44 </span> near60) && NotLimitUp && NotLimitDown && BuyMoreThanSell && VolAboveAvg;  
}()

خرید درهمه کف ها  
کف ۵روزه کف ۱۰روزه ۱۵ روزه ۲۰روزه ۲۲روزه۴۴روزه ۶۰ روزه  

سهم حجم خورده صف خرید نیست صف فروش نیست حجم خرید حقیقی بیشتر از حجم فروش حقیقیه
