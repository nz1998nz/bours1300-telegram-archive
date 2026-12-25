+++
title = ""
date = 2026-12-17T19:40:44+00:00
description = "true == function() { try { var arr = [ih]; if (!arr || arr.length 0) { sumVol += arr[i].QTotTran5J; cnt++; } } if (cnt < 5) return false; var avgVol = sumVol / cnt; if (avgVol <= 0) return false; var…"

[taxonomies]
days = ["2026-12-17"]

[extra]
id = 12097
day = "2026-12-17"
tg_url = "https://t.me/Bours1300/12097"
next_id = 12098
next_title = ""
next_body = "// ===== CONFIG =====\nvar LOOKBACK = 20;\nvar RESISTLOOKBACK = 20; // سقف ۲۰ روز اخیر\nvar BREAKOUTTOL = 0.005; // ۰.۵٪ بالاتر از مقاومت\nvar BREAKOUTVOL = 1.5; // حجم ≥ ۱.۵ برابر میانگین\nvar SMATOL = 1.005; // قیمت ≥ SMA20 × 1.005\nvar SLOPEMIN = 0.3; // شیب SMA20 ≥ ۰.۳٪\nvar NEGLOOKBACK = 10; // ۱۰ روز اخیر\nvar NEGVOLMULT = 1.5; // حجم ۱.۵ برابر میانگین\nvar NEGMINDAYS = 2; // حداقل ۲ روز منفی با حجم بالا\ntrue == function () {\nif (![ih] || [ih].length 0) { sumVol20 += dVol; validDays++; }\nif (dClose 0) { sumClose20 += dClose; validClose++; }\nif (i = 1 && i maxResist) {\nmaxResist = dHigh;\n}\nif (i = 5 && i 0) {\nsumClosePast += dClose;\nvalidClosePast++;\n}\n}\nif (validDays 0) &&\n(lastPrice maxResist (1 + BREAKOUTTOL)) &&\n(volRatio = BREAKOUTVOL);\nvar smaSlopePct = 0;\nif (validClosePast = 10 && sma20 0) {\nvar smaPast = sumClosePast / validClosePast;\nif (smaPast 0) {\nsmaSlopePct = ((sma20 - smaPast) / smaPast) 100;\n}\n}\nvar trendBreak =\n(lastPrice sma20 SMATOL) &&\n(smaSlopePct = SLOPEMIN)…"
prev_id = 12094
prev_title = ""
prev_body = "//خط روند نزولی\nبا قابلیت تنظیم شکست خط ، آستانه شکست یا هردو،\nهمزمان با واگرایی RSI\nMAXDISTLOW: 40,\nاگر فاصله از کف ۶۰ روزه رو تغییر دهید سهام بیشتری نمایش داده می‌شود.\nبرای ترسیم خط هیچ آموزش خاصی لازم نیست کافیست کندل ها که فیلتر به شما می‌دهد را به هم متصل کنید،\nمثلاً حسیر که تصویر فرستادم فیلتر نوشته\n۳ - ۱۹ یعنی خط کندل ۳ روز قبل را به کندل ۱۹ روز قبل متصل کنید"
views = 118
ids = [12097]
+++

```
true == function() {
    try {
        var arr = [ih];

        if (!arr || arr.length < 20) return false;

        if ((pl) <= 0 || (pmin) <= 0 || (tvol) <= 0)
            return false;

        if ((pl) != (pmin)) return false;
        if ((tmin) != (pmin)) return false;
        if ((qo1) <= 0) return false;

        var sumVol = 0;
        var cnt = 0;

        for (var i = 0; i < 20; i++) {
            if (arr[i] && arr[i].QTotTran5J > 0) {
                sumVol += arr[i].QTotTran5J;
                cnt++;
            }
        }

        if (cnt < 5) return false;

        var avgVol = sumVol / cnt;
        if (avgVol <= 0) return false;

        var volRatio = (tvol) / avgVol;

        if (volRatio < 2) return false;

        (cfield0) = volRatio.toFixed(2) + "x";

        return true;

    } catch(e) {
        return false;
    }
}()
```

**//درخواستی سهامی که الآن صف فروش هستند و حجم معاملات بیشتر از دو برابر میانگین ماه**
