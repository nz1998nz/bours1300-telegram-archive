+++
title = ""
date = 2026-12-22T20:20:27+00:00
description = "دوروزه ورود پول هوشمند از صف فروش داشته"

[taxonomies]
days = ["2026-12-22"]

[extra]
id = 12106
day = "2026-12-22"
tg_url = "https://t.me/Bours1300/12106"
next_id = 12107
next_title = ""
next_body = "true == function() {\n// =====================================\n// پارامترهای قابل تنظیم\n// =====================================\nvar supportDistance = 0.02; // فاصله حمایت: ۲ درصد\n// =====================================\n// ۱) قدرت خریداران حقیقی\n// =====================================\nvar buyersStronger =\n(ct).BuyCountI &gt; 0 &&\n(ct).SellCountI &gt; 0 &&\n((ct).BuyIVolume / (ct).BuyCountI) &gt;\n((ct).SellIVolume / (ct).SellCountI);\n// =====================================\n// ۲) برتری حجم خرید حقیقی\n// =====================================\nvar buyDominatesSell =\n(ct).BuyIVolume &gt; (ct).SellIVolume;\n// =====================================\n// ۳) حجم معاملات\n// =====================================\nvar volumeOK = (tvol) &gt; (2 / 3) [is5];\n// =====================================\n// ۴) قدرت کندل صعودی\n// =====================================\nvar gapFromLow = (pf) &gt; 1.015 (pmin);\nvar bodyStrength = (pl) &gt; 1.015 (pf);\nvar strongBull = gapFromLow && bodyStrength;\n//…"
prev_id = 12104
prev_title = ""
prev_body = "true == function() {\n// ─── ۱) قدرت خریداران در برابر فروشندگان (میانگین حجم هر معامله‌گر) ───\nvar avgBuyPerTrader = (ct).BuyIVolume / (ct).BuyCountI;\nvar avgSellPerTrader = (ct).SellIVolume / (ct).SellCountI;\nvar buyersStronger = avgBuyPerTrader &gt; avgSellPerTrader;\n// ─── ۲) حجم کل خرید در برابر فروش ───\nvar buyDominatesSell = (ct).BuyIVolume &gt; (ct).SellIVolume;\n// ─── ۳) حجم امروز بیش از دو‌سوم میانگین حجم سه ماهه ───\nvar volumeOK = (tvol) &gt; (2 / 3) [is5];\n// ─── ۴) رشد قیمتی قوی (حداقل ۱.۵٪ در هر پله) ───\nvar gapFromLow = (pf) &gt; 1.015 (pmin); // قیمت باز شدن ≥ ۱.۵٪ بالاتر از کف روز\nvar bodyStrength = (pl) &gt; 1.015 (pf); // قیمت پایانی ≥ ۱.۵٪ بالاتر از باز شدن\nvar strongBull = gapFromLow && bodyStrength;\n// ─── نتیجه نهایی ───\nreturn buyersStronger && buyDominatesSell && volumeOK && strongBull;\n}()"
views = 118
ids = [12106]
+++

> ↩ [true == function { // ─── ۱ قدرت خریداران در برابر فروشندگان میانگین حجم هر معامله‌گر ───…](@/posts/2026-12-22-12104/index.md)

دوروزه ورود پول هوشمند از صف فروش داشته
