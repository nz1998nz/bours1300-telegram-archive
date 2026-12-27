+++
title = ""
date = 2026-12-26T20:25:25+00:00
description = "true == function() { try { if (![ih] || [ih].length high5) high5 = h; } if (high5 = (tmax)) return false; if ((tval) < 10000000000) return false; return true; } catch (e) { return false; } }()…"

[taxonomies]
days = ["2026-12-26"]

[extra]
id = 12109
day = "2026-12-26"
tg_url = "https://t.me/Bours1300/12109"
prev_id = 12108
prev_title = ""
prev_body = "ادامه فیلتر قبل هستش که نزدیک بودن به حمایت استاتیک و داینامیک را هم بهش اضافه کردم👆"
views = 47
ids = [12109]
+++

```
true == function() {
    try {
        if (![ih] || [ih].length < 12) return false;
        if ((pl) <= 0 || (pc) <= 0 || (pmin) <= 0 || (pmax) <= 0 || (tvol) <= 0 || (tval) <= 0) return false;
        if (typeof (ct) === 'undefined' || !(ct)) return false;

        var high5 = 0;
        for (var i = 1; i <= 5; i++) {
            var h = ([ih][i].PriceMax) || 0;
            if (h > high5) high5 = h;
        }
        if (high5 <= 0) return false;
        if ((pc) <= high5) return false;

        var sumVol10 = 0;
        for (var j = 1; j <= 10; j++) {
            sumVol10 += ([ih][j].QTotTran5J) || 0;
        }
        var avgVol10 = sumVol10 / 10;
        if (avgVol10 <= 0) return false;
        if ((tvol) < avgVol10 * 2) return false;

        if (typeof (plp) !== 'undefined' && isFinite(plp) && Number(plp) <= 0) return false;

        var buyCnt = ((ct).Buy_CountI) || 0;
        var sellCnt = ((ct).Sell_CountI) || 0;
        var buyVol = ((ct).Buy_I_Volume) || 0;
        var sellVol = ((ct).Sell_I_Volume) || 0;
        if (buyCnt <= 0 || sellCnt <= 0 || sellVol <= 0) return false;
        if ((buyVol / buyCnt) <= (sellVol / sellCnt)) return false;

        if ((pl) >= (tmax)) return false;

        if ((tval) < 10000000000) return false;

        return true;
    } catch (e) {
        return false;
    }
}()
```

//درخواستی **شکست مقاومت با حجم مشکوک و قدرت خریدار**  

مناسب شکار موج صعودی  
Breakout  
شرایط:  
\- قیمت پایانی بالاتر از سقف ۵ روز گذشته باشد.  
\- حجم معاملات حداقل ۲ برابر میانگین ۱۰ روز گذشته باشد.  
\- قیمت پایانی مثبت باشد.  
\- قدرت خریدار حقیقی بیشتر از فروشنده باشد.  
\- قیمت در محدوده صف خرید قفل نشده باشد.  
\- ارزش معاملات بالا باشد.
