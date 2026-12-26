+++
title = ""
date = 2026-12-22T11:03:35+00:00
description = "//درخواستی سیگنال خرید و فروش بولینگر مطابق عکس ها"

[taxonomies]
days = ["2026-12-22"]

[extra]
id = 12101
day = "2026-12-22"
tg_url = "https://t.me/Bours1300/12101"
og_image = "02.jpg"
next_id = 12104
next_title = ""
next_body = "true == function() {\n// ─── ۱) قدرت خریداران در برابر فروشندگان (میانگین حجم هر معامله‌گر) ───\nvar avgBuyPerTrader = (ct).BuyIVolume / (ct).BuyCountI;\nvar avgSellPerTrader = (ct).SellIVolume / (ct).SellCountI;\nvar buyersStronger = avgBuyPerTrader &gt; avgSellPerTrader;\n// ─── ۲) حجم کل خرید در برابر فروش ───\nvar buyDominatesSell = (ct).BuyIVolume &gt; (ct).SellIVolume;\n// ─── ۳) حجم امروز بیش از دو‌سوم میانگین حجم سه ماهه ───\nvar volumeOK = (tvol) &gt; (2 / 3) [is5];\n// ─── ۴) رشد قیمتی قوی (حداقل ۱.۵٪ در هر پله) ───\nvar gapFromLow = (pf) &gt; 1.015 (pmin); // قیمت باز شدن ≥ ۱.۵٪ بالاتر از کف روز\nvar bodyStrength = (pl) &gt; 1.015 (pf); // قیمت پایانی ≥ ۱.۵٪ بالاتر از باز شدن\nvar strongBull = gapFromLow && bodyStrength;\n// ─── نتیجه نهایی ───\nreturn buyersStronger && buyDominatesSell && volumeOK && strongBull;\n}()"
prev_id = 12100
prev_title = ""
prev_body = "true == function() {\ntry {\nif (typeof [ih] === 'undefined' || [ih] === null || [ih].length = 150) return false;\nvar sumRecent = 0, cntRecent = 0;\nfor (var i = 1; i 0) {\nsumRecent += [ih][i].QTotTran5J; cntRecent++;\n}\n}\nvar sumBase = 0, cntBase = 0;\nfor (var i = 21; i 0) {\nsumBase += [ih][i].QTotTran5J; cntBase++;\n}\n}\nif (cntRecent === 0 || cntBase === 0) return false;\nvar volMult = (sumRecent / cntRecent) / (sumBase / cntBase);\nif (volMult high60) high60 = [ih][j].PriceMax;\n}\nif ((pmax) high60) high60 = (pmax);\nif (high60 <= 0) return false;\nvar dropPct = ((high60 - curPrice) / high60) 100;\nif (dropPct < 15) return false;\n(cfield0) = \"رشد:\" + growthPct.toFixed(0);\n(cfield1) = \"% | افت:\" + dropPct.toFixed(0) + \"%\";\n(cfield2) = \"قدرت:\" + buyerPower.toFixed(2);\nreturn true;\n} catch (e) {\nreturn false;\n}\n}()\n// درخواستی سهامی که در سه ماهه کمتر از ۱۵۰ درصد رشد کرده و اصلاح کرده و آماده برگشت"
views = 466
ids = [12101, 12102, 12103]
+++

> ↩ [سیگنال خرید و فروش بولینگر .txt](@/posts/2026-12-22-12101/index.md)

//درخواستی سیگنال خرید و فروش بولینگر مطابق عکس ها

📎 سیگنال خرید و فروش بولینگر .txt *(not archived)*

{{ img(src="02.jpg") }}

{{ img(src="03.jpg") }}
