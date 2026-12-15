+++
title = ""
date = 2026-12-03T09:14:55+00:00
description = "(function () { if (![ih] || [ih].length 0 && [ih][i].PClosing 0) vd.push([ih][i]); } if (vd.length m) m = vd[idx].PriceMax; } return m; } function gMin(st, p) { var m = 1e9; var ap = Math.min(p,…"

[taxonomies]
days = ["2026-12-03"]

[extra]
id = 12079
day = "2026-12-03"
tg_url = "https://t.me/Bours1300/12079"
next_id = 12080
next_title = ""
next_body = "true == function() {\ntry {\nif (typeof [ih] === 'undefined' || [ih].length 0 ? (buyPerCap / sellPerCap) : 0;\nif (perCapRatio 1.5) score += 20;\nif (buyVol sellVol 1.5) score += 15;\nvar volRatio5 = avgVol5 0 ? ((tvol) / avgVol5) : 0;\nvar volRatio20 = avgVol20 0 ? ((tvol) / avgVol20) : 0;\nif (volRatio5 1.5 && volRatio20 1.2) {\nscore += 20;\n}\nvar min60 = (pmin);\nfor (var m = 1; m 0 && [ih][m].PriceMin (pc);\nif ((pl) ma10 && isGreen) {\nscore += 15;\n}\nvar gains = 0, losses = 0;\nfor (var k = 1; k 0) gains += change;\nelse losses += Math.abs(change);\n}\nvar avgGain = gains / 14;\nvar avgLoss = losses / 14;\nvar rs = avgLoss === 0 ? 100 : (avgGain / avgLoss);\nvar rsi = 100 - (100 / (1 + rs));\nif (rsi = 40 && rsi = 70) {\n(cfield0) = \" \" + score + \" \";\n(cfield2) = \" = 2 ? \"#2E7D32\" : \"#F39C12\") + \"'\" + perCapRatio.toFixed(2) + \"x \";\n(cfield3) = volRatio5.toFixed(1) + \"x / \" + volRatio20.toFixed(1) + \"x\";\n(cfield4) = distFromLow.toFixed(1) + \"%\";\n(cfield1) = rsi.toFixed(1);\nreturn true;\n}\nreturn false;…"
prev_id = 12078
prev_title = ""
prev_body = "#FVG"
views = 187
ids = [12079]
+++

```
(function () {

    if (![ih] || [ih].length < 27) return false;

    var vd = [];

    for (var i = 0; i < [ih].length; i++) {
        if ([ih][i].QTotTran5J > 0 && [ih][i].PClosing > 0)
            vd.push([ih][i]);
    }

    if (vd.length < 27) return false;

    var shift = (vd[0].PClosing === (pc) && vd[0].ZTotTran === (tno)) ? 1 : 0;

    function gMax(st, p) {
        var m = -1e9;
        var ap = Math.min(p, vd.length - st - shift);

        for (var i = 0; i < ap; i++) {
            var idx = st + i + shift;
            if (vd[idx].PriceMax > m) m = vd[idx].PriceMax;
        }
        return m;
    }

    function gMin(st, p) {
        var m = 1e9;
        var ap = Math.min(p, vd.length - st - shift);

        for (var i = 0; i < ap; i++) {
            var idx = st + i + shift;
            if (vd[idx].PriceMin < m) m = vd[idx].PriceMin;
        }
        return m;
    }

    var tenkan = (gMax(0, 9) + gMin(0, 9)) / 2;
    var kijun = (gMax(0, 26) + gMin(0, 26)) / 2;

    var tenkanPrev = (gMax(1, 9) + gMin(1, 9)) / 2;
    var kijunPrev = (gMax(1, 26) + gMin(1, 26)) / 2;

    return tenkan > kijun && tenkanPrev <= kijunPrev;

})();
```

//**درخواستی من یه فیلتر ایچی میخوام فقط کراس کیجونسن و تنکانسن داشته باشه .**
