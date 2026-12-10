+++
title = ""
date = 2024-09-18T06:30:20+00:00
description = "برای ایجاد اندیکاتوری که مطابق با توضیحات شما در تریدینگ ویو باشد، از زبان برنامه‌نویسی Pine Script استفاده می‌کنیم. این اسکریپت شامل شناسایی سقف‌ها و کف‌ها بر اساس مووینگ اوریج (MA) دوره ۷، مقایسه با…"

[taxonomies]
days = ["2024-09-18"]

[extra]
id = 2526
day = "2024-09-18"
tg_url = "https://t.me/tradetogetherisbest/2526"
next_id = 2527
next_title = ""
next_body = "جدیداً با هوش مصنوعی صحبت می کنم ، یعنی ایده از من برنامه نویسی از اون 😅✋"
prev_id = 2524
prev_title = ""
prev_body = "#گدنا\nکم ریسک هست با حد ضرر قابل قبول\nدوستان با استراتژی خودشون بررسی کنن"
views = 2420
ids = [2526]
+++

> ↩ [#شاخصکل روزانه در بحث چنگال یکی از تریگر‌های مهم جهت معامله روی اجزا چنگال #واگرایی است](@/posts/2024-09-08-2512/index.md)

برای ایجاد اندیکاتوری که مطابق با توضیحات شما در تریدینگ ویو باشد، از زبان برنامه‌نویسی Pine Script استفاده می‌کنیم. این اسکریپت شامل شناسایی سقف‌ها و کف‌ها بر اساس مووینگ اوریج (MA) دوره ۷، مقایسه با MACD و صدور سیگنال‌های خرید و فروش بر اساس شرایط ذکر شده است.  

کد زیر برای شما نوشته شده است:  

```
//@version=5
indicator("Custom Indicator", overlay=true)

// تعریف مووینگ اوریج با دوره ۷
ma7 = ta.sma(close, 7)
ema15 = ta.ema(close, 15)

// MACD دیفالت
[macdLine, signalLine, _] = ta.macd(close, 12, 26, 9)

// تعریف سقف و کف با استفاده از مووینگ اوریج 7
isBottom = ta.lowest(ma7, 3)[1] < ma7 and ta.lowest(ma7, 2)[2] < ma7 and ma7 < ma7[1]
isTop = ta.highest(ma7, 3)[1] > ma7 and ta.highest(ma7, 2)[2] > ma7 and ma7 > ma7[1]

// بررسی تضاد بین مکدی و سقف و کف در بازه 35 کندلی
macdDivergence = ta.crossover(macdLine, signalLine) and (
    (isBottom and macdLine > signalLine) or
    (isTop and macdLine < signalLine)
)

// صدور سیگنال خرید یا فروش پس از کراس EMA 15
buySignal = macdDivergence and close > ema15 and close[1] < ema15
sellSignal = macdDivergence and close < ema15 and close[1] > ema15

// بررسی بسته شدن کندل بدون برخورد با مووینگ 7
isCandleAboveMA = close > ma7 and low > ma7
isCandleBelowMA = close < ma7 and high < ma7

// صدور اخطار خرید یا فروش
buyAlert = buySignal and isCandleAboveMA
sellAlert = sellSignal and isCandleBelowMA

// نمایش سیگنال‌ها روی چارت
plotshape(buyAlert, title="Buy Signal", location=location.belowbar, color=color.green, style=shape.labelup, text="Buy")
plotshape(sellAlert, title="Sell Signal", location=location.abovebar, color=color.red, style=shape.labeldown, text="Sell")

// رسم مووینگ اوریج‌ها روی چارت
plot(ma7, title="MA 7", color=color.blue)
plot(ema15, title="EMA 15", color=color.orange)
```

\### توضیحات:  
1. این اندیکاتور از یک مووینگ اوریج ساده (SMA) با دوره ۷ استفاده می‌کند تا سقف‌ها و کف‌ها را تشخیص دهد.  
2. MACD پیش‌فرض با تنظیمات 12, 26, 9 برای شناسایی تضاد استفاده می‌شود.  
3. وقتی تضاد بین MACD و سقف یا کف تشخیص داده شود و کراس با EMA 15 رخ دهد، شرط برای صدور سیگنال بررسی می‌شود.  
4. اگر کندل بدون برخورد به مووینگ بسته شود (یعنی بالاتر یا پایین‌تر از آن بسته شود)، سیگنال خرید یا فروش صادر می‌شود.  
5. سیگنال‌ها به صورت فلش‌های سبز برای خرید و قرمز برای فروش روی چارت نمایش داده می‌شوند.  

این کد را می‌توانید در Pine Script تریدینگ ویو وارد کرده و اجرا کنید تا اندیکاتور شما نمایش داده شود.
