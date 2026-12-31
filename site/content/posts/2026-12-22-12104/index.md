+++
title = ""
date = 2026-12-22T20:20:18+00:00
description = "true == function() { // ─── ۱) قدرت خریداران در برابر فروشندگان (میانگین حجم هر معامله‌گر) ─── var avgBuyPerTrader = (ct).BuyIVolume / (ct).BuyCountI; var avgSellPerTrader = (ct).SellIVolume /…"

[taxonomies]
days = ["2026-12-22"]

[extra]
id = 12104
day = "2026-12-22"
tg_url = "https://t.me/Bours1300/12104"
next_id = 12106
next_title = ""
next_body = "دوروزه ورود پول هوشمند از صف فروش داشته"
prev_id = 12101
prev_title = ""
prev_body = "//درخواستی سیگنال خرید و فروش بولینگر مطابق عکس ها"
views = 155
ids = [12104]
+++

true == function() {  

    // ─── ۱) قدرت خریداران در برابر فروشندگان (میانگین حجم هر معامله‌گر) ───  
    var avgBuyPerTrader  = (ct).Buy\_I\_Volume  / (ct).Buy\_CountI;  
    var avgSellPerTrader = (ct).Sell\_I\_Volume / (ct).Sell\_CountI;  
    var buyersStronger   = avgBuyPerTrader &gt; avgSellPerTrader;  

    // ─── ۲) حجم کل خرید در برابر فروش ───  
    var buyDominatesSell = (ct).Buy\_I\_Volume &gt; (ct).Sell\_I\_Volume;  

    // ─── ۳) حجم امروز بیش از دو‌سوم میانگین حجم سه ماهه ───  
    var volumeOK = (tvol) &gt; (2 / 3) \* \[is5\];  

    // ─── ۴) رشد قیمتی قوی (حداقل ۱.۵٪ در هر پله) ───  
    var gapFromLow   = (pf) &gt; 1.015 \* (pmin);   // قیمت باز شدن ≥ ۱.۵٪ بالاتر از کف روز  
    var bodyStrength = (pl) &gt; 1.015 \* (pf);     // قیمت پایانی ≥ ۱.۵٪ بالاتر از باز شدن  
    var strongBull   = gapFromLow && bodyStrength;  

    // ─── نتیجه نهایی ───  
    return buyersStronger && buyDominatesSell && volumeOK && strongBull;  

}()
