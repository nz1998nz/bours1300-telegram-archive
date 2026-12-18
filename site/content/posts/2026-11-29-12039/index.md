+++
title = ""
date = 2026-11-29T21:05:58+00:00
description = "true == function () { if (![ih] || [ih].length maxPrice) maxPrice = c.PriceMax; if (c.PriceMin 0) minPrice = c.PriceMin; var b = Math.abs(c.PDrCotVal - c.PriceYesterday); sumBody += b; cnt++; } if…"

[taxonomies]
days = ["2026-11-29"]

[extra]
id = 12039
day = "2026-11-29"
tg_url = "https://t.me/Bours1300/12039"
og_image = "5857449623918677651_1363793766_460000915.jpg"
next_id = 12041
next_title = ""
next_body = "true == function() {\nvar validDays = [];\nfor (var i = 0; i 0 && [ih][i].PClosing 0) {\nvalidDays.push([ih][i]);\n}\n}\nif (validDays.length validDays.length) return 0;\nvar sum = 0;\nfor (var i = index; i -100 && currentCCI previousCCI && currentCCI 3) return false;\nif (yesterdayRange 3) return false;\nif (beforeRange 3) return false;\n(cfield0) = \"رنج ۳ روزه مثبت\";\n(cfield1) = todayRange.toFixed(1);\n(cfield2) = yesterdayRange.toFixed(1);\n(cfield3) = beforeRange.toFixed(1);\nreturn true;\n})()\n//درخواستی\ntrue == (function () {\nif (typeof [ih] == 'undefined') return false;\nif ([ih].length 3) return false;\nif (yesterdayRange 3) return false;\nif (beforeRange 3) return false;\n(cfield0) = \"رنج ۳ روزه منفی \";\n(cfield1) = todayRange;\n(cfield2) = yesterdayRange;\n(cfield3) = beforeRange;\nreturn true;\n})()\n//درخواستی\n//درخواستی\n// ===== تنظیمات =====\nvar maxExpireDate = \"05/05/31\"; // آخرین سررسید مجاز\nvar minDistance = -500; // حداقل فاصله از قیمت اعمال\nvar maxDistance = 500; // حداکثر فاصله از قیمت…"
prev_id = 12038
prev_title = ""
prev_body = "Channel name was changed to «📊فیلترهای بورسی🧾»"
views = 105
ids = [12039, 12040]
+++

> ↩ [Photo](@/posts/2026-11-29-12039/index.md)

```
true == function () {

    if (![ih] || [ih].length < 15) return false;

    var rangeLen = 6;
    var maxRangePct = 6.0;
    var volMultiplier = 1.1;

    var maxPrice = 0;
    var minPrice = 999999999;
    var sumBody = 0;
    var cnt = 0;

    for (var i = 0; i < rangeLen && i < [ih].length; i++) {
        var c = [ih][i];
        if (!c || !c.PDrCotVal || c.PDrCotVal <= 0) continue;

        if (c.PriceMax > maxPrice) maxPrice = c.PriceMax;
        if (c.PriceMin < minPrice && c.PriceMin > 0) minPrice = c.PriceMin;

        var b = Math.abs(c.PDrCotVal - c.PriceYesterday);
        sumBody += b;
        cnt++;
    }

    if (cnt < 4 || minPrice <= 0 || maxPrice <= 0) return false;

    var rangeSpread = ((maxPrice - minPrice) / minPrice) * 100;
    if (rangeSpread > maxRangePct) return false;

    var todayBody = Math.abs((pl) - (pf));
    var avgBody = cnt > 0 ? (sumBody / cnt) : 0;

    var isBullish = (pl) > (pf) && (plp) >= 1.2;

    var isSpikeBody = (todayBody >= avgBody * 1.2);

    var isBreakout = (pl) >= maxPrice || (pmax) > maxPrice;

    var upperShadow = (pmax) - (pl);
    var isSmallUpperShadow = (todayBody > 0 && upperShadow <= 0.4 * todayBody);

    var sumVol = 0;
    var vCnt = 0;
    for (var j = 0; j < 20 && j < [ih].length; j++) {
        if ([ih][j] && [ih][j].QTotTran5J > 0) {
            sumVol += [ih][j].QTotTran5J;
            vCnt++;
        }
    }
    var avgVol20 = vCnt > 0 ? (sumVol / vCnt) : 0;
    var isVolumeUp = vCnt >= 5 && ((tvol) >= volMultiplier * avgVol20);

    (cfield0) = Math.round(rangeSpread * 10) / 10;
    (cfield1) = Math.round(maxPrice);
    (cfield2) = Math.round((tvol) / (avgVol20 > 0 ? avgVol20 : 1) * 10) / 10;
    (cfield3) = Math.round(todayBody / (avgBody > 0 ? avgBody : 1) * 10) / 10;
    (cfield4) = Math.round(rangeSpread * 100) / 100;

    return isBullish && isSpikeBody && isBreakout && isSmallUpperShadow && isVolumeUp;
}()
```

{{ img(src="5857449623918677651_1363793766_460000915.jpg") }}
