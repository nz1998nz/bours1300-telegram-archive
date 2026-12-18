+++
title = ""
date = 2026-12-09T08:24:51+00:00
description = "تشخیص تقاضا قبل از صف خرید شدن 👆🏻👆🏻"

[taxonomies]
days = ["2026-12-09"]

[extra]
id = 12086
day = "2026-12-09"
tg_url = "https://t.me/Bours1300/12086"
next_id = 12087
next_title = ""
next_body = "true==function()\n{\nif([ih][0].PClosing!=(pc) && [ih][0].ZTotTran!=(tno) && [ih][0].QTotCap!=(tval)){\nvar len=[ih].length;\nif(typeof [ih][0].fixed =='undefined'){\nfor(var i=len;i&gt;0;i--){\nif(typeof [ih][i] =='undefined'){\n[ih][i]={};\n}\n[ih][i].PriceFirst=[ih][i-1].PriceFirst;\n[ih][i].PClosing=[ih][i-1].PClosing;\n[ih][i].PDrCotVal=[ih][i-1].PDrCotVal;\n[ih][i].ZTotTran=[ih][i-1].PriceFirst;\n[ih][i].QTotTran5J=[ih][i-1].QTotTran5J;\n[ih][i].QTotCap=[ih][i-1].QTotCap;\n[ih][i].PriceChange=[ih][i-1].PriceChange;\n[ih][i].PriceMin=[ih][i-1].PriceMin;\n[ih][i].PriceMax=[ih][i-1].PriceMax;\n[ih][i].PriceYesterday=[ih][i-1].PriceYesterday;\n}\n[ih][0].fixed=1;\n}\n[ih][0].PriceFirst=(pf);\n[ih][0].PClosing=(pc);\n[ih][0].PDrCotVal=(pl);\n[ih][0].ZTotTran=(tno);\n[ih][0].QTotTran5J=(tvol);\n[ih][0].QTotCap=(tval);\n[ih][0].PriceChange=(pcc);\n[ih][0].PriceMin=(pmin);\n[ih][0].PriceMax=(pmax);\n[ih][0].PriceYesterday=(py);\n}\nfunction sma (start,day){\nvar sum=0;\nfor (var i=start;i&lt;start+day;i++)\n{\nsum +=…"
prev_id = 12084
prev_title = ""
prev_body = "سلام ... لطفا فیلتر رو اصلاح کنید ... تشکر\ntrue == function() { if ((tvol) &lt;= 0 (ct).BuyCountI &lt;= 0 (ct).SellCountI &lt;= 0) return false; var sum = 0; var days = 0; for (var i = 0; i &lt; 30; i++) { if ([ih][i] && [ih][i].QTotTran5J &gt; 0) { sum += [ih][i].QTotTran5J; days++; } } if (days &lt; 15) return false; var avg = sum / days; var buyPower = (ct).BuyIVolume / (ct).BuyCountI; var sellPower = (ct).SellIVolume / (ct).SellCountI; var money = (ct).BuyIVolume - (ct).SellIVolume; return ( (tvol) &gt; 1.5 avg\n&&\nbuyPower &gt;= 1.5 sellPower\n&&\nmoney &gt; 0\n&&\n(pl) &gt; (pc)\n&&\n(pl) &lt; (tmax) ); }();"
views = 534
ids = [12086]
+++

> ↩ [true == function { if tvol = 0 ct.BuyCountI = 0 ct.SellCountI = 0 return false; var sum =…](@/posts/2026-12-09-12084/index.md)

**تشخیص تقاضا قبل از صف خرید شدن** **👆🏻****👆🏻**
