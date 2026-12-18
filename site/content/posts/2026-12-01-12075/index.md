+++
title = ""
date = 2026-12-01T19:26:31+00:00
description = "((qd1)(pd1)+(qd2)(pd2)+(qd3)(pd3)+parseInt(row.qd4) parseInt(row.pd4)+ parseInt(row.qd5) parseInt(row.pd5)) &gt;8((qo1)(po1)+(qo2)(po2)+(qo3)(po3)+parseInt(row.qo4) parseInt(row.po4)+…"

[taxonomies]
days = ["2026-12-01"]

[extra]
id = 12075
day = "2026-12-01"
tg_url = "https://t.me/Bours1300/12075"
next_id = 12077
next_title = ""
next_body = "#fvg\n//<<<<<<<<<<<< تعیین مقادیر مد نظر <<<<<<<<<<<<<<<<<\nvar kmiddleCandleLen = 3 // طول بدنه کندل میانی به درصد\nvar indent = 0.5 // درصد مجاز نفوذ بدنه کندل ها در کندل میانی\n//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<\nfunction fnGolden() { // Data Shift\n//== اگر باراول هست: حذف رکورد روزهای با حجم صفر ===\nvar vFixed = 0; if (typeof [ih].fixed == 'undefined') [ih].fixed = 1; else vFixed = 1;\nif (vFixed == 0) { let p = 0; while (p (pf) && [ih][1].PDrCotVal (1 + (kmiddleCandleLen / 100)) [ih][1].PriceFirst && [ih][2].PDrCotVal [ih][2].PriceFirst &&\n(pl) [ih][1].PDrCotVal && [ih][1].PDrCotVal [ih][2].PDrCotVal &&\n(pf) (1 - (indent / 100)) [ih][1].PDrCotVal && [ih][2].PDrCotVal [ih][2].PDrCotVal &&\n(pmin) [ih][1].PriceFirst) {\n(cfield0) = (pl)\nreturn true;\n}\n}()"
prev_id = 12073
prev_title = ""
prev_body = "true==function()\n{\nif([ih][0].PClosing!=(pc) && [ih][0].ZTotTran!=(tno) && [ih][0].QTotCap!=(tval)){\nvar len=[ih].length;\nif(typeof [ih][0].fixed =='undefined'){\nfor(var i=len;i&gt;0;i--){\nif(typeof [ih][i] =='undefined'){\n[ih][i]={};\n}\n[ih][i].PriceFirst=[ih][i-1].PriceFirst;\n[ih][i].PClosing=[ih][i-1].PClosing;\n[ih][i].PDrCotVal=[ih][i-1].PDrCotVal;\n[ih][i].ZTotTran=[ih][i-1].PriceFirst;\n[ih][i].QTotTran5J=[ih][i-1].QTotTran5J;\n[ih][i].QTotCap=[ih][i-1].QTotCap;\n[ih][i].PriceChange=[ih][i-1].PriceChange;\n[ih][i].PriceMin=[ih][i-1].PriceMin;\n[ih][i].PriceMax=[ih][i-1].PriceMax;\n[ih][i].PriceYesterday=[ih][i-1].PriceYesterday;\n}\n[ih][0].fixed=1;\n}\n[ih][0].PriceFirst=(pf);\n[ih][0].PClosing=(pc);\n[ih][0].PDrCotVal=(pl);\n[ih][0].ZTotTran=(tno);\n[ih][0].QTotTran5J=(tvol);\n[ih][0].QTotCap=(tval);\n[ih][0].PriceChange=(pcc);\n[ih][0].PriceMin=(pmin);\n[ih][0].PriceMax=(pmax);\n[ih][0].PriceYesterday=(py);\n}\nfunction sma (start,day){\nvar sum=0;\nfor (var i=start;i&lt;start+day;i++)\n{\nsum +=…"
views = 150
ids = [12075, 12076]
+++

((qd1)\*(pd1)+(qd2)\*(pd2)+(qd3)\*(pd3)+parseInt(row.qd4) \*parseInt(row.pd4)+  
parseInt(row.qd5)\* parseInt(row.pd5))  
&gt;8\*((qo1)\*(po1)+(qo2)\*(po2)+(qo3)\*(po3)+parseInt(row.qo4)\* parseInt(row.po4)+  
parseInt(row.qo5)\* parseInt(row.po5)) &&  
(pl)&gt;(py) && (pl)!=(tmax) && (tno)&gt;2000

((pl)&gt;1.01\*(pf) && (tno)&gt;10 && (pf)&gt;1.01\*(py) &&  !((l18)).match('\[0-9\]') && (cs) != 68)  

**فیلتر ساده روند صعودی**
