+++
title = ""
date = 2026-12-20T09:12:20+00:00
description = "// ===== CONFIG ===== var LOOKBACK = 20; var RESISTLOOKBACK = 20; // سقف ۲۰ روز اخیر var BREAKOUTTOL = 0.005; // ۰.۵٪ بالاتر از مقاومت var BREAKOUTVOL = 1.5; // حجم ≥ ۱.۵ برابر میانگین var SMATOL =…"

[taxonomies]
days = ["2026-12-20"]

[extra]
id = 12098
day = "2026-12-20"
tg_url = "https://t.me/Bours1300/12098"
next_id = 12099
next_title = ""
next_body = "//درخواستی البته با کمی تغییر ، تنظیمات ابتدا فیلتر\n1. قیمت آخرین معامله نزدیک کف مجاز روزانه باشد.\n2. حجم معاملات حداقل ۲ برابر میانگین حجم ماه باشد.\n3. قدرت خریدار حقیقی حداقل ۲ برابر قدرت فروشنده باشد.\n4. سرانه خرید حقیقی به‌طور محسوسی بیشتر از سرانه فروش باشد.\n5. تعداد خریداران حقیقی بیشتر از فروشندگان باشد.\n6. حجم صف فروش در حال کاهش باشد.\n7. معاملات درشت خرید حقیقی ثبت شده باشد.\n8. سهم در محدوده حمایت معتبر قرار داشته باشد.\n9. نشانه‌های خروج از صف فروش و افزایش تقاضا وجود داشته باشد.\n10. ارزش معاملات نسبت به روزهای گذشته افزایش داشته باشد.\nدو مرحله‌ای طراحی بشه\nمرحله اول: شناسایی سهم‌های دارای صف فروش سنگین با افزایش حجم معاملات.\nمرحله دوم: شناسایی سهم‌هایی که صف فروششان در حال جمع شدن است و قدرت خریدار به‌سرعت افزایش پیدا می‌کند.\nفیلتر طوری نباشه که فقط سهم‌های صف فروش را نشان دهد؛ سهمی که صفش جمع شده و در حال تغییر روند است،"
prev_id = 12097
prev_title = ""
prev_body = "true == function() {\ntry {\nvar arr = [ih];\nif (!arr || arr.length 0) {\nsumVol += arr[i].QTotTran5J;\ncnt++;\n}\n}\nif (cnt < 5) return false;\nvar avgVol = sumVol / cnt;\nif (avgVol <= 0) return false;\nvar volRatio = (tvol) / avgVol;\nif (volRatio < 2) return false;\n(cfield0) = volRatio.toFixed(2) + \"x\";\nreturn true;\n} catch(e) {\nreturn false;\n}\n}()\n//درخواستی سهامی که الآن صف فروش هستند و حجم معاملات بیشتر از دو برابر میانگین ماه"
views = 124
ids = [12098]
+++

```
// ===== CONFIG =====
var LOOKBACK         = 20;
var RESIST_LOOKBACK  = 20;      // سقف ۲۰ روز اخیر
var BREAKOUT_TOL     = 0.005;   // ۰.۵٪ بالاتر از مقاومت
var BREAKOUT_VOL     = 1.5;     // حجم ≥ ۱.۵ برابر میانگین
var SMA_TOL          = 1.005;   // قیمت ≥ SMA20 × 1.005
var SLOPE_MIN        = 0.3;     // شیب SMA20 ≥ ۰.۳٪
var NEG_LOOKBACK     = 10;      // ۱۰ روز اخیر
var NEG_VOL_MULT     = 1.5;     // حجم > ۱.۵ برابر میانگین
var NEG_MIN_DAYS     = 2;       // حداقل ۲ روز منفی با حجم بالا

true == function () {
    if (![ih] || [ih].length < LOOKBACK + 2) return false;
    if (!(ct)) return false;

    var lastPrice = (pl) * 1;
    var todayVol  = (tvol) * 1;
    var todayVal  = (tval) * 1;

    if (lastPrice <= 0 || todayVol <= 0 || todayVal <= 0) return false;

    var sumVol20 = 0, sumClose20 = 0, validDays = 0, validClose = 0;
    var maxResist = 0;
    var sumClosePast = 0, validClosePast = 0;

    for (var i = 0; i < LOOKBACK; i++) {
        var d = [ih][i];
        if (!d) continue;

        var dVol   = d.QTotTran5J * 1;
        var dClose = d.PClosing * 1;
        var dHigh  = d.PriceMax * 1;

        if (dVol > 0)   { sumVol20 += dVol; validDays++; }
        if (dClose > 0) { sumClose20 += dClose; validClose++; }

        if (i >= 1 && i <= RESIST_LOOKBACK && dHigh > maxResist) {
            maxResist = dHigh;
        }

        if (i >= 5 && i < 5 + LOOKBACK && dClose > 0) {
            sumClosePast += dClose;
            validClosePast++;
        }
    }

    if (validDays < 10 || validClose < 10 || sumVol20 <= 0) return false;

    var avgVol   = sumVol20 / validDays;
    var sma20    = sumClose20 / validClose;
    var volRatio = todayVol / avgVol;

    var staticBreak =
        (maxResist > 0) &&
        (lastPrice > maxResist * (1 + BREAKOUT_TOL)) &&
        (volRatio >= BREAKOUT_VOL);

    var smaSlopePct = 0;
    if (validClosePast >= 10 && sma20 > 0) {
        var smaPast = sumClosePast / validClosePast;
        if (smaPast > 0) {
            smaSlopePct = ((sma20 - smaPast) / smaPast) * 100;
        }
    }

    var trendBreak =
        (lastPrice > sma20 * SMA_TOL) &&
        (smaSlopePct >= SLOPE_MIN) &&
        (volRatio >= BREAKOUT_VOL);

    var breakout = staticBreak || trendBreak;
    var negVolDays = 0;

    for (var nv = 1; nv <= NEG_LOOKBACK; nv++) {
        if ([ih].length <= nv + 1) break;
        var dn     = [ih][nv];
        var dnPrev = [ih][nv + 1];
        if (!dn || !dnPrev) continue;

        var cN = dn.PClosing * 1;
        var cP = dnPrev.PClosing * 1;
        var vN = dn.QTotTran5J * 1;

        if (cN > 0 && cP > 0 && vN > 0 && cN < cP) {
            if (vN > avgVol * NEG_VOL_MULT) negVolDays++;
        }
    }

    var negVolEating = (negVolDays >= NEG_MIN_DAYS);
    if (!breakout) return false;
    if (!negVolEating) return false;
    var parts = [];
    if (staticBreak) parts.push("شکست مقاومت");
    if (trendBreak)  parts.push("شکست خط روند");
    parts.push("جذب منفی×" + negVolDays);
    var distResistPct = 0;
    if (maxResist > 0) {
        distResistPct = ((lastPrice - maxResist) / maxResist) * 100;
    }
    (cfield0) = '<div style="background-color:#065F46;color:#FFFFFF;padding:4px 6px;text-align:center;font-weight:bold;border-radius:4px;font-size:11px;">' + parts.join(" | ") + '</div>';
    (cfield1) = volRatio.toFixed(2) + "x";
    (cfield2) = distResistPct.toFixed(1) + "%";

    return true;
}();
```

//درخواستی شکست خط روند یا مقاومت استاتیک همراه با حجم  وحجم مشکوک خوردن تو منفی ها طی ۱۰ روز اخیر
