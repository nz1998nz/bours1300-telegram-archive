+++
title = ""
date = 2026-12-05T13:28:31+00:00
description = "// اجرای در الگوسهام: algosaham.ir true == function () { var clients = [ic]; if (!clients) clients = []; function getRatio(buyVol, buyCnt, sellVol, sellCnt) { if (buyVol == null || buyCnt == null ||…"

[taxonomies]
days = ["2026-12-05"]

[extra]
id = 12081
day = "2026-12-05"
tg_url = "https://t.me/Bours1300/12081"
next_id = 12083
next_title = ""
next_body = "true == function() {\nif (![ih] || [ih].length 0.05) return false;\nvar buyPower = ((ct).BuyIVolume / (ct).BuyCountI) /\n((ct).SellIVolume / (ct).SellCountI);\nif (buyPower < 1.5) return false;\nif ((ct).BuyIVolume <= (ct).SellIVolume) return false;\nif ((pl) <= (pc)) return false;\nif ([ih][0].QTotTran5J <= 0) return false;\nif ((tvol) < 1.2 ([ih][0].QTotTran5J / 5)) return false;\n(cfield0) = \"فاصله از کف: \" + (distance 100).toFixed(2) + \"%\";\n(cfield1) = \"قدرت خریدار: \" + buyPower.toFixed(2);\n(cfield2) = \"ورود پول حقیقی\";\nreturn true;\n}();\n#فیلتر شناسایی سهم‌های نزدیک #کف ۲۲ روزه و دارای نشانه‌های برگشت #صعودی فیلتر شکار #پولهوشمند در #کف حمایتی ۲۲ روزه #حمایت"
prev_id = 12080
prev_title = ""
prev_body = "true == function() {\ntry {\nif (typeof [ih] === 'undefined' || [ih].length 0 ? (buyPerCap / sellPerCap) : 0;\nif (perCapRatio 1.5) score += 20;\nif (buyVol sellVol 1.5) score += 15;\nvar volRatio5 = avgVol5 0 ? ((tvol) / avgVol5) : 0;\nvar volRatio20 = avgVol20 0 ? ((tvol) / avgVol20) : 0;\nif (volRatio5 1.5 && volRatio20 1.2) {\nscore += 20;\n}\nvar min60 = (pmin);\nfor (var m = 1; m 0 && [ih][m].PriceMin (pc);\nif ((pl) ma10 && isGreen) {\nscore += 15;\n}\nvar gains = 0, losses = 0;\nfor (var k = 1; k 0) gains += change;\nelse losses += Math.abs(change);\n}\nvar avgGain = gains / 14;\nvar avgLoss = losses / 14;\nvar rs = avgLoss === 0 ? 100 : (avgGain / avgLoss);\nvar rsi = 100 - (100 / (1 + rs));\nif (rsi = 40 && rsi = 70) {\n(cfield0) = \" \" + score + \" \";\n(cfield2) = \" = 2 ? \"#2E7D32\" : \"#F39C12\") + \"'\" + perCapRatio.toFixed(2) + \"x \";\n(cfield3) = volRatio5.toFixed(1) + \"x / \" + volRatio20.toFixed(1) + \"x\";\n(cfield4) = distFromLow.toFixed(1) + \"%\";\n(cfield1) = rsi.toFixed(1);\nreturn true;\n}\nreturn false;…"
views = 247
ids = [12081]
+++

```
// اجرای در الگوسهام: algosaham.ir
true == function () {
    var clients = [ic];
    if (!clients) clients = [];

    function getRatio(buyVol, buyCnt, sellVol, sellCnt) {
        if (buyVol == null || buyCnt == null || sellVol == null || sellCnt == null)
            return null;

        buyVol = Number(buyVol);
        buyCnt = Number(buyCnt);
        sellVol = Number(sellVol);
        sellCnt = Number(sellCnt);

        if (!isFinite(buyVol) || !isFinite(buyCnt) || !isFinite(sellVol) || !isFinite(sellCnt))
            return null;

        if (buyCnt <= 0 || sellCnt <= 0 || sellVol <= 0 || buyVol <= 0)
            return null;

        var buy = buyVol / buyCnt;
        var sell = sellVol / sellCnt;

        return sell > 0 ? buy / sell : null;
    }

    var today = getRatio(
        (ct).Buy_I_Volume,
        (ct).Buy_CountI,
        (ct).Sell_I_Volume,
        (ct).Sell_CountI
    );

    if (today === null || today <= 0)
        return false;

    var past = [];
    var sum = 0;
    var count = 0;
    var maxRatio = today;

    for (var i = 0; i < 9; i++) {
        var r = null;
        if (clients[i]) {
            r = getRatio(
                clients[i].Buy_I_Volume,
                clients[i].Buy_CountI,
                clients[i].Sell_I_Volume,
                clients[i].Sell_CountI
            );
        }

        past[i] = r;

        if (r !== null && r > 0) {
            sum += r;
            count++;
            if (r > maxRatio)
                maxRatio = r;
        }
    }

    if (count < 5)
        return false;

    var avg = sum / count;
    if (avg <= 0)
        return false;

    var maxCell = Math.max.apply(null, [today].concat(past.slice(0, 8).map(function (v) {
        return v || 0;
    })));
    if (maxCell < 1) maxCell = 1;

    function formatCell(val) {
        if (val === null) return "—";
        var num = Number(val.toFixed(2));
        var isStrong = num >= 1;
        var alpha = (0.14 + 0.56 * Math.min(1, Math.abs(num) / maxCell)).toFixed(2);
        var bg = isStrong
            ? "rgba(46,158,100," + alpha + ")"
            : "rgba(196,83,99," + alpha + ")";

        return '<span dir="ltr" style="display:block;' +
            'min-width:52px;padding:7px 4px;border-radius:6px;' +
            'text-align:center;font-weight:bold;background:' +
            bg + ';color:inherit">' + num.toFixed(2) + '</span>';
    }

    (cfield0) = formatCell(today);

    (cfield1) = maxRatio > 0 ? parseFloat((today / maxRatio).toFixed(2)) + "x" : "0x";

    (cfield2) = formatCell(past[0]);
    (cfield3) = formatCell(past[1]);
    (cfield4) = formatCell(past[2]);
    (cfield5) = formatCell(past[3]);
    (cfield6) = formatCell(past[4]);
    (cfield7) = formatCell(past[5]);
    (cfield8) = formatCell(past[6]);
    (cfield9) = formatCell(past[7]);

    return today > 3 * avg;
}();
```

**// درخواستی قدرت خریدار حقیقی امروز بیشتر از ۳ برابر میانگین قدرت خریدار حقیقی  

فقط در سایت الگوی سهام اجرا شود**
