+++
title = ""
date = 2026-11-29T21:08:23+00:00
description = "// 1️⃣ رشد با حجم مشکوک (تأییدشده) volumecondition = (tvol) &gt; 2 [is5] // حجم معاملات &gt; 2x میانگین حجم 3 ماه // 2️⃣ شکست مقاومت کوتاه‌مدت resistance = Math.max([ih][0].PriceMax, [ih][1].PriceMax,…"

[taxonomies]
days = ["2026-11-29"]

[extra]
id = 12054
day = "2026-11-29"
tg_url = "https://t.me/Bours1300/12054"
next_id = 12067
next_title = ""
next_body = "هدیه من به شما\nفیلتر کد به کد\n➰〰〰〰〰"
prev_id = 12041
prev_title = ""
prev_body = "true == function() {\nvar validDays = [];\nfor (var i = 0; i 0 && [ih][i].PClosing 0) {\nvalidDays.push([ih][i]);\n}\n}\nif (validDays.length validDays.length) return 0;\nvar sum = 0;\nfor (var i = index; i -100 && currentCCI previousCCI && currentCCI 3) return false;\nif (yesterdayRange 3) return false;\nif (beforeRange 3) return false;\n(cfield0) = \"رنج ۳ روزه مثبت\";\n(cfield1) = todayRange.toFixed(1);\n(cfield2) = yesterdayRange.toFixed(1);\n(cfield3) = beforeRange.toFixed(1);\nreturn true;\n})()\n//درخواستی\ntrue == (function () {\nif (typeof [ih] == 'undefined') return false;\nif ([ih].length 3) return false;\nif (yesterdayRange 3) return false;\nif (beforeRange 3) return false;\n(cfield0) = \"رنج ۳ روزه منفی \";\n(cfield1) = todayRange;\n(cfield2) = yesterdayRange;\n(cfield3) = beforeRange;\nreturn true;\n})()\n//درخواستی\n//درخواستی\n// ===== تنظیمات =====\nvar maxExpireDate = \"05/05/31\"; // آخرین سررسید مجاز\nvar minDistance = -500; // حداقل فاصله از قیمت اعمال\nvar maxDistance = 500; // حداکثر فاصله از قیمت…"
views = 178
ids = [12054, 12055, 12056, 12057, 12058, 12059, 12060, 12061, 12062, 12063, 12064, 12065]
+++

// **1️⃣** رشد با حجم مشکوک (تأییدشده)  
volume\_condition = (tvol) &gt; 2 \* \[is5\]  // حجم معاملات &gt; 2x میانگین حجم 3 ماه  

// **2️⃣** شکست مقاومت کوتاه‌مدت  
resistance = Math.max(\[ih\]\[0\].PriceMax, \[ih\]\[1\].PriceMax, \[ih\]\[2\].PriceMax, \[ih\]\[3\].PriceMax, \[ih\]\[4\].PriceMax)  
breakout\_condition = (pmax) &gt; resistance  

// **3️⃣** الگوی کندلی صعودی (ماروبوزو/انگلفینگ)  
body\_size = Math.abs((pc) - (pf))  
total\_range = (pmax) - (pmin)  
marubozu = ((pc) &gt; (pf)) && ((body\_size / total\_range) &gt; 0.8)  // بدنه &gt; 80% کندل  
bullish\_engulfing = ((pc) &gt; (pf)) && (\[ih\]\[0\].PClosing &lt; \[ih\]\[0\].PriceFirst) && ((pf) &lt; \[ih\]\[0\].PClosing) && ((pc) &gt; \[ih\]\[0\].PriceFirst)  
candle\_condition = marubozu || bullish\_engulfing  

// **4️⃣** تقاطع میانگین متحرک (EMA)  
ema\_short = ((pc) \* 2 + \[ih\]\[0\].PClosing \* 1.8 + \[ih\]\[1\].PClosing \* 1.6 + \[ih\]\[2\].PClosing \* 1.4 + \[ih\]\[3\].PClosing \* 1.2) / 7.8  
ema\_long = ((pc) + \[ih\]\[0\].PClosing + \[ih\]\[1\].PClosing + \[ih\]\[2\].PClosing + \[ih\]\[3\].PClosing + \[ih\]\[4\].PClosing) / 6  
ema\_cross = ema\_short &gt; ema\_long && \[ih\]\[0\].PClosing &lt; \[ih\]\[0\].PriceFirst  // EMA کوتاه مدت از بلندمدت عبور کرده  

// **6️⃣** پولبک موفق  
pullback\_condition = (pmin) &lt;= resistance \* 1.01 && (pmin) &gt;= resistance \* 0.99 && (pc) &gt; resistance  

// **🔄** ترکیب شرط‌ها  
entry\_signal = volume\_condition &&  
               breakout\_condition &&  
               candle\_condition &&  
               ema\_cross &&  
               pullback\_condition  

// فیلترهای مکمل  
liquidity\_filter = (tval) &gt; 1000000000  // ارزش معاملات &gt; 1 میلیارد تومان  
market\_cap\_filter = (mv) &gt; 1000000000000  // ارزش بازار &gt; 1000 میلیارد تومان  
trend\_filter = (pc) &gt; \[ih\]\[0\].PClosing && \[ih\]\[0\].PClosing &gt; \[ih\]\[1\].PClosing  // روند صعودی  

// فیلتر نهایی  
final\_signal = entry\_signal && liquidity\_filter && market\_cap\_filter && trend\_filter  
final\_signal  

//درخواستی

true == function () {  
  const volMultiplier = 3;        // حداقل نسبت حجم امروز به میانگین 30 روزه  
  const minBuyerPower = 2;        // حداقل قدرت خریدار حقیقی  
  const maxLegalSell = 40;        // حداقل درصد فروش حقوقی  

  // محاسبه میانگین حجم 30 روزه  
  let volSum = 0;  
  let validDays = 0;  
  for (let i = 0; i &lt; 30; i++) {  
    if (\[ih\]\[i\] && \[ih\]\[i\].QTotTran5J &gt; 0) {  
      volSum += \[ih\]\[i\].QTotTran5J;  
      validDays++;  
    }  
  }  
  if (validDays &lt; 15) return false;  

  let avgVol = volSum / validDays;  
  if ((tvol) &lt; avgVol \* volMultiplier) return false;  

  // قدرت خریدار حقیقی  
  if ((ct).Buy\_CountI &lt;= 0 || (ct).Sell\_CountI &lt;= 0) return false;  
  let avgBuy = (ct).Buy\_I\_Volume / (ct).Buy\_CountI;  
  let avgSell = (ct).Sell\_I\_Volume / (ct).Sell\_CountI;  
  let buyerPower = avgBuy / avgSell;  
  if (buyerPower &lt; minBuyerPower) return false;  

  // درصد فروش حقوقی  
  let legalSellVol = (ct).Sell\_N\_Volume;  
  let totalVol = (tvol);  
  let legalSellPercent = (legalSellVol / totalVol) \* 100;  
  if (legalSellPercent &gt; maxLegalSell) return false;  

  // خروجی  
  (cfield0) = "**📊** حجم/میانگین: " + ((tvol) / avgVol).toFixed(1) + "x";  
  (cfield1) = "**⚖️** قدرت خریدار حقیقی: " + buyerPower.toFixed(1);  
  (cfield2) = "**🏛** فروش حقوقی: " + legalSellPercent.toFixed(1) + "%";  

  return true;  
}()  

//درخواستی

// پارامترهای قابل تنظیم  
var params = {  
    tolerancePercent: 0.5,       // تحمل برای خط فلت ایچیموکو (0.5%)  
    fibBreakPercent: 1,          // حداقل شکست خط 38 فیبو (1%)  
    minVolume: 500000,           // حداقل حجم معاملات  
    minPrice: 100,              // حداقل قیمت سهم  
    maxPrice: 500000,             // حداکثر قیمت سهم  
    period: 26                   // دوره محاسبه فیبوناچی و ایچیموکو  
};  

true == function () {  
    // بررسی وجود داده‌های کافی  
    if (!\[ih\] || \[ih\].length &lt; params.period \* 2) {  
        return false;  
    }  

    // 1. محاسبه خط فلت ایچیموکو (کیجون سن) برای 26 کندل قبل  
    function calcKijun(offset) {  
        let high = -Infinity;  
        let low = Infinity;  

        for (let i = offset; i &lt; offset + params.period; i++) {  
            if (i &gt;= \[ih\].length) break;  
            if (\[ih\]\[i\].PriceMax &gt; high) high = \[ih\]\[i\].PriceMax;  
            if (\[ih\]\[i\].PriceMin &lt; low) low = \[ih\]\[i\].PriceMin;  
        }  
        return (high + low) / 2;  
    }  

    // 2. محاسبه فیبوناچی در 26 کندل اخیر  
    let fibHigh = -Infinity;  
    let fibLow = Infinity;  

    for (let i = 0; i &lt; params.period; i++) {  
        if (\[ih\]\[i\].PriceMax &gt; fibHigh) fibHigh = \[ih\]\[i\].PriceMax;  
        if (\[ih\]\[i\].PriceMin &lt; fibLow) fibLow = \[ih\]\[i\].PriceMin;  
    }  

    const fibRange = fibHigh - fibLow;  
    const fib50 = fibLow + fibRange \* 0.5;  
    const fib38 = fibLow + fibRange \* 0.382;  

    // 3. محاسبه خط فلت در 26 کندل قبل  
    const kijunOffset = params.period;  
    const kijun26 = calcKijun(kijunOffset);  

    // 4. بررسی انطباق خط فلت با فیبوی 50%  
    const currentPrice = (pmax);  
    const closePrice = (pl);  
    const priceTolerance = currentPrice \* (params.tolerancePercent / 100);  
    const isFlatOnFib50 = Math.abs(kijun26 - fib50) &lt; priceTolerance;  

    // 5. بررسی شکست خط 38 فیبوناچی  
    const fib38BreakLevel = fib38 \* (1 + params.fibBreakPercent / 100);  
    const isFib38Broken = currentPrice &gt; fib38BreakLevel;  

    // 6. شرایط جانبی  
    const volumeCondition = (tvol)&gt;= params.minVolume;  
    const priceCondition = currentPrice &gt;= params.minPrice && currentPrice &lt;= params.maxPrice;  

    // 7. بررسی اینکه قیمت بسته شدن بالای کیجون فلت باشه  
    const closeAboveKijun = closePrice &gt; kijun26;  

    // 8. ترکیب نهایی شرایط  
    return isFlatOnFib50 && isFib38Broken && closeAboveKijun && volumeCondition && priceCondition && !((l18)).match('\[0-9\]');  
}();  

//درخواستی ترکیبی فیبوناچی و ایچیموکو

true == function () {  
    // ───── بروزرسانی داده روز جاری ─────  
    if (\[ih\]\[0\].PClosing != (pc) && \[ih\]\[0\].ZTotTran != (tno) && \[ih\]\[0\].QTotCap != (tval)) {  
        var len = \[ih\].length;  
        if (typeof \[ih\]\[0\].fixed == 'undefined') {  
            for (var i = len; i &gt; 0; i--) {  
                if (typeof \[ih\]\[i\] == 'undefined') \[ih\]\[i\] = {};  
                \[ih\]\[i\].PriceFirst = \[ih\]\[i - 1\].PriceFirst;  
                \[ih\]\[i\].PClosing = \[ih\]\[i - 1\].PClosing;  
                \[ih\]\[i\].PDrCotVal = \[ih\]\[i - 1\].PDrCotVal;  
                \[ih\]\[i\].ZTotTran = \[ih\]\[i - 1\].ZTotTran;  
                \[ih\]\[i\].QTotTran5J = \[ih\]\[i - 1\].QTotTran5J;  
                \[ih\]\[i\].QTotCap = \[ih\]\[i - 1\].QTotCap;  
                \[ih\]\[i\].PriceChange = \[ih\]\[i - 1\].PriceChange;  
                \[ih\]\[i\].PriceMin = \[ih\]\[i - 1\].PriceMin;  
                \[ih\]\[i\].PriceMax = \[ih\]\[i - 1\].PriceMax;  
                \[ih\]\[i\].PriceYesterday = \[ih\]\[i - 1\].PriceYesterday;  
            }  
            \[ih\]\[0\].fixed = 1;  
        }  
        \[ih\]\[0\].PriceFirst = (pf);  
        \[ih\]\[0\].PClosing = (pc);  
        \[ih\]\[0\].PDrCotVal = (pl);  
        \[ih\]\[0\].ZTotTran = (tno);  
        \[ih\]\[0\].QTotTran5J = (tvol);  
        \[ih\]\[0\].QTotCap = (tval);  
        \[ih\]\[0\].PriceChange = (pcc);  
        \[ih\]\[0\].PriceMin = (pmin);  
        \[ih\]\[0\].PriceMax = (pmax);  
        \[ih\]\[0\].PriceYesterday = (py);  
    }  

    // ───── فقط روزهای دارای معامله ─────  
    const validBars = \[\];  
    for (let i = 0; i &lt; \[ih\].length; i++) {  
        if (\[ih\]\[i\].QTotTran5J &gt; 0) validBars.push(\[ih\]\[i\]);  
    }  

    if (validBars.length &lt; 22) return false;  

    // ───── میانگین حجم امروز / 22 روز اخیر ─────  
    const avg = (bars, count) =&gt; bars.slice(0, count).reduce((s, b) =&gt; s + b.QTotTran5J, 0) / count;  
    let volRatio = avg(validBars, 1) / avg(validBars, 22);  

    // ───── حمایت و مقاومت محلی ─────  
    var day = 9;  
    var hemayat = \[\];  
    var moghavemat = \[\];  
    var len = validBars.length;  
    for (var i = 0; i &lt; len; i++) {  
        validBars\[i\].peak = 0;  
        validBars\[i\].bottom = 0;  
        if (i &gt; day && i &lt; len - day) {  
            validBars\[i\].peak = validBars\[i\].PriceMax;  
            validBars\[i\].bottom = validBars\[i\].PriceMin;  
            for (var j = i - day; j &lt; i + day; j++) {  
                if (validBars\[i\].peak &lt; validBars\[j\].PriceMax) validBars\[i\].peak = 0;  
                if (validBars\[i\].bottom &gt; validBars\[j\].PriceMin) validBars\[i\].bottom = 0;  
            }  
            if (validBars\[i\].peak != 0) moghavemat.push(validBars\[i\].peak);  
            if (validBars\[i\].bottom != 0) hemayat.push(validBars\[i\].bottom);  
        }  
    }  

    var maxRes = moghavemat.length &gt; 0 ? Math.max.apply(null, moghavemat) : 0;  
    var minSup = hemayat.length &gt; 0 ? Math.min.apply(null, hemayat) : 0;  

    let supportCond = (pl) &gt; minSup && (pl) &lt; minSup \* 1.07 && (pl) &lt; moghavemat \* 0.99 && (pl)&gt;=(pf);  

    // ───── محاسبه RSI 14 ─────  
    var gain = 0, loss = 0;  
    for (var i = 0; i &lt; 14; i++) {  
        var diff = validBars\[i\].PClosing - validBars\[i\].PriceYesterday;  
        if (diff &gt; 0) gain += diff;  
        else loss -= diff;  
    }  
    var avgGain = gain / 14;  
    var avgLoss = loss / 14;  
    var rs = avgLoss &gt; 0 ? avgGain / avgLoss : 100;  
    var rsi = 100 - (100 / (1 + rs));  

    // ───── شرط RSI بین 50 تا 70 ─────  
    if (rsi &lt; 50 || rsi &gt; 70) return false;  

    // ───── خروجی به cfield ─────  
    (cfield0) = "حجم نسبی: " + volRatio.toFixed(2);  
    (cfield1) = "حمایت: " + minSup.toFixed(0);  
    (cfield2) = "مقاومت: " + maxRes.toFixed(0);  
    (cfield3) = "RSI: " + rsi.toFixed(2);  

    return supportCond && volRatio &gt; 1;  
}()  

//درخواستی حجم و rsi بین 50 تا 70

//درخواستی استراتژی مومنتوم

//درخواستی کراس خط میانه دو باند بولینگر

true == function() {  
    const p15 = 10, p60 = 22, mult = 2;  
    const tol = 0.03; // درصد تلرانس نزدیکی به نقطه تلاقی  

    if (!\[ih\] || \[ih\].length &lt; p60 + 2) return false;  

    function calcBollinger(period, shift = 0) {  
        let sum = 0, sqSum = 0;  
        for (let i = shift; i &lt; period + shift; i++) {  
            const price = \[ih\]\[i\].PClosing;  
            sum += price;  
            sqSum += price \* price;  
        }  
        const middle = sum / period;  
        const stdDev = Math.sqrt((sqSum / period) - (middle \* middle));  
        return {  
            middle: middle,  
            upper: middle + mult \* stdDev,  
            lower: middle - mult \* stdDev  
        };  
    }  

    // محاسبه باندها برای امروز و دیروز  
    const bb15\_now = calcBollinger(p15, 0);  
    const bb60\_now = calcBollinger(p60, 0);  
    const bb15\_prev = calcBollinger(p15, 1);  
    const bb60\_prev = calcBollinger(p60, 1);  

    const tClose = (pc);  
    const yClose = \[ih\]\[0\].PClosing;  

    // نقطه تلاقی میانگین‌ها  
    const cross\_now = (bb15\_now.middle + bb60\_now.middle) / 2;  
    const cross\_prev = (bb15\_prev.middle + bb60\_prev.middle) / 2;  

    // شرط 1: دیروز عبور از تلاقی (کراس صعودی)  
    const crossedUpYesterday = (yClose &gt; cross\_prev) && (\[ih\]\[1\].PClosing &lt;= cross\_prev);  

    // شرط 2: امروز نزدیک به نقطه تلاقی و بالای آن (پولبک)  
    const nearCrossToday = Math.abs(tClose - cross\_now) / cross\_now &lt;= tol && tClose &gt;= cross\_now;  

    if (crossedUpYesterday && nearCrossToday) {  

        return true;  
    }  

    return false;  
}();  

//پولبک به نقطه تلاقی کراس بولینگر

true == function () {  

    // حذف نمادهای بسته امروز  
    if ((tvol) &lt;= 0) return false;  

    // محاسبه میانگین حجم ۳۰ روزه بدون روزهای بسته  
    var avgVol = 0;  
    var cnt = 0;  
    for (var i = 1; i &lt;= 30; i++) {  
        if (\[ih\]\[i\] && \[ih\]\[i\].QTotTran5J &gt; 0) {  
            avgVol += \[ih\]\[i\].QTotTran5J;  
            cnt++;  
        }  
    }  
    avgVol = cnt &gt; 0 ? avgVol / cnt : 0;  

    // حجم مشکوک = حجم امروز حداقل 3 برابر میانگین  
    var isSuspiciousVol = avgVol &gt; 0 && (tvol) &gt;= avgVol \* 3;  

    // سرانه خرید و فروش حقیقی (برحسب میلیون تومان)  
    var sarane\_kharid = (ct).Buy\_CountI &gt; 0 ? ((ct).Buy\_I\_Volume / (ct).Buy\_CountI) \* (pc) / 10000000 : 0;  
    var sarane\_forosh = (ct).Sell\_CountI &gt; 0 ? ((ct).Sell\_I\_Volume / (ct).Sell\_CountI) \* (pc) / 10000000 : 0;  

    // نسبت قدرت خریدار به فروشنده  
    var powerRatio = sarane\_forosh &gt; 0 ? sarane\_kharid / sarane\_forosh : 0;  

    // شرط‌ها  
    var cond1 = powerRatio &gt; 2.5;   // قدرت خریدار حقیقی &gt; 2.5  
    var cond2 = isSuspiciousVol;    // حجم مشکوک  
    var cond3 = sarane\_kharid &gt; 25; // سرانه خرید بالای 25 میلیون تومان  
    var cond4 = (pl) &gt;= (pc);         // آخرین قیمت بالاتر از قیمت پایانی  

    // نمایش اطلاعات  
    (cfield0) = powerRatio.toFixed(2);                  // نسبت قدرت خریدار به فروشنده  
    (cfield1) = sarane\_kharid.toFixed(0) + "M";          // سرانه خرید  
    (cfield2) = ((tvol) / avgVol).toFixed(1) + "x";      // نسبت حجم امروز به میانگین  

    return cond1 && cond2 && cond3 && cond4;  
}()  

//درخواستی حجم مشکوک ،سرانه بالا ، قدرت خریدار بالا

// تنظیمات SAR اول  
var radius1 = 3;  
var Start1 = 0.02;  
var increment1 = 0.1;  
var maximum1 = 0.6;  

// تنظیمات SAR دوم  
var radius2 = 5;  
var Start2 = 0.04;  
var increment2 = 0.2;  
var maximum2 = 0.9;  

// تابع ساده برای محاسبه SAR خطی با تنظیمات داده شده  
function calcSAR(radius, Start) {  
    var low = (pmin);  
    var high = (pmax);  

    for (var i = 1; i &lt;= radius; i++) {  
        if (\[ih\]\[i\].PriceMin &lt; low) low = \[ih\]\[i\].PriceMin;  
        if (\[ih\]\[i\].PriceMax &gt; high) high = \[ih\]\[i\].PriceMax;  
    }  

    return low + (Start) \* (high - low);  
}  

// محاسبه دو SAR امروز  
var sar1\_today = calcSAR(radius1, Start1);  
var sar2\_today = calcSAR(radius2, Start2);  

// محاسبه دو SAR دیروز  
var sar1\_yesterday = (function(){  
    var low = \[ih\]\[1\].PriceMin;  
    var high = \[ih\]\[1\].PriceMax;  
    for (var i = 2; i &lt;= radius1 + 1; i++) {  
        if (\[ih\]\[i\].PriceMin &lt; low) low = \[ih\]\[i\].PriceMin;  
        if (\[ih\]\[i\].PriceMax &gt; high) high = \[ih\]\[i\].PriceMax;  
    }  
    return low + (Start1) \* (high - low);  
})();  

var sar2\_yesterday = (function(){  
    var low = \[ih\]\[1\].PriceMin;  
    var high = \[ih\]\[1\].PriceMax;  
    for (var i = 2; i &lt;= radius2 + 1; i++) {  
        if (\[ih\]\[i\].PriceMin &lt; low) low = \[ih\]\[i\].PriceMin;  
        if (\[ih\]\[i\].PriceMax &gt; high) high = \[ih\]\[i\].PriceMax;  
    }  
    return low + (Start2) \* (high - low);  
})();  

// نمایش در سیفیلدها  
(cfield0) = 'SAR1 امروز: ' + sar1\_today.toFixed(2);  
(cfield1) = 'SAR2 امروز: ' + sar2\_today.toFixed(2);  
(cfield2) = 'SAR1 دیروز: ' + sar1\_yesterday.toFixed(2);  
(cfield3) = 'SAR2 دیروز: ' + sar2\_yesterday.toFixed(2);  

// شرط کراس دو SAR  
(sar1\_today &gt; sar2\_today && sar1\_yesterday &lt; sar2\_yesterday)  

//درخواستی کراس دوتا پارابولیک سار

// ───── پارامترهای قابل تغییر ─────  
radius = 3              // شعاع کندل‌ها برای پیدا کردن کف و سقف  
Start = 0.02            // مقدار اولیه AF  
increment = 0.1         // میزان افزایش AF  
maximum = 0.9           // حداکثر AF  
// ────────────────────────────────  

// پیدا کردن کف و سقف اخیر بر اساس radius  
var recentLowToday = (pmin);  
var recentHighToday = (pmax);  
var recentLowPrev = \[ih\]\[1\].PriceMin;  
var recentHighPrev = \[ih\]\[1\].PriceMax;  

for (var i = 1; i &lt;= radius; i++) {  
    if (\[ih\]\[i\].PriceMin &lt; recentLowToday) recentLowToday = \[ih\]\[i\].PriceMin;  
    if (\[ih\]\[i\].PriceMax &gt; recentHighToday) recentHighToday = \[ih\]\[i\].PriceMax;  
}  

for (var i = 2; i &lt;= radius + 1; i++) {  
    if (\[ih\]\[i\].PriceMin &lt; recentLowPrev) recentLowPrev = \[ih\]\[i\].PriceMin;  
    if (\[ih\]\[i\].PriceMax &gt; recentHighPrev) recentHighPrev = \[ih\]\[i\].PriceMax;  
}  

// محاسبه SAR امروز و دیروز (خطی)  
var sarToday = recentLowToday + (Start) \* (recentHighToday - recentLowToday);  
var sarYesterday = recentLowPrev + (Start) \* (recentHighPrev - recentLowPrev);  

// نمایش در سیفیلدها  
(cfield0) = 'SAR امروز: ' + sarToday.toFixed(2);  
(cfield1) = 'SAR دیروز: ' + sarYesterday.toFixed(2);  

// شرط کراس دو SAR  
(sarToday &gt; sarYesterday && sarYesterday &lt; recentHighPrev) || (sarToday &lt; sarYesterday && sarYesterday &gt; recentLowPrev)  

//درخواستی کراس قیمت با پارابولیک سار

// تنظیمات SAR اول  
var radius1 = 3;  
var Start1 = 0.02;  
var increment1 = 0.1;  
var maximum1 = 0.6;  

// تنظیمات SAR دوم  
var radius2 = 5;  
var Start2 = 0.04;  
var increment2 = 0.2;  
var maximum2 = 0.9;  

// حداکثر فاصله مجاز (درصدی)  
var maxPctDiff = 0.02;   // یعنی ۲٪  

// تابع ساده محاسبه SAR خطی با تنظیمات  
function calcSAR(radius, Start) {  
    var low = (pmin);  
    var high = (pmax);  

    for (var i = 1; i &lt;= radius; i++) {  
        if (\[ih\]\[i\].PriceMin &lt; low) low = \[ih\]\[i\].PriceMin;  
        if (\[ih\]\[i\].PriceMax &gt; high) high = \[ih\]\[i\].PriceMax;  
    }  

    return low + Start \* (high - low);  
}  

// محاسبه SAR ها  
var sar1\_today = calcSAR(radius1, Start1);  
var sar2\_today = calcSAR(radius2, Start2);  

// نمایش SAR ها  
(cfield0) = 'SAR1: ' + sar1\_today.toFixed(2);  
(cfield1) = 'SAR2: ' + sar2\_today.toFixed(2);  

// فاصله هر SAR تا کف کندل  
var diff1 = ((pmin) - sar1\_today) / (pmin);  
var diff2 = ((pmin) - sar2\_today) / (pmin);  

// شرط: هر دو SAR زیر کف امروز و فاصله هرکدام کمتر از ۲٪  
(sar1\_today &lt; (pmin) && sar2\_today &lt; (pmin) && diff1 &gt;= 0 && diff1 &lt;= maxPctDiff && diff2 &gt;= 0 && diff2 &lt;= maxPctDiff)  

//درخواستی حرکت ساید دو پارابولیک سار کف قیمتی کندل

true == function () {  
    const period = 30;  
// ───── بروزرسانی داده روز جاری (کد طلایی) ─────  
    const todayDataChanged =  
        \[ih\]\[0\].PClosing != (pc) ||  
        \[ih\]\[0\].QTotTran5J != (tvol);  

    if (todayDataChanged) {  
        if (typeof \[ih\]\[0\].fixed === 'undefined') {  
            for (let i = \[ih\].length; i &gt; 0; i--) {  
                \[ih\]\[i\] = { ...(\[ih\]\[i - 1\] || {}) };  
            }  
            \[ih\]\[0\].fixed = 1;  
        }  
        Object.assign(\[ih\]\[0\], {  
            PriceFirst: (pf),  
            PClosing: (pc),  
            PDrCotVal: (pl),  
            ZTotTran: (tno),  
            QTotTran5J: (tvol),  
            QTotCap: (tval),  
            PriceChange: (pcc),  
            PriceMin: (pmin),  
            PriceMax: (pmax),  
            PriceYesterday: (py)  
        });  
    }  
    // حذف روزهای بدون معامله  

    const validDays = \[\];  
    for (let i = 0; i &lt; period; i++) {  
        if (\[ih\]\[i\] && \[ih\]\[i\].QTotTran5J &gt; 0) {  
            validDays.push({  
                index: i,  
                minPrice: \[ih\]\[i\].PriceMin,  
                volume: \[ih\]\[i\].QTotTran5J  
            });  
        }  
    }  

    if (validDays.length &lt; 10) return false;  

    let minPrice = validDays\[0\].minPrice;  
    let maxVol = validDays\[0\].volume;  
    let minIndex = validDays\[0\].index;  
    let maxIndex = validDays\[0\].index;  

    for (let i = 1; i &lt; validDays.length; i++) {  
        if (validDays\[i\].minPrice &lt; minPrice) {  
            minPrice = validDays\[i\].minPrice;  
            minIndex = validDays\[i\].index;  
        }  
        if (validDays\[i\].volume &gt; maxVol) {  
            maxVol = validDays\[i\].volume;  
            maxIndex = validDays\[i\].index;  
        }  
    }  
if (minIndex &gt; 0) return false;  

    if (minIndex === maxIndex) {  

    // شرط فیلتر نبودن حق تقدم‌ها  
    if (typeof l18 !== "undefined" && l18 && l18.match(/\[0-9\]/)) return false;  

        return true;  
    }  

    return false;  
}();  

// درخواستی واچ لیست

📎 استراتژی مومنتوم .txt *(not archived)*

📎 کراس 2 باند بولینگر .txt *(not archived)*
