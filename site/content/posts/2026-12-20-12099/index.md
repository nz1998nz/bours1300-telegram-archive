+++
title = ""
date = 2026-12-20T09:12:38+00:00
description = "//درخواستی البته با کمی تغییر ، تنظیمات ابتدا فیلتر 1. قیمت آخرین معامله نزدیک کف مجاز روزانه باشد. 2. حجم معاملات حداقل ۲ برابر میانگین حجم ماه باشد. 3. قدرت خریدار حقیقی حداقل ۲ برابر قدرت فروشنده…"

[taxonomies]
days = ["2026-12-20"]

[extra]
id = 12099
day = "2026-12-20"
tg_url = "https://t.me/Bours1300/12099"
next_id = 12100
next_title = ""
next_body = "true == function() {\ntry {\nif (typeof [ih] === 'undefined' || [ih] === null || [ih].length = 150) return false;\nvar sumRecent = 0, cntRecent = 0;\nfor (var i = 1; i 0) {\nsumRecent += [ih][i].QTotTran5J; cntRecent++;\n}\n}\nvar sumBase = 0, cntBase = 0;\nfor (var i = 21; i 0) {\nsumBase += [ih][i].QTotTran5J; cntBase++;\n}\n}\nif (cntRecent === 0 || cntBase === 0) return false;\nvar volMult = (sumRecent / cntRecent) / (sumBase / cntBase);\nif (volMult high60) high60 = [ih][j].PriceMax;\n}\nif ((pmax) high60) high60 = (pmax);\nif (high60 <= 0) return false;\nvar dropPct = ((high60 - curPrice) / high60) 100;\nif (dropPct < 15) return false;\n(cfield0) = \"رشد:\" + growthPct.toFixed(0);\n(cfield1) = \"% | افت:\" + dropPct.toFixed(0) + \"%\";\n(cfield2) = \"قدرت:\" + buyerPower.toFixed(2);\nreturn true;\n} catch (e) {\nreturn false;\n}\n}()\n// درخواستی سهامی که در سه ماهه کمتر از ۱۵۰ درصد رشد کرده و اصلاح کرده و آماده برگشت"
prev_id = 12098
prev_title = ""
prev_body = "// ===== CONFIG =====\nvar LOOKBACK = 20;\nvar RESISTLOOKBACK = 20; // سقف ۲۰ روز اخیر\nvar BREAKOUTTOL = 0.005; // ۰.۵٪ بالاتر از مقاومت\nvar BREAKOUTVOL = 1.5; // حجم ≥ ۱.۵ برابر میانگین\nvar SMATOL = 1.005; // قیمت ≥ SMA20 × 1.005\nvar SLOPEMIN = 0.3; // شیب SMA20 ≥ ۰.۳٪\nvar NEGLOOKBACK = 10; // ۱۰ روز اخیر\nvar NEGVOLMULT = 1.5; // حجم ۱.۵ برابر میانگین\nvar NEGMINDAYS = 2; // حداقل ۲ روز منفی با حجم بالا\ntrue == function () {\nif (![ih] || [ih].length 0) { sumVol20 += dVol; validDays++; }\nif (dClose 0) { sumClose20 += dClose; validClose++; }\nif (i = 1 && i maxResist) {\nmaxResist = dHigh;\n}\nif (i = 5 && i 0) {\nsumClosePast += dClose;\nvalidClosePast++;\n}\n}\nif (validDays 0) &&\n(lastPrice maxResist (1 + BREAKOUTTOL)) &&\n(volRatio = BREAKOUTVOL);\nvar smaSlopePct = 0;\nif (validClosePast = 10 && sma20 0) {\nvar smaPast = sumClosePast / validClosePast;\nif (smaPast 0) {\nsmaSlopePct = ((sma20 - smaPast) / smaPast) 100;\n}\n}\nvar trendBreak =\n(lastPrice sma20 SMATOL) &&\n(smaSlopePct = SLOPEMIN)…"
views = 115
ids = [12099]
+++

//درخواستی البته با کمی تغییر ، تنظیمات ابتدا فیلتر  

1\\. قیمت آخرین معامله نزدیک کف مجاز روزانه باشد.  

2\\. حجم معاملات حداقل ۲ برابر میانگین حجم ماه باشد.  

3\\. قدرت خریدار حقیقی حداقل ۲ برابر قدرت فروشنده باشد.  

4\\. سرانه خرید حقیقی به‌طور محسوسی بیشتر از سرانه فروش باشد.  

5\\. تعداد خریداران حقیقی بیشتر از فروشندگان باشد.  

6\\. حجم صف فروش در حال کاهش باشد.  

7\\. معاملات درشت خرید حقیقی ثبت شده باشد.  

8\\. سهم در محدوده حمایت معتبر قرار داشته باشد.  

9\\. نشانه‌های خروج از صف فروش و افزایش تقاضا وجود داشته باشد.  

10\\. ارزش معاملات نسبت به روزهای گذشته افزایش داشته باشد.  

دو مرحله‌ای طراحی بشه  

مرحله اول: شناسایی سهم‌های دارای صف فروش سنگین با افزایش حجم معاملات.  

مرحله دوم: شناسایی سهم‌هایی که صف فروششان در حال جمع شدن است و قدرت خریدار به‌سرعت افزایش پیدا می‌کند.  

فیلتر طوری نباشه که  فقط سهم‌های صف فروش را نشان دهد؛ سهمی که صفش جمع شده و در حال تغییر روند است،

📎 جمع شدن صف فروش خاص .txt *(not archived)*
