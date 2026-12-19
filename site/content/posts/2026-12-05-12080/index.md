+++
title = ""
date = 2026-12-05T13:27:37+00:00
description = "true == function() { try { if (typeof [ih] === 'undefined' || [ih].length 0 ? (buyPerCap / sellPerCap) : 0; if (perCapRatio 1.5) score += 20; if (buyVol sellVol 1.5) score += 15; var volRatio5 =…"

[taxonomies]
days = ["2026-12-05"]

[extra]
id = 12080
day = "2026-12-05"
tg_url = "https://t.me/Bours1300/12080"
next_id = 12081
next_title = ""
next_body = "// اجرای در الگوسهام: algosaham.ir\ntrue == function () {\nvar clients = [ic];\nif (!clients) clients = [];\nfunction getRatio(buyVol, buyCnt, sellVol, sellCnt) {\nif (buyVol == null || buyCnt == null || sellVol == null || sellCnt == null)\nreturn null;\nbuyVol = Number(buyVol);\nbuyCnt = Number(buyCnt);\nsellVol = Number(sellVol);\nsellCnt = Number(sellCnt);\nif (!isFinite(buyVol) || !isFinite(buyCnt) || !isFinite(sellVol) || !isFinite(sellCnt))\nreturn null;\nif (buyCnt 0 ? buy / sell : null;\n}\nvar today = getRatio(\n(ct).BuyIVolume,\n(ct).BuyCountI,\n(ct).SellIVolume,\n(ct).SellCountI\n);\nif (today === null || today 0) {\nsum += r;\ncount++;\nif (r maxRatio)\nmaxRatio = r;\n}\n}\nif (count = 1;\nvar alpha = (0.14 + 0.56 Math.min(1, Math.abs(num) / maxCell)).toFixed(2);\nvar bg = isStrong\n? \"rgba(46,158,100,\" + alpha + \")\"\n: \"rgba(196,83,99,\" + alpha + \")\";\nreturn ' ' + num.toFixed(2) + ' ';\n}\n(cfield0) = formatCell(today);\n(cfield1) = maxRatio 0 ? parseFloat((today / maxRatio).toFixed(2)) + \"x\" :…"
prev_id = 12079
prev_title = ""
prev_body = "(function () {\nif (![ih] || [ih].length 0 && [ih][i].PClosing 0)\nvd.push([ih][i]);\n}\nif (vd.length m) m = vd[idx].PriceMax;\n}\nreturn m;\n}\nfunction gMin(st, p) {\nvar m = 1e9;\nvar ap = Math.min(p, vd.length - st - shift);\nfor (var i = 0; i kijun && tenkanPrev <= kijunPrev;\n})();\n//درخواستی من یه فیلتر ایچی میخوام فقط کراس کیجونسن و تنکانسن داشته باشه ."
views = 155
ids = [12080]
+++

```
true == function() {
    try {

        if (typeof [ih] === 'undefined' || [ih].length < 30) return false;
        if ((pl) <= 0) return false;
        if ((tval) < 500000000) return false;
        if ((tno) < 100) return false;  
        if ((tvol) < 1000000) return false;  
        if (typeof (ct) === 'undefined' || !(ct).Buy_CountI || !(ct).Sell_CountI) return false;

        var score = 0;

        var sumVol5 = 0, sumVol20 = 0;
        for (var i = 1; i <= 20; i++) {
            if ([ih][i] && [ih][i].QTotTran5J) {
                if (i <= 5) sumVol5 += [ih][i].QTotTran5J;
                sumVol20 += [ih][i].QTotTran5J;
            }
        }
        var avgVol5 = sumVol5 / 5;
        var avgVol20 = sumVol20 / 20;

        var buyVol = (ct).Buy_I_Volume || 0;
        var sellVol = (ct).Sell_I_Volume || 0;
        var buyCount = (ct).Buy_CountI || 1;
        var sellCount = (ct).Sell_CountI || 1;

        var buyPerCap = buyVol / buyCount;
        var sellPerCap = sellVol / sellCount;
        var perCapRatio = sellPerCap > 0 ? (buyPerCap / sellPerCap) : 0;

        if (perCapRatio > 1.5) score += 20;
        if (buyVol > sellVol * 1.5) score += 15;

        var volRatio5 = avgVol5 > 0 ? ((tvol) / avgVol5) : 0;
        var volRatio20 = avgVol20 > 0 ? ((tvol) / avgVol20) : 0;

        if (volRatio5 > 1.5 && volRatio20 > 1.2) {
            score += 20;
        }

        var min60 = (pmin);
        for (var m = 1; m <= 60; m++) {
            if ([ih][m] && [ih][m].PriceMin > 0 && [ih][m].PriceMin < min60) min60 = [ih][m].PriceMin;
        }
        var distFromLow = (((pl) - min60) / min60) * 100;

        if (distFromLow <= 15) {
            score += 20;
        }

        var sumMA10 = 0;
        for (var j = 1; j <= 10; j++) sumMA10 += [ih][j].PClosing;
        var ma10 = sumMA10 / 10;

        var isGreen = (pl) > (pc);
        if ((pl) > ma10 && isGreen) {
            score += 15;
        }

        var gains = 0, losses = 0;
        for (var k = 1; k <= 14; k++) {
            var currentClose = [ih][k-1].PClosing;
            var prevClose = [ih][k].PClosing;
            var change = currentClose - prevClose;
            if (change > 0) gains += change;
            else losses += Math.abs(change);
        }
        var avgGain = gains / 14;
        var avgLoss = losses / 14;
        var rs = avgLoss === 0 ? 100 : (avgGain / avgLoss);
        var rsi = 100 - (100 / (1 + rs));

        if (rsi >= 40 && rsi <= 70) {
            score += 10;
        }

        if (score >= 70) {
            (cfield0) = "<b>" + score + "</b>";
            (cfield2) = "<b><font color='" + (perCapRatio >= 2 ? "#2E7D32" : "#F39C12") + "'>" + perCapRatio.toFixed(2) + "x</font></b>";
            (cfield3) = volRatio5.toFixed(1) + "x / " + volRatio20.toFixed(1) + "x";
            (cfield4) = distFromLow.toFixed(1) + "%";
            (cfield1) = rsi.toFixed(1);
            return true;
        }

        return false;

    } catch (e) {
        return false;
    }
}()
```

**//درخواستی استراتژی فیلتر شناسایی سهام نزدیک حمایت معتبر تشخیص نشانه‌های اولیه برگشت روند ، بررسی قدرت خریدار حقیقی ، بررسی حجم نسبت به میانگین ۵ و ۲۰ روزه.  بررسی RSI، روند قیمت، شکست مقاومت و پولبک ، خروجی محدود ، امتیاز هر نماد از ۱۰۰ محاسبه شود**
