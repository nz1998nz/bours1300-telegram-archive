+++
title = ""
date = 2024-09-18T05:14:42+00:00
description = "گدنا کم ریسک هست با حد ضرر قابل قبول دوستان با استراتژی خودشون بررسی کنن"

[taxonomies]
days = ["2024-09-18"]
tags = ["گدنا"]

[extra]
id = 2524
day = "2024-09-18"
tg_url = "https://t.me/tradetogetherisbest/2524"
og_image = "01.jpg"
next_id = 2526
next_title = ""
next_body = "برای ایجاد اندیکاتوری که مطابق با توضیحات شما در تریدینگ ویو باشد، از زبان برنامه‌نویسی Pine Script استفاده می‌کنیم. این اسکریپت شامل شناسایی سقف‌ها و کف‌ها بر اساس مووینگ اوریج (MA) دوره ۷، مقایسه با MACD و صدور سیگنال‌های خرید و فروش بر اساس شرایط ذکر شده است.\nکد زیر برای شما نوشته شده است:\n//@version=5\nindicator(\"Custom Indicator\", overlay=true)\n// تعریف مووینگ اوریج با دوره ۷\nma7 = ta.sma(close, 7)\nema15 = ta.ema(close, 15)\n// MACD دیفالت\n[macdLine, signalLine, ] = ta.macd(close, 12, 26, 9)\n// تعریف سقف و کف با استفاده از مووینگ اوریج 7\nisBottom = ta.lowest(ma7, 3)[1] ma7 and ta.highest(ma7, 2)[2] ma7 and ma7 ma7[1]\n// بررسی تضاد بین مکدی و سقف و کف در بازه 35 کندلی\nmacdDivergence = ta.crossover(macdLine, signalLine) and (\n(isBottom and macdLine signalLine) or\n(isTop and macdLine ema15 and close[1] ema15\n// بررسی بسته شدن کندل بدون برخورد با مووینگ 7\nisCandleAboveMA = close ma7 and low ma7\nisCandleBelowMA = close < ma7 and high < ma7\n// صدور اخطار خرید یا فروش\nbuyAlert = buySignal…"
prev_id = 2523
prev_title = ""
prev_body = "تقاطع در سهم #ثپردیس تارگت mlh چنگال شف یا همان پنجاه درصد"
views = 1370
ids = [2524, 2525]

[[extra.related]]
path = "@/posts/2024-12-28-2601/index.md"
label = "#گدنا"
date = "2024-12-28"

[[extra.related]]
path = "@/posts/2024-06-10-2313/index.md"
label = "#گدنا محدوده مناسبی هست اما با این دامنه نوسان هنوز بنظرم بازار محرکی نداره"
date = "2024-06-10"

[[extra.related]]
path = "@/posts/2023-12-16-1539/index.md"
label = "#گدنا آپدیت"
date = "2023-12-16"

[[extra.related]]
path = "@/posts/2023-12-05-1528/index.md"
label = "#گدنا مثال جلسه سوم قیمت روی مووینگ ۶۰ دیدن هیدن در استوک ۵/۳/۳ استاپ زیر ۷۵۰۰ تریگر ورود شکست تراز ۵۰ فیبو تارگت اول ۹۴۰۰ نکته مهم❗ به کاهش حجم پولبک دقت کنید"
date = "2023-12-05"

[[extra.related]]
path = "@/posts/2023-07-04-1131/index.md"
label = "#گدنا حجم خوب سرانه خرید بالا یه پله میشه خرید کرد"
date = "2023-07-04"
+++

{{ tag(t="گدنا") }}  
کم ریسک هست با حد ضرر قابل قبول  
دوستان با استراتژی خودشون بررسی کنن

{{ img(src="01.jpg") }}

{{ img(src="02.jpg") }}
