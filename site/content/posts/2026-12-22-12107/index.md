+++
title = ""
date = 2026-12-22T20:23:47+00:00
description = "true == function() { // ===================================== // پارامترهای قابل تنظیم // ===================================== var supportDistance = 0.02; // فاصله حمایت: ۲ درصد //…"

[taxonomies]
days = ["2026-12-22"]

[extra]
id = 12107
day = "2026-12-22"
tg_url = "https://t.me/Bours1300/12107"
next_id = 12108
next_title = ""
next_body = "ادامه فیلتر قبل هستش که نزدیک بودن به حمایت استاتیک و داینامیک را هم بهش اضافه کردم👆"
prev_id = 12106
prev_title = ""
prev_body = "دوروزه ورود پول هوشمند از صف فروش داشته"
views = 122
ids = [12107]
+++

> ↩ [دوروزه ورود پول هوشمند از صف فروش داشته](@/posts/2026-12-22-12106/index.md)

true == function() {  

    // =====================================  
    // پارامترهای قابل تنظیم  
    // =====================================  
    var supportDistance = 0.02; // فاصله حمایت: ۲ درصد  

    // =====================================  
    // ۱) قدرت خریداران حقیقی  
    // =====================================  
    var buyersStronger =  
        (ct).Buy\_CountI &gt; 0 &&  
        (ct).Sell\_CountI &gt; 0 &&  
        ((ct).Buy\_I\_Volume / (ct).Buy\_CountI) &gt;  
        ((ct).Sell\_I\_Volume / (ct).Sell\_CountI);  

    // =====================================  
    // ۲) برتری حجم خرید حقیقی  
    // =====================================  
    var buyDominatesSell =  
        (ct).Buy\_I\_Volume &gt; (ct).Sell\_I\_Volume;  

    // =====================================  
    // ۳) حجم معاملات  
    // =====================================  
    var volumeOK = (tvol) &gt; (2 / 3) \* \[is5\];  

    // =====================================  
    // ۴) قدرت کندل صعودی  
    // =====================================  
    var gapFromLow = (pf) &gt; 1.015 \* (pmin);  

    var bodyStrength = (pl) &gt; 1.015 \* (pf);  

    var strongBull = gapFromLow && bodyStrength;  

    // =====================================  
    // ۵) تابع نزدیکی به حمایت  
    // =====================================  
    function nearSupport(price, support) {  
        return support &gt; 0 &&  
            price &gt;= support \* (1 - supportDistance) &&  
            price &lt;= support \* (1 + supportDistance);  
    }  

    // =====================================  
    // ۶) حمایت استاتیک: کف ۲۰، ۳۰ و ۶۰ روزه  
    // =====================================  
    function lowestLow(period) {  
        var result = 999999999;  

        for (var i = 0; i &lt; period; i++) {  
            result = Math.min(result, \[ih\]\[i\].PriceMin);  
        }  

        return result;  
    }  

    var low20 = lowestLow(20);  
    var low30 = lowestLow(30);  
    var low60 = lowestLow(60);  

    var staticSupport =  
        nearSupport((pl), low20) <span class="spoiler">  
        nearSupport((pl), low30) </span>  
        nearSupport((pl), low60);  

    // =====================================  
    // ۷) حمایت دینامیک: میانگین متحرک ۲۰ روزه  
    // شامل قیمت پایانی امروز و ۱۹ روز قبل  
    // =====================================  
    var ma20 = (pc);  

    for (var i = 0; i &lt; 19; i++) {  
        ma20 += \[ih\]\[i\].PClosing;  
    }  

    ma20 = ma20 / 20;  

    var dynamicSupport = nearSupport((pl), ma20);  

    // =====================================  
    // ۸) تشخیص شکست سقف و پولبک  
    // =====================================  
    function pullback(period) {  

        var found = false;  

        for (var k = 0; k &lt; 60 - period; k++) {  

            var oldResistance = 0;  

            // سقف دوره قبل از روز شکست  
            for (var j = k + 1; j &lt;= k + period; j++) {  

                oldResistance = Math.max(  
                    oldResistance,  
                    \[ih\]\[j\].PriceMax  
                );  
            }  

            // تأیید شکست با قیمت پایانی  
            var breakout =  
                \[ih\]\[k\].PClosing &gt; oldResistance;  

            // بررسی حفظ سطح شکسته‌شده  
            var levelHeld = true;  

            for (var x = 0; x &lt; k; x++) {  

                if (\[ih\]\[x\].PClosing &lt;  
                    oldResistance \* (1 - supportDistance)) {  

                    levelHeld = false;  
                }  
            }  

            // بازگشت قیمت به محدوده مقاومت شکسته‌شده  
            if (  
                breakout &&  
                levelHeld &&  
                nearSupport((pl), oldResistance)  
            ) {  
                found = true;  
            }  
        }  

        return found;  
    }  

    var pullback20 = pullback(20);  
    var pullback30 = pullback(30);  

    // =====================================  
    // ۹) تأیید نهایی حمایت  
    // =====================================  
    var supportOK =  
        staticSupport <span class="spoiler">  
        dynamicSupport </span>  
        pullback20 ||  
        pullback30;  

    // =====================================  
    // ۱۰) خروجی نهایی  
    // =====================================  
    return buyersStronger &&
