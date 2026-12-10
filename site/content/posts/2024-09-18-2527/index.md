+++
title = ""
date = 2024-09-18T06:31:59+00:00
description = "جدیداً با هوش مصنوعی صحبت می کنم ، یعنی ایده از من برنامه نویسی از اون 😅✋"

[taxonomies]
days = ["2024-09-18"]

[extra]
id = 2527
day = "2024-09-18"
tg_url = "https://t.me/tradetogetherisbest/2527"
next_id = 2528
next_title = ""
next_body = "حجم زیادی وارد سهم شد ، سقف شکسته شد ، ساعت یازده به هنوز کلوز بالای سقف باشه میشه ورود کرد\nخواهشاً با مدیریت سرمایه شخصی ورود کنید ،بازار هنوز پر ریسکه"
prev_id = 2526
prev_title = ""
prev_body = "برای ایجاد اندیکاتوری که مطابق با توضیحات شما در تریدینگ ویو باشد، از زبان برنامه‌نویسی Pine Script استفاده می‌کنیم. این اسکریپت شامل شناسایی سقف‌ها و کف‌ها بر اساس مووینگ اوریج (MA) دوره ۷، مقایسه با MACD و صدور سیگنال‌های خرید و فروش بر اساس شرایط ذکر شده است.\nکد زیر برای شما نوشته شده است:\n//@version=5\nindicator(\"Custom Indicator\", overlay=true)\n// تعریف مووینگ اوریج با دوره ۷\nma7 = ta.sma(close, 7)\nema15 = ta.ema(close, 15)\n// MACD دیفالت\n[macdLine, signalLine, ] = ta.macd(close, 12, 26, 9)\n// تعریف سقف و کف با استفاده از مووینگ اوریج 7\nisBottom = ta.lowest(ma7, 3)[1] ma7 and ta.highest(ma7, 2)[2] ma7 and ma7 ma7[1]\n// بررسی تضاد بین مکدی و سقف و کف در بازه 35 کندلی\nmacdDivergence = ta.crossover(macdLine, signalLine) and (\n(isBottom and macdLine signalLine) or\n(isTop and macdLine ema15 and close[1] ema15\n// بررسی بسته شدن کندل بدون برخورد با مووینگ 7\nisCandleAboveMA = close ma7 and low ma7\nisCandleBelowMA = close < ma7 and high < ma7\n// صدور اخطار خرید یا فروش\nbuyAlert = buySignal…"
views = 1290
ids = [2527]
+++

جدیداً با هوش مصنوعی صحبت می کنم ، یعنی ایده از من برنامه نویسی از اون **😅****✋**
