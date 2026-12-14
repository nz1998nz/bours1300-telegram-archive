+++
title = ""
date = 2026-12-09T08:23:33+00:00
description = "سلام ... لطفا فیلتر رو اصلاح کنید ... تشکر true == function() { if ((tvol) &lt;= 0 (ct).BuyCountI &lt;= 0 (ct).SellCountI &lt;= 0) return false; var sum = 0; var days = 0; for (var i = 0; i &lt; 30;…"

[taxonomies]
days = ["2026-12-09"]

[extra]
id = 12084
day = "2026-12-09"
tg_url = "https://t.me/Bours1300/12084"
og_image = "6039797412567650108_1406249919_460001084.jpg"
next_id = 12086
next_title = ""
next_body = "تشخیص تقاضا قبل از صف خرید شدن 👆🏻👆🏻"
prev_id = 12083
prev_title = ""
prev_body = "true == function() {\nif (![ih] || [ih].length 0.05) return false;\nvar buyPower = ((ct).BuyIVolume / (ct).BuyCountI) /\n((ct).SellIVolume / (ct).SellCountI);\nif (buyPower < 1.5) return false;\nif ((ct).BuyIVolume <= (ct).SellIVolume) return false;\nif ((pl) <= (pc)) return false;\nif ([ih][0].QTotTran5J <= 0) return false;\nif ((tvol) < 1.2 ([ih][0].QTotTran5J / 5)) return false;\n(cfield0) = \"فاصله از کف: \" + (distance 100).toFixed(2) + \"%\";\n(cfield1) = \"قدرت خریدار: \" + buyPower.toFixed(2);\n(cfield2) = \"ورود پول حقیقی\";\nreturn true;\n}();\n#فیلتر شناسایی سهم‌های نزدیک #کف ۲۲ روزه و دارای نشانه‌های برگشت #صعودی فیلتر شکار #پولهوشمند در #کف حمایتی ۲۲ روزه #حمایت"
views = 504
ids = [12084, 12085]
+++

> ↩ [سلام ... لطفا فیلتر رو اصلاح کنید ... تشکر](@/posts/2026-12-09-12084/index.md)

سلام ... لطفا فیلتر رو اصلاح کنید ... تشکر

true == function() { if ((tvol) &lt;= 0 <span class="spoiler"> (ct).Buy\_CountI &lt;= 0 </span> (ct).Sell\_CountI &lt;= 0) return false; var sum = 0; var days = 0; for (var i = 0; i &lt; 30; i++) { if (\[ih\]\[i\] && \[ih\]\[i\].QTotTran5J &gt; 0) { sum += \[ih\]\[i\].QTotTran5J; days++; } } if (days &lt; 15) return false; var avg = sum / days; var buyPower = (ct).Buy\_I\_Volume / (ct).Buy\_CountI; var sellPower = (ct).Sell\_I\_Volume / (ct).Sell\_CountI; var money = (ct).Buy\_I\_Volume - (ct).Sell\_I\_Volume; return ( (tvol) &gt; 1.5 \* avg  

&&  

buyPower &gt;= 1.5 \* sellPower  

&&  

money &gt; 0  

&&  

(pl) &gt; (pc)  

&&  

(pl) &lt; (tmax) ); }();

{{ img(src="6039797412567650108_1406249919_460001084.jpg") }}
