+++
title = ""
date = 2026-12-20T09:12:55+00:00
description = "true == function() { try { if (typeof [ih] === 'undefined' || [ih] === null || [ih].length = 150) return false; var sumRecent = 0, cntRecent = 0; for (var i = 1; i 0) { sumRecent +=…"

[taxonomies]
days = ["2026-12-20"]

[extra]
id = 12100
day = "2026-12-20"
tg_url = "https://t.me/Bours1300/12100"
next_id = 12101
next_title = ""
next_body = "//درخواستی سیگنال خرید و فروش بولینگر مطابق عکس ها"
prev_id = 12099
prev_title = ""
prev_body = "//درخواستی البته با کمی تغییر ، تنظیمات ابتدا فیلتر\n1. قیمت آخرین معامله نزدیک کف مجاز روزانه باشد.\n2. حجم معاملات حداقل ۲ برابر میانگین حجم ماه باشد.\n3. قدرت خریدار حقیقی حداقل ۲ برابر قدرت فروشنده باشد.\n4. سرانه خرید حقیقی به‌طور محسوسی بیشتر از سرانه فروش باشد.\n5. تعداد خریداران حقیقی بیشتر از فروشندگان باشد.\n6. حجم صف فروش در حال کاهش باشد.\n7. معاملات درشت خرید حقیقی ثبت شده باشد.\n8. سهم در محدوده حمایت معتبر قرار داشته باشد.\n9. نشانه‌های خروج از صف فروش و افزایش تقاضا وجود داشته باشد.\n10. ارزش معاملات نسبت به روزهای گذشته افزایش داشته باشد.\nدو مرحله‌ای طراحی بشه\nمرحله اول: شناسایی سهم‌های دارای صف فروش سنگین با افزایش حجم معاملات.\nمرحله دوم: شناسایی سهم‌هایی که صف فروششان در حال جمع شدن است و قدرت خریدار به‌سرعت افزایش پیدا می‌کند.\nفیلتر طوری نباشه که فقط سهم‌های صف فروش را نشان دهد؛ سهمی که صفش جمع شده و در حال تغییر روند است،"
views = 188
ids = [12100]
+++

```
true == function() {
    try {

        if (typeof [ih] === 'undefined' || [ih] === null || [ih].length < 60) return false;
        if ((pl) <= 0 || !(ct)) return false;

        var curPrice = (pl);

        var oldest = [ih][[ih].length - 1];
        var price60 = oldest.PClosing || oldest.PDrCotVal;
        if (!price60 || price60 <= 0) return false;
        var growthPct = ((curPrice - price60) / price60) * 100;
        if (growthPct >= 150) return false;

        var sumRecent = 0, cntRecent = 0;
        for (var i = 1; i <= 20 && i < [ih].length; i++) {
            if ([ih][i] && [ih][i].QTotTran5J > 0) {
                sumRecent += [ih][i].QTotTran5J; cntRecent++;
            }
        }
        var sumBase = 0, cntBase = 0;
        for (var i = 21; i <= 60 && i < [ih].length; i++) {
            if ([ih][i] && [ih][i].QTotTran5J > 0) {
                sumBase += [ih][i].QTotTran5J; cntBase++;
            }
        }
        if (cntRecent === 0 || cntBase === 0) return false;
        var volMult = (sumRecent / cntRecent) / (sumBase / cntBase);
        if (volMult < 2.0) return false;

        if ((ct).Buy_CountI <= 0 || (ct).Sell_CountI < 5 || (ct).Sell_I_Volume <= 0) return false;
        var buyPerCap  = ((ct).Buy_I_Volume  / (ct).Buy_CountI)  * curPrice;
        var sellPerCap = ((ct).Sell_I_Volume / (ct).Sell_CountI) * curPrice;
        if (sellPerCap <= 0) return false;
        var buyerPower = buyPerCap / sellPerCap;
        if (buyerPower < 1.2) return false;

        var high60 = 0;
        for (var j = 0; j < 60 && j < [ih].length; j++) {
            if ([ih][j] && [ih][j].PriceMax > high60) high60 = [ih][j].PriceMax;
        }
        if ((pmax) > high60) high60 = (pmax);
        if (high60 <= 0) return false;
        var dropPct = ((high60 - curPrice) / high60) * 100;
        if (dropPct < 15) return false;

        (cfield0) = "رشد:" + growthPct.toFixed(0);
        (cfield1) =  "% | افت:" + dropPct.toFixed(0) + "%";
        (cfield2) = "قدرت:" + buyerPower.toFixed(2);

        return true;

    } catch (e) {
        return false;
    }
}()
```

// درخواستی سهامی که در سه ماهه کمتر از ۱۵۰ درصد رشد کرده و اصلاح کرده و آماده برگشت
