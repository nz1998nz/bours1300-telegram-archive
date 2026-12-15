+++
title = ""
date = 2026-12-09T08:19:33+00:00
description = "true == function() { if (![ih] || [ih].length 0.05) return false; var buyPower = ((ct).BuyIVolume / (ct).BuyCountI) / ((ct).SellIVolume / (ct).SellCountI); if (buyPower < 1.5) return false; if…"

[taxonomies]
days = ["2026-12-09"]
tags = ["فیلتر", "کف", "صعودی", "پول_هوشمند", "حمایت"]

[extra]
id = 12083
day = "2026-12-09"
tg_url = "https://t.me/Bours1300/12083"
next_id = 12084
next_title = ""
next_body = "سلام ... لطفا فیلتر رو اصلاح کنید ... تشکر\ntrue == function() { if ((tvol) &lt;= 0 (ct).BuyCountI &lt;= 0 (ct).SellCountI &lt;= 0) return false; var sum = 0; var days = 0; for (var i = 0; i &lt; 30; i++) { if ([ih][i] && [ih][i].QTotTran5J &gt; 0) { sum += [ih][i].QTotTran5J; days++; } } if (days &lt; 15) return false; var avg = sum / days; var buyPower = (ct).BuyIVolume / (ct).BuyCountI; var sellPower = (ct).SellIVolume / (ct).SellCountI; var money = (ct).BuyIVolume - (ct).SellIVolume; return ( (tvol) &gt; 1.5 avg\n&&\nbuyPower &gt;= 1.5 sellPower\n&&\nmoney &gt; 0\n&&\n(pl) &gt; (pc)\n&&\n(pl) &lt; (tmax) ); }();"
prev_id = 12081
prev_title = ""
prev_body = "// اجرای در الگوسهام: algosaham.ir\ntrue == function () {\nvar clients = [ic];\nif (!clients) clients = [];\nfunction getRatio(buyVol, buyCnt, sellVol, sellCnt) {\nif (buyVol == null || buyCnt == null || sellVol == null || sellCnt == null)\nreturn null;\nbuyVol = Number(buyVol);\nbuyCnt = Number(buyCnt);\nsellVol = Number(sellVol);\nsellCnt = Number(sellCnt);\nif (!isFinite(buyVol) || !isFinite(buyCnt) || !isFinite(sellVol) || !isFinite(sellCnt))\nreturn null;\nif (buyCnt 0 ? buy / sell : null;\n}\nvar today = getRatio(\n(ct).BuyIVolume,\n(ct).BuyCountI,\n(ct).SellIVolume,\n(ct).SellCountI\n);\nif (today === null || today 0) {\nsum += r;\ncount++;\nif (r maxRatio)\nmaxRatio = r;\n}\n}\nif (count = 1;\nvar alpha = (0.14 + 0.56 Math.min(1, Math.abs(num) / maxCell)).toFixed(2);\nvar bg = isStrong\n? \"rgba(46,158,100,\" + alpha + \")\"\n: \"rgba(196,83,99,\" + alpha + \")\";\nreturn ' ' + num.toFixed(2) + ' ';\n}\n(cfield0) = formatCell(today);\n(cfield1) = maxRatio 0 ? parseFloat((today / maxRatio).toFixed(2)) + \"x\" :…"
views = 146
ids = [12083]
+++

```
true == function() {
    if (![ih] || [ih].length < 22) return false;
    if ((pl) <= 0 || (pc) <= 0 || (tvol) <= 0) return false;
    if (typeof (ct) == "undefined" || (ct) == null) return false;
    if ((ct).Buy_CountI <= 0 || (ct).Sell_CountI <= 0) return false;
    if ((ct).Sell_I_Volume <= 0) return false;

    var low22 = [ih][0].PriceMin;
    for (var i = 1; i < 22; i++) {
        if ([ih][i].PriceMin < low22) low22 = [ih][i].PriceMin;
    }
    if (low22 <= 0) return false;

    var distance = ((pl) - low22) / low22;
    if (distance < 0 || distance > 0.05) return false;

    var buyPower = ((ct).Buy_I_Volume / (ct).Buy_CountI) /
                   ((ct).Sell_I_Volume / (ct).Sell_CountI);
    if (buyPower < 1.5) return false;

    if ((ct).Buy_I_Volume <= (ct).Sell_I_Volume) return false;

    if ((pl) <= (pc)) return false;

    if ([ih][0].QTotTran5J <= 0) return false;
    if ((tvol) < 1.2 * ([ih][0].QTotTran5J / 5)) return false;

    (cfield0) = "فاصله از کف: " + (distance * 100).toFixed(2) + "%";
    (cfield1) = "قدرت خریدار: " + buyPower.toFixed(2);
    (cfield2) = "ورود پول حقیقی";

    return true;
}();
```

{{ tag(t="فیلتر") }} **شناسایی سهم‌های نزدیک** {{ tag(t="کف") }} **۲۲ روزه و دارای نشانه‌های برگشت** {{ tag(t="صعودی") }} **فیلتر شکار** {{ tag(t="پول_هوشمند") }} **در** {{ tag(t="کف") }} **حمایتی ۲۲ روزه** {{ tag(t="حمایت") }}
