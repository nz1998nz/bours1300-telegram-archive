+++
title = ""
date = 2026-11-29T21:06:53+00:00
description = "true == function() { var validDays = []; for (var i = 0; i 0 && [ih][i].PClosing 0) { validDays.push([ih][i]); } } if (validDays.length validDays.length) return 0; var sum = 0; for (var i = index; i…"

[taxonomies]
days = ["2026-11-29"]

[extra]
id = 12041
day = "2026-11-29"
tg_url = "https://t.me/Bours1300/12041"
next_id = 12054
next_title = ""
next_body = "// 1️⃣ رشد با حجم مشکوک (تأییدشده)\nvolumecondition = (tvol) &gt; 2 [is5] // حجم معاملات &gt; 2x میانگین حجم 3 ماه\n// 2️⃣ شکست مقاومت کوتاه‌مدت\nresistance = Math.max([ih][0].PriceMax, [ih][1].PriceMax, [ih][2].PriceMax, [ih][3].PriceMax, [ih][4].PriceMax)\nbreakoutcondition = (pmax) &gt; resistance\n// 3️⃣ الگوی کندلی صعودی (ماروبوزو/انگلفینگ)\nbodysize = Math.abs((pc) - (pf))\ntotalrange = (pmax) - (pmin)\nmarubozu = ((pc) &gt; (pf)) && ((bodysize / totalrange) &gt; 0.8) // بدنه &gt; 80% کندل\nbullishengulfing = ((pc) &gt; (pf)) && ([ih][0].PClosing &lt; [ih][0].PriceFirst) && ((pf) &lt; [ih][0].PClosing) && ((pc) &gt; [ih][0].PriceFirst)\ncandlecondition = marubozu || bullishengulfing\n// 4️⃣ تقاطع میانگین متحرک (EMA)\nemashort = ((pc) 2 + [ih][0].PClosing 1.8 + [ih][1].PClosing 1.6 + [ih][2].PClosing 1.4 + [ih][3].PClosing 1.2) / 7.8\nemalong = ((pc) + [ih][0].PClosing + [ih][1].PClosing + [ih][2].PClosing + [ih][3].PClosing + [ih][4].PClosing) / 6\nemacross = emashort &gt; emalong &&…"
prev_id = 12039
prev_title = ""
prev_body = "true == function () {\nif (![ih] || [ih].length maxPrice) maxPrice = c.PriceMax;\nif (c.PriceMin 0) minPrice = c.PriceMin;\nvar b = Math.abs(c.PDrCotVal - c.PriceYesterday);\nsumBody += b;\ncnt++;\n}\nif (cnt maxRangePct) return false;\nvar todayBody = Math.abs((pl) - (pf));\nvar avgBody = cnt 0 ? (sumBody / cnt) : 0;\nvar isBullish = (pl) (pf) && (plp) = 1.2;\nvar isSpikeBody = (todayBody = avgBody 1.2);\nvar isBreakout = (pl) = maxPrice || (pmax) maxPrice;\nvar upperShadow = (pmax) - (pl);\nvar isSmallUpperShadow = (todayBody 0 && upperShadow 0) {\nsumVol += [ih][j].QTotTran5J;\nvCnt++;\n}\n}\nvar avgVol20 = vCnt 0 ? (sumVol / vCnt) : 0;\nvar isVolumeUp = vCnt = 5 && ((tvol) = volMultiplier avgVol20);\n(cfield0) = Math.round(rangeSpread 10) / 10;\n(cfield1) = Math.round(maxPrice);\n(cfield2) = Math.round((tvol) / (avgVol20 0 ? avgVol20 : 1) 10) / 10;\n(cfield3) = Math.round(todayBody / (avgBody 0 ? avgBody : 1) 10) / 10;\n(cfield4) = Math.round(rangeSpread 100) / 100;\nreturn isBullish && isSpikeBody &&…"
views = 73
ids = [12041, 12042, 12043, 12044, 12045, 12046, 12047, 12048, 12049, 12050, 12051, 12052, 12053]
+++

```
true == function() {

    var validDays = [];
    for (var i = 0; i < [ih].length; i++) {
        if ([ih][i] && [ih][i].QTotTran5J > 0 && [ih][i].PClosing > 0) {
            validDays.push([ih][i]);
        }
    }

    if (validDays.length < 22) return false;

    function calculateCCI(index) {
        if (index + 20 > validDays.length) return 0;

        var sum = 0;
        for (var i = index; i < index + 20; i++) {
            var typical = (validDays[i].PriceMin + validDays[i].PriceMax + validDays[i].PClosing) / 3;
            sum += typical;
        }
        var sma = sum / 20;

        var meanDeviation = 0;
        for (var i = index; i < index + 20; i++) {
            var typical = (validDays[i].PriceMin + validDays[i].PriceMax + validDays[i].PClosing) / 3;
            meanDeviation += Math.abs(typical - sma);
        }
        meanDeviation = meanDeviation / 20;

        if (meanDeviation === 0) return 0;

        var currentTypical = (validDays[index].PriceMin + validDays[index].PriceMax + validDays[index].PClosing) / 3;
        return (currentTypical - sma) / (0.015 * meanDeviation);
    }

    var currentCCI = calculateCCI(0);
    var previousCCI = calculateCCI(1);

    (cfield0) = currentCCI.toFixed(2);
    (cfield1) = previousCCI.toFixed(2);

    if (previousCCI < -100 && currentCCI > -100 && currentCCI > previousCCI && currentCCI < 0) {
        return true;
    } else {
        return false;
    }
}();
```

//درخواستی cci

//تقریباً اردر بلاک

```
true == (function () {
    if (typeof [ih] == 'undefined') return false;
    if ([ih].length < 2) return false;
    if (![ih][0] || ![ih][1]) return false;

    var todayLast = (pl) || 0;
    var todayHigh = (pmax) || 0;
    var todayLow  = (pmin) || 0;

    var d1 = [ih][0];
    var yesterdayHigh = (d1.PriceMax) || 0;
    var yesterdayLow  = (d1.PriceMin) || 0;
    var yesterdayLast = (d1.PDrCotVal) || 0;

    var d2 = [ih][1];
    var beforeHigh = (d2.PriceMax) || 0;
    var beforeLow  = (d2.PriceMin) || 0;
    var beforeLast = (d2.PDrCotVal) || 0;

    if (todayLast <= 0 || todayHigh <= 0 || todayLow <= 0) return false;
    if (yesterdayLast <= 0 || yesterdayHigh <= 0 || yesterdayLow <= 0) return false;
    if (beforeLast <= 0 || beforeHigh <= 0 || beforeLow <= 0) return false;

    if (todayLast != todayHigh) return false;
    if (yesterdayLast != yesterdayHigh) return false;
    if (beforeLast != beforeHigh) return false;

    if (todayLow == todayHigh) return false;
    if (yesterdayLow == yesterdayHigh) return false;
    if (beforeLow == beforeHigh) return false;

    var todayRange = ((todayHigh - todayLow) / todayHigh) * 100;
    var yesterdayRange = ((yesterdayHigh - yesterdayLow) / yesterdayHigh) * 100;
    var beforeRange = ((beforeHigh - beforeLow) / beforeHigh) * 100;

    if (todayRange > 3) return false;
    if (yesterdayRange > 3) return false;
    if (beforeRange > 3) return false;

    (cfield0) = "رنج ۳ روزه مثبت";
    (cfield1) = todayRange.toFixed(1);
    (cfield2) = yesterdayRange.toFixed(1);
    (cfield3) = beforeRange.toFixed(1);

    return true;
})()
```

//درخواستی

```
true == (function () {
    if (typeof [ih] == 'undefined') return false;
    if ([ih].length < 2) return false;
    if (![ih][0] || ![ih][1]) return false;

    var todayLast = (pl) || 0;
    var todayHigh = (pmax) || 0;
    var todayLow  = (pmin) || 0;

    var d1 = [ih][0];
    var yesterdayHigh = (d1.PriceMax) || 0;
    var yesterdayLow  = (d1.PriceMin) || 0;
    var yesterdayLast = (d1.PDrCotVal) || 0;

    var d2 = [ih][1];
    var beforeHigh = (d2.PriceMax) || 0;
    var beforeLow  = (d2.PriceMin) || 0;
    var beforeLast = (d2.PDrCotVal) || 0;

    if (todayLast <= 0 || todayHigh <= 0 || todayLow <= 0) return false;
    if (yesterdayLast <= 0 || yesterdayHigh <= 0 || yesterdayLow <= 0) return false;
    if (beforeLast <= 0 || beforeHigh <= 0 || beforeLow <= 0) return false;

    if (todayLast != todayLow) return false;
    if (yesterdayLast != yesterdayLow) return false;
    if (beforeLast != beforeLow) return false;

    if (todayLow == todayHigh) return false;
    if (yesterdayLow == yesterdayHigh) return false;
    if (beforeLow == beforeHigh) return false;

    var todayRange = ((todayHigh - todayLow) / todayLow) * 100;
    var yesterdayRange = ((yesterdayHigh - yesterdayLow) / yesterdayLow) * 100;
    var beforeRange = ((beforeHigh - beforeLow) / beforeLow) * 100;

    if (todayRange > 3) return false;
    if (yesterdayRange > 3) return false;
    if (beforeRange > 3) return false;

    (cfield0) = "رنج ۳ روزه منفی ";
    (cfield1) = todayRange;
    (cfield2) = yesterdayRange;
    (cfield3) = beforeRange;

    return true;
})()
```

//درخواستی

//درخواستی

```
// ===== تنظیمات =====
var maxExpireDate = "05/05/31"; // آخرین سررسید مجاز
var minDistance = -500;           // حداقل فاصله از قیمت اعمال
var maxDistance = 500;            // حداکثر فاصله از قیمت اعمال
// ===================

sessionStorage.setItem((l18), (pl));

var symbol = (l30);

var strikePrice = parseInt(symbol.substring(symbol.indexOf("-") + 1, symbol.lastIndexOf("-")));

var underlyingName = symbol.substring(symbol.indexOf("ف ") + 2, symbol.indexOf("-"));

if ((l18).indexOf('ض') == 0) {
    underlyingName = symbol.substring(symbol.indexOf("خ ") + 2, symbol.indexOf("-"));
}

var expireDate = (l30).substring((l30).length - 8, (l30).length);

var underlyingPrice = parseInt(sessionStorage.getItem(underlyingName));

var distancePercent = ((underlyingPrice - strikePrice) / strikePrice) * 100;

var status = '';
if (distancePercent > 2) status = 'ITM (در سود)';
if (distancePercent < -2) status = 'OTM (در زیان)';
if (distancePercent >= -2 && distancePercent <= 2) status = 'ATM (حوالی قیمت)';

var yesterdayVolume = 0;
if ([ih].length > 1 && [ih][0] && [ih][0].QTotTran5J > 0) {
    yesterdayVolume = [ih][0].QTotTran5J;
}
var condVolumeDouble = yesterdayVolume > 0 && (tvol) > 2 * yesterdayVolume;

true == function () {

    if (
        expireDate <= maxExpireDate &&
        distancePercent >= minDistance &&
        distancePercent <= maxDistance &&
        condVolumeDouble
    ) {

        (cfield0) = "فاصله: " + distancePercent.toFixed(1) + "%";
        (cfield1) = "اعمال: " + strikePrice;
        (cfield2) = "پایه: " + underlyingPrice;
        (cfield3) = status;
        (cfield4) = "سررسید: " + expireDate;

        return true;
    }

    return false;
}();
```

//آپشن

//درخواستی پولبک به ابر سبز

```
(function () {
    var validHistory = [];
    for (var k = [ih].length - 1; k >= 0; k--) {
        if ([ih][k].QTotTran5J > 0 && [ih][k].PClosing > 0) {
            validHistory.push([ih][k]);
        }
    }

    var count = validHistory.length;
    var lastIndex = count - 1;
    if (count < 40) return false;
    if ((pl) < (py)) return false;

    var rsiPeriod = 14;
    var gains = [];
    var losses = [];

    for (var i = 1; i < count; i++) {
        var diff = validHistory[i].PClosing - validHistory[i - 1].PClosing;
        gains.push(diff > 0 ? diff : 0);
        losses.push(diff < 0 ? -diff : 0);
    }

    var avgGain = 0;
    var avgLoss = 0;
    for (var g = 0; g < rsiPeriod; g++) {
        avgGain += gains[g];
        avgLoss += losses[g];
    }
    avgGain /= rsiPeriod;
    avgLoss /= rsiPeriod;

    var rsiArray = new Array(rsiPeriod).fill(null);
    if (avgLoss === 0) {
        rsiArray.push(100);
    } else {
        rsiArray.push(100 - (100 / (1 + (avgGain / avgLoss))));
    }

    for (var j = rsiPeriod; j < gains.length; j++) {
        avgGain = ((avgGain * (rsiPeriod - 1)) + gains[j]) / rsiPeriod;
        avgLoss = ((avgLoss * (rsiPeriod - 1)) + losses[j]) / rsiPeriod;
        if (avgLoss === 0) {
            rsiArray.push(100);
        } else {
            rsiArray.push(100 - (100 / (1 + (avgGain / avgLoss))));
        }
    }

    var todayRsi = rsiArray[lastIndex];
    if (todayRsi === null) return false;

    var pivotLows = [];
    var startIdx = Math.max(lastIndex - 35, rsiPeriod + 2);

    for (var p = startIdx; p <= lastIndex - 2; p++) {
        if (rsiArray[p] === null) continue;
        var isLow = (validHistory[p].PriceMin <= validHistory[p - 1].PriceMin) &&
                    (validHistory[p].PriceMin <= validHistory[p + 1].PriceMin);

        if (isLow) {
            pivotLows.push({ index: p, price: validHistory[p].PriceMin, rsi: rsiArray[p] });
        }
    }

    var recentMinIdx = (validHistory[lastIndex - 1].PriceMin < validHistory[lastIndex].PriceMin) ? lastIndex - 1 : lastIndex;
    if (pivotLows.length === 0 || (recentMinIdx - pivotLows[pivotLows.length - 1].index >= 3)) {
        pivotLows.push({
            index: recentMinIdx,
            price: validHistory[recentMinIdx].PriceMin,
            rsi: rsiArray[recentMinIdx]
        });
    }

    if (pivotLows.length < 2) return false;

    var low2 = pivotLows[pivotLows.length - 1];
    var low1 = null;

    for (var m = pivotLows.length - 2; m >= 0; m--) {
        var gap = low2.index - pivotLows[m].index;
        if (gap >= 4 && gap <= 30) {
            low1 = pivotLows[m];
            break;
        }
    }

    if (!low1) return false;

    var priceHigherLow = low2.price >= (low1.price * 0.995);
    var rsiLowerLow = low2.rsi < (low1.rsi - 0.5);
    var rsiInZone = (low2.rsi <= 65);
    var rsiHookUp = todayRsi >= (rsiArray[lastIndex - 1] * 0.99);

    var isHD = priceHigherLow && rsiLowerLow && rsiInZone && rsiHookUp;

    var sumVol5 = 0;
    for (var v = 1; v <= 5; v++) {
        sumVol5 += validHistory[lastIndex - v].QTotTran5J;
    }
    var volFilter = (tvol) >= ((sumVol5 / 5) * 0.4);

    var smartMoney = true;
    if ((ct) && (ct).Buy_CountI > 0 && (ct).Sell_CountI > 0 && (ct).Buy_I_Volume > 0 && (ct).Sell_I_Volume > 0) {
        var buyCap = (ct).Buy_I_Volume / (ct).Buy_CountI;
        var sellCap = (ct).Sell_I_Volume / (ct).Sell_CountI;
        smartMoney = (buyCap / sellCap) >= 0.85;
    }

    var signal = isHD && volFilter && smartMoney;
    if (signal) {
        (cfield0) = "+HD | RSI:" + todayRsi.toFixed(0);
    }

    return signal;
}());
```

//یک استراتژی Rsi واگرایی

```
(function() {
    if (typeof [ih] === 'undefined' || [ih].length === 0) return;
    if (![ih][0]._isToday) {
        [ih].unshift({
            PClosing: (pc), PriceFirst: (pf), PriceMax: (pmax),
            PriceMin: (pmin), QTotTran5J: (tvol), ZTotTran: (tno),
            PDrCotVal: (pl), PriceYesterday: (py), _isToday: true
        });
    } else {
        [ih][0].PClosing = (pc); [ih][0].PriceFirst = (pf);
        [ih][0].PriceMax = (pmax); [ih][0].PriceMin = (pmin);
        [ih][0].QTotTran5J = (tvol); [ih][0].ZTotTran = (tno);
        [ih][0].PDrCotVal = (pl); [ih][0].PriceYesterday = (py);
    }
})();

true == function () {
    var period = 14;
    var overbought = 70;

    var data = [];
    for (var i = [ih].length - 1; i >= 0; i--) {
        if ([ih][i] && [ih][i].PClosing > 0 && [ih][i].PriceYesterday > 0) {
            data.push({
                close: [ih][i].PClosing,
                prevClose: [ih][i].PriceYesterday
            });
        }
    }

    if (data.length < period + 1) return false;

    var changes = [];
    for (var j = 1; j < data.length; j++) {
        changes.push(data[j].close - data[j].prevClose);
    }

    var gains = [];
    var losses = [];
    for (var c = 0; c < changes.length; c++) {
        if (changes[c] > 0) {
            gains.push(changes[c]);
            losses.push(0);
        } else {
            gains.push(0);
            losses.push(Math.abs(changes[c]));
        }
    }

    if (gains.length < period) return false;

    var avgGain = 0;
    var avgLoss = 0;
    for (var g = 0; g < period; g++) {
        avgGain += gains[g];
        avgLoss += losses[g];
    }
    avgGain /= period;
    avgLoss /= period;

    for (var k = period; k < gains.length; k++) {
        avgGain = (avgGain * (period - 1) + gains[k]) / period;
        avgLoss = (avgLoss * (period - 1) + losses[k]) / period;
    }

    var rsiToday;
    if (avgLoss === 0) {
        rsiToday = 100;
    } else {
        var rs = avgGain / avgLoss;
        rsiToday = 100 - (100 / (1 + rs));
    }

    if (data.length < period + 2) return false;

    var dataYesterday = data.slice(0, data.length - 1);
    var changesYes = [];
    for (var y = 1; y < dataYesterday.length; y++) {
        changesYes.push(dataYesterday[y].close - dataYesterday[y].prevClose);
    }

    var gainsYes = [];
    var lossesYes = [];
    for (var cy = 0; cy < changesYes.length; cy++) {
        if (changesYes[cy] > 0) {
            gainsYes.push(changesYes[cy]);
            lossesYes.push(0);
        } else {
            gainsYes.push(0);
            lossesYes.push(Math.abs(changesYes[cy]));
        }
    }

    if (gainsYes.length < period) return false;

    var avgGainYes = 0;
    var avgLossYes = 0;
    for (var gy = 0; gy < period; gy++) {
        avgGainYes += gainsYes[gy];
        avgLossYes += lossesYes[gy];
    }
    avgGainYes /= period;
    avgLossYes /= period;

    for (var ky = period; ky < gainsYes.length; ky++) {
        avgGainYes = (avgGainYes * (period - 1) + gainsYes[ky]) / period;
        avgLossYes = (avgLossYes * (period - 1) + lossesYes[ky]) / period;
    }

    var rsiYesterday;
    if (avgLossYes === 0) {
        rsiYesterday = 100;
    } else {
        var rsYes = avgGainYes / avgLossYes;
        rsiYesterday = 100 - (100 / (1 + rsYes));
    }

    var crossUp = (rsiYesterday < overbought) && (rsiToday >= overbought);

    (cfield0) = "RSI: " + rsiToday.toFixed(1) + " (دیروز: " + rsiYesterday.toFixed(1) + ")";

    return crossUp;
}();
```

کراس  ۷۰ Rsi رو به بالا, ادامه روند صعودی

```
var finalResult = false;

    var buyRealVolume  = (ct).Buy_I_Volume || 0;
    var sellRealVolume = (ct).Sell_I_Volume || 0;

    var buyLegalVolume  = (ct).Buy_N_Volume || 0;
    var sellLegalVolume = (ct).Sell_N_Volume || 0;

    var buyRealCount  = (ct).Buy_CountI || 0;
    var sellRealCount = (ct).Sell_CountI || 0;

    var buyRealPercent =
        (tvol) > 0
        ? (buyRealVolume / (tvol)) * 100
        : 0;

    var buyLegalPercent =
        (tvol) > 0
        ? (buyLegalVolume / (tvol)) * 100
        : 0;

    var netLegalBuy =
        buyLegalVolume - sellLegalVolume;

    var sumVol5 = 0;
    var countVol5 = 0;

    for (var i = 1; i < Math.min([ih].length, 6); i++) {

        var d = [ih][i];

        if (d &&
            d.QTotTran5J > 0 &&
            d.PClosing > 0) {

            sumVol5 += d.QTotTran5J;
            countVol5++;
        }
    }

    var avgVol5 =
        countVol5 > 0
        ? sumVol5 / countVol5
        : 1;

    var volRatio =
        (tvol) / Math.max(avgVol5, 1);

    var buyPerCapita =
        buyRealCount > 0
        ? buyRealVolume / buyRealCount
        : 0;

    var sellPerCapita =
        sellRealCount > 0
        ? sellRealVolume / sellRealCount
        : 0;

    var power =
        sellPerCapita > 0
        ? buyPerCapita / sellPerCapita
        : 0;

    var priceLimit =
        Math.max((tmax), 1);

    var distanceToMaxPercent =
        ((tmax) - (pl)) /
        priceLimit * 100;

    var nearMax =
        distanceToMaxPercent <= 2;

    var isBuyQueue = false;

    if ((pl) >= (tmax)) {
        isBuyQueue = true;
    }

    var validDays = [];

    for (var k = 0; k < [ih].length; k++) {

        var hd = [ih][k];

        if (hd &&
            hd.QTotTran5J > 0 &&
            hd.PClosing > 0) {

            validDays.push(hd);
        }
    }

    var minPrice30 = null;
    var distFromLowPercent = 999;

    if (validDays.length > 0) {

        var limit30 =
            Math.min(validDays.length, 30);

        minPrice30 =
            validDays[0].PClosing;

        for (var j = 1; j < limit30; j++) {

            if (validDays[j].PClosing < minPrice30) {
                minPrice30 =
                    validDays[j].PClosing;
            }
        }

        if (minPrice30 > 0) {

            distFromLowPercent =
                ((pl) - minPrice30) /
                minPrice30 * 100;
        }

    var positiveClose =
        (pc) >= (py);

    var lastPriceStrong =
        (pl) >= (py);

    var coreSignal =
        !isBuyQueue &&
        volRatio >= 1.5 &&
        power >= 1.8 &&
        nearMax &&
        positiveClose &&
        lastPriceStrong &&
        (tval) >= 5000000000;

    var realBuyerConfirm =
        buyRealVolume >= sellRealVolume &&
        buyRealPercent >= 50;

    var operatorConfirm =
        netLegalBuy > 0 ||
        buyLegalPercent >= 10;

    var goldenConfirm =
        distFromLowPercent >= 0 &&
        distFromLowPercent <= 50;

    var confirmScore = 0;

    if (realBuyerConfirm)
        confirmScore++;

    if (operatorConfirm)
        confirmScore++;

    if (goldenConfirm)
        confirmScore++;

    if (coreSignal && confirmScore >= 2) {

        finalResult = true;

        (cfield0) =
            "🔥 سیگنال طلایی";
    }

    (cfield1) =
        distFromLowPercent.toFixed(1) + "%";

    (cfield2) =
        confirmScore + "/3";

    (cfield3) =
        finalResult ? "BUY" : "";
}

finalResult;
```

//فیلتر تهاجمی

```
true == function() {

    if (![ih][8]) return false;

    var sum0 = (pl);
    var sum1 = 0;
    for (var i = 1; i <= 8; i++) {
        sum0 += [ih][i].PDrCotVal;
        sum1 += [ih][i].PDrCotVal;
    }
    sum1 += [ih][9] ? [ih][9].PDrCotVal : [ih][8].PDrCotVal;

    var ma9_today = sum0 / 9;
    var ma9_yesterday = sum1 / 9;

    var maCross = ([ih][1].PDrCotVal <= ma9_yesterday) && ((pl) > ma9_today);

    var isPositive = (pl) > (py);

    return maCross && isPositive;
}()
```

//یک فیلتر ساده با سهام خروجی نسبتاً خوب

```
true == function() {
    if (typeof [ih] == "undefined" || [ih].length < 35) return false;

    if ((tval) < 10000000000) return false;
    if ((pl) < (py)) return false;  

    var maxLen = [ih].length;

    function getClose(idx) { return [ih][idx] ? [ih][idx].PDrCotVal : (idx === 0 ? (pl) : 0); }
    function getHigh(idx)  { return [ih][idx] ? [ih][idx].PriceMax : (idx === 0 ? (pmax) : 0); }
    function getLow(idx)   { return [ih][idx] ? [ih][idx].PriceMin : (idx === 0 ? (pmin) : 0); }

    var hh9 = 0, ll9 = Infinity;
    var len9 = Math.min(9, maxLen);
    for (var i = 0; i < len9; i++) {
        var h = getHigh(i), l = getLow(i);
        if (h > hh9) hh9 = h;
        if (l < ll9) ll9 = l;
    }
    var tenkan = (hh9 + ll9) / 2;

    var hh26 = 0, ll26 = Infinity;
    var len26 = Math.min(26, maxLen);
    for (var i = 0; i < len26; i++) {
        var h = getHigh(i), l = getLow(i);
        if (h > hh26) hh26 = h;
        if (l < ll26) ll26 = l;
    }
    var kijun = (hh26 + ll26) / 2;

    if (tenkan < kijun) return false;

    var hh9_26 = 0, ll9_26 = Infinity;
    var endTenkan26 = Math.min(35, maxLen);
    for (var i = 26; i < endTenkan26; i++) {
        var h = getHigh(i), l = getLow(i);
        if (h > hh9_26) hh9_26 = h;
        if (l < ll9_26) ll9_26 = l;
    }
    var tenkan_26 = (hh9_26 + ll9_26) / 2;

    var hh26_26 = 0, ll26_26 = Infinity;
    var endKijun26 = Math.min(52, maxLen);
    for (var i = 26; i < endKijun26; i++) {
        var h = getHigh(i), l = getLow(i);
        if (h > hh26_26) hh26_26 = h;
        if (l < ll26_26) ll26_26 = l;
    }
    var kijun_26 = (hh26_26 + ll26_26) / 2;
    var spanA = (tenkan_26 + kijun_26) / 2;

    var hh52_26 = 0, ll52_26 = Infinity;
    var endSpanB = Math.min(78, maxLen);
    for (var i = 26; i < endSpanB; i++) {
        var h = getHigh(i), l = getLow(i);
        if (h > hh52_26) hh52_26 = h;
        if (l < ll52_26) ll52_26 = l;
    }
    var spanB = (hh52_26 + ll52_26) / 2;

    var cloudTop = Math.max(spanA, spanB);

    var c0 = getClose(0);
    var c1 = getClose(1);

    var diffPercent = ((c0 - cloudTop) / cloudTop) * 100;

    var within3Percent = (diffPercent >= 0 && diffPercent <= 3);

    var freshBreak = (c1 <= cloudTop && c0 >= cloudTop);
    var aboveTK = (c0 >= tenkan && c0 >= kijun);

    if (within3Percent && aboveTK) {
        (cfield0) = "فاصله: %" + diffPercent.toFixed(1);
        (cfield1) = freshBreak ? "شکست تازه ابر" : "پولبک/نزدیک سقف";
        (cfield2) = "Tenkan: " + Math.round(tenkan);
        return true;
    }

    return false;
}();
```

//درخواستی

```
true == function() {
    if ([ih].length < 18) return false;

    var peakPrice = 0;
    var peakDay = -1;
    for (var i = 4; i <= 10; i++) {
        if ([ih][i].PriceMax > peakPrice) {
            peakPrice = [ih][i].PriceMax;
            peakDay = i;
        }
    }
    if (peakDay < 4) return false;

    var bottomBeforeRally = 99999999;
    for (var b = peakDay + 1; b <= peakDay + 12 && b < [ih].length; b++) {
        if ([ih][b].PriceMin < bottomBeforeRally) {
            bottomBeforeRally = [ih][b].PriceMin;
        }
    }
    if (bottomBeforeRally == 99999999) return false;
    if ((peakPrice - bottomBeforeRally) / bottomBeforeRally < 0.15) return false;

    var lowestInCorrection = 99999999;
    var highestInCorrection = 0;
    for (var j = 1; j < peakDay; j++) {
        if ([ih][j].PriceMin < lowestInCorrection) {
            lowestInCorrection = [ih][j].PriceMin;
        }
        if ([ih][j].PriceMax > highestInCorrection) {
            highestInCorrection = [ih][j].PriceMax;
        }
    }
    var correctionPct = (peakPrice - lowestInCorrection) / peakPrice;
    if (correctionPct < 0.04 || correctionPct > 0.10) return false;

    var hasGreen = false;
    var hasRed = false;
    for (var k = 1; k < peakDay; k++) {
        if ([ih][k].PClosing > [ih][k + 1].PClosing) {
            hasGreen = true;
        } else if ([ih][k].PClosing < [ih][k + 1].PClosing) {
            hasRed = true;
        }
        if (hasGreen && hasRed) break;
    }
    if (!(hasGreen && hasRed)) return false;

    if ((pl) <= (pf)) return false;
    if ((pl) <= (py)) return false;
    if ((plp) < 0.015) return false;

    if ((pl) <= highestInCorrection) return false;

    if ((pl) < lowestInCorrection) return false;
    if ((pl) > peakPrice * 1.02) return false;

    return true;
}()
```

//درخواستی تقریباً پرچم

📎 ORDER BLOCK .txt *(not archived)*

📎 Ichi Entry .txt *(not archived)*

📎 Ichi Cloud.green .txt *(not archived)*
