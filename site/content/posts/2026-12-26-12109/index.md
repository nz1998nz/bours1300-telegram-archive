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
next_id = 12110
next_title = ""
next_body = "true == function() {\ntry {\n// ===== تنظیمات =====\nvar RANGEDAYS = 10; // طول محدوده تجمیع (بدون امروز)\nvar MAXRANGEPCT = 8.0; // حداکثر دامنه محدوده (درصد)\nvar POSMIN = 0.50; // قیمت در نیمه بالایی\nvar POSMAX = 1.05; // حداکثر کمی بالاتر از سقف\nvar RECENTDAYS = 5; // روزهای اخیر برای سنجش فشردگی\nvar BASEDAYS = 20; // روزهای قبل‌تر برای مقایسه\nvar MAXVOLATRATIO = 0.85; // کاهش نوسان\nvar MAXDRYRATIO = 0.90; // کاهش عرضه (حجم)\nvar REQUIRESQUEEZE = false; // true = شرط کاهش نوسان و حجم فعال شود\nvar VOLAVGDAYS = 20;\nvar MINVOLRATIO = 0.90; // حجم امروز نسبت به میانگین\nvar MINBUYPOWER = 1.05; // قدرت خریدار حقیقی\nvar MINVALUE = 5000000000; // حداقل ارزش معاملات (ریال)\nif ((pl) = 0; i--) {\nvar x = hist[i];\nif (!x) continue;\nvar c = +x.PClosing || +x.PDrCotVal || 0;\nvar v = +x.QTotTran5J || 0;\nif (c high10) high10 = bars[r].h;\nif (bars[r].l MAXRANGEPCT) return false;\nvar pos = ((pl) - low10) / (high10 - low10);\nif (pos POSMAX) return false;\nfunction stats(from, to) {\nvar rs = 0, vs = 0;\nfor…"
prev_id = 12108
prev_title = ""
prev_body = "ادامه فیلتر قبل هستش که نزدیک بودن به حمایت استاتیک و داینامیک را هم بهش اضافه کردم👆"
views = 153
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
