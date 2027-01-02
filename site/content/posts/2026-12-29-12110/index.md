+++
title = ""
date = 2026-12-29T10:40:02+00:00
description = "true == function() { try { // ===== تنظیمات ===== var RANGEDAYS = 10; // طول محدوده تجمیع (بدون امروز) var MAXRANGEPCT = 8.0; // حداکثر دامنه محدوده (درصد) var POSMIN = 0.50; // قیمت در نیمه بالایی…"

[taxonomies]
days = ["2026-12-29"]

[extra]
id = 12110
day = "2026-12-29"
tg_url = "https://t.me/Bours1300/12110"
next_id = 12112
next_title = ""
next_body = ""
prev_id = 12109
prev_title = ""
prev_body = "true == function() {\ntry {\nif (![ih] || [ih].length high5) high5 = h;\n}\nif (high5 = (tmax)) return false;\nif ((tval) < 10000000000) return false;\nreturn true;\n} catch (e) {\nreturn false;\n}\n}()\n//درخواستی شکست مقاومت با حجم مشکوک و قدرت خریدار\nمناسب شکار موج صعودی\nBreakout\nشرایط:\n- قیمت پایانی بالاتر از سقف ۵ روز گذشته باشد.\n- حجم معاملات حداقل ۲ برابر میانگین ۱۰ روز گذشته باشد.\n- قیمت پایانی مثبت باشد.\n- قدرت خریدار حقیقی بیشتر از فروشنده باشد.\n- قیمت در محدوده صف خرید قفل نشده باشد.\n- ارزش معاملات بالا باشد."
views = 125
ids = [12110, 12111]
+++

> ↩ [true == function { try { // ===== تنظیمات ===== var RANGEDAYS = 10; // طول محدوده تجمیع…](@/posts/2026-12-29-12110/index.md)

```
true == function() {
    try {
        // ===== تنظیمات =====
        var RANGE_DAYS = 10;          // طول محدوده تجمیع (بدون امروز)
        var MAX_RANGE_PCT = 8.0;     // حداکثر دامنه محدوده (درصد)
        var POS_MIN = 0.50;           // قیمت در نیمه بالایی
        var POS_MAX = 1.05;           // حداکثر کمی بالاتر از سقف
        var RECENT_DAYS = 5;          // روزهای اخیر برای سنجش فشردگی
        var BASE_DAYS = 20;           // روزهای قبل‌تر برای مقایسه
        var MAX_VOLAT_RATIO = 0.85;   // کاهش نوسان
        var MAX_DRY_RATIO = 0.90;     // کاهش عرضه (حجم)
        var REQUIRE_SQUEEZE = false;  // true = شرط کاهش نوسان و حجم فعال شود
        var VOL_AVG_DAYS = 20;
        var MIN_VOL_RATIO = 0.90;     // حجم امروز نسبت به میانگین
        var MIN_BUY_POWER = 1.05;     // قدرت خریدار حقیقی
        var MIN_VALUE = 5000000000;   // حداقل ارزش معاملات (ریال)

        if ((pl) <= 0 || (pc) <= 0 || (pmin) <= 0 || (pmax) <= 0) return false;
        if ((tvol) <= 0 || (tval) < MIN_VALUE) return false;
        if ((pc) <= (py)) return false;

        var hist = [ih];
        if (!hist || !hist.length) return false;

        var bars = [];
        var maxBars = Math.min(hist.length, 60);

        for (var i = maxBars - 1; i >= 0; i--) {
            var x = hist[i];
            if (!x) continue;

            var c = +x.PClosing || +x.PDrCotVal || 0;
            var v = +x.QTotTran5J || 0;
            if (c <= 0 || v <= 0) continue;

            var h = +x.PriceMax || c;
            var l = +x.PriceMin || c;

            if (i === 0 && v === (tvol) && c === (pc) &&
                h === (pmax) && l === (pmin)) continue;

            bars.push({ h: Math.max(h, c), l: Math.min(l, c), c: c, v: v });
        }

        var end = bars.length;
        var needed = Math.max(RANGE_DAYS, VOL_AVG_DAYS,
            REQUIRE_SQUEEZE ? RECENT_DAYS + BASE_DAYS : 0);
        if (end < needed) return false;

        var high10 = 0, low10 = 999999999999;
        for (var r = end - RANGE_DAYS; r < end; r++) {
            if (bars[r].h > high10) high10 = bars[r].h;
            if (bars[r].l < low10) low10 = bars[r].l;
        }
        if (high10 <= low10) return false;

        var rangePct = ((high10 - low10) / low10) * 100;
        if (rangePct > MAX_RANGE_PCT) return false;

        var pos = ((pl) - low10) / (high10 - low10);
        if (pos < POS_MIN || pos > POS_MAX) return false;

        function stats(from, to) {
            var rs = 0, vs = 0;
            for (var k = from; k < to; k++) {
                rs += (bars[k].h - bars[k].l) / bars[k].c;
                vs += bars[k].v;
            }
            return { r: rs / (to - from), v: vs / (to - from) };
        }

        if (REQUIRE_SQUEEZE) {
            var recent = stats(end - RECENT_DAYS, end);
            var base = stats(end - RECENT_DAYS - BASE_DAYS, end - RECENT_DAYS);
            if (recent.r > base.r * MAX_VOLAT_RATIO) return false;
            if (recent.v > base.v * MAX_DRY_RATIO) return false;
        }

        var volRatio = (tvol) / stats(end - VOL_AVG_DAYS, end).v;
        if (volRatio < MIN_VOL_RATIO) return false;

        var buyVol = +(ct).Buy_I_Volume || 0;
        var sellVol = +(ct).Sell_I_Volume || 0;
        var buyCnt = +(ct).Buy_CountI || 0;
        var sellCnt = +(ct).Sell_CountI || 0;
        if (buyVol <= 0 || sellVol <= 0 || buyCnt <= 0 || sellCnt <= 0) return false;

        var buyPower = (buyVol / buyCnt) / (sellVol / sellCnt);
        if (buyPower < MIN_BUY_POWER) return false;

        (cfield0) = "تجمیع قیمت";
        (cfield1) = rangePct.toFixed(1) + "%";
        (cfield2) = (pos * 100).toFixed(0) + "%";
        (cfield3) = volRatio.toFixed(2) + "x";
        (cfield4) = buyPower.toFixed(2);
        (cfield5) = ((tval) / 1000000000).toFixed(1) + "B";

        return true;

    } catch (e) {
        return false;
    }
}()
```

//درخواستی

شرایط:  
\- فاصله سقف و کف ۱۰ روز گذشته محدود باشد.  
\- قیمت نزدیک نیمه بالایی محدوده معاملاتی باشد.  
\- حجم معاملات روز جاری از میانگین کمتر نباشد.  
\- قدرت خریدار حقیقی بالاتر از فروشنده باشد.  
\- ارزش معاملات مناسب باشد.  
\- قیمت پایانی مثبت باشد.
