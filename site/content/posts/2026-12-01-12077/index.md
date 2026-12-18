+++
title = ""
date = 2026-12-01T19:27:14+00:00
description = "fvg //<<<<<<<<<<<< تعیین مقادیر مد نظر <<<<<<<<<<<<<<<<< var kmiddleCandleLen = 3 // طول بدنه کندل میانی به درصد var indent = 0.5 // درصد مجاز نفوذ بدنه کندل ها در کندل میانی…"

[taxonomies]
days = ["2026-12-01"]
tags = ["fvg"]

[extra]
id = 12077
day = "2026-12-01"
tg_url = "https://t.me/Bours1300/12077"
next_id = 12078
next_title = ""
next_body = "#FVG"
prev_id = 12075
prev_title = ""
prev_body = "((qd1)(pd1)+(qd2)(pd2)+(qd3)(pd3)+parseInt(row.qd4) parseInt(row.pd4)+\nparseInt(row.qd5) parseInt(row.pd5))\n&gt;8((qo1)(po1)+(qo2)(po2)+(qo3)(po3)+parseInt(row.qo4) parseInt(row.po4)+\nparseInt(row.qo5) parseInt(row.po5)) &&\n(pl)&gt;(py) && (pl)!=(tmax) && (tno)&gt;2000\n((pl)&gt;1.01(pf) && (tno)&gt;10 && (pf)&gt;1.01(py) && !((l18)).match('[0-9]') && (cs) != 68)\nفیلتر ساده روند صعودی"
views = 198
ids = [12077]
+++

{{ tag(t="fvg") }}  

```
//<><>><><><><><><><><><><> تعیین مقادیر مد نظر  <><><><><><>><><><><><><><><><><><>
var k_middleCandleLen = 3    // طول بدنه کندل میانی به درصد
var indent = 0.5            // درصد مجاز نفوذ بدنه کندل ها در کندل میانی

//<><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><><>

function fnGolden() {  // Data Shift
    //== اگر باراول هست: حذف رکورد روزهای با حجم  صفر ===
    var vFixed = 0; if (typeof [ih].fixed == 'undefined') [ih].fixed = 1; else vFixed = 1;
    if (vFixed == 0) { let p = 0; while (p < [ih].length) { if ([ih][p].QTotTran5J == 0) [ih].splice(p, 1); else p++; } }
    if ([ih][0].PClosing != (pc) || [ih][0].ZTotTran != (tno) || [ih][0].QTotCap != (tval) || [ih][0].PDrCotVal != (pl)) {
        if (vFixed == 0) [ih].unshift({});   // اگر باراول هست: به سابقه یک خط داده روز را اضافه  کند
        [ih][0].PClosing = (pc)
        [ih][0].PDrCotVal = (pl)
        [ih][0].ZTotTran = (tno)
        [ih][0].QTotTran5J = (tvol)
        [ih][0].QTotCap = (tval)
        [ih][0].PriceMin = (pmin)
        [ih][0].PriceMax = (pmax)
        [ih][0].PriceYesterday = (py)
        [ih][0].PriceFirst = (pf);
    }
};

true == function () {
    fnGolden()
    if ((pl) > (pf) && [ih][1].PDrCotVal > (1 + (k_middleCandleLen / 100)) * [ih][1].PriceFirst && [ih][2].PDrCotVal > [ih][2].PriceFirst &&
        (pl) > [ih][1].PDrCotVal && [ih][1].PDrCotVal > [ih][2].PDrCotVal &&
        (pf) > (1 - (indent / 100)) * [ih][1].PDrCotVal && [ih][2].PDrCotVal < (1 + (indent / 100)) * [ih][1].PriceFirst &&
        (pmin) < (pf) && [ih][2].PriceMax > [ih][2].PDrCotVal &&
        (pmin) < [ih][1].PDrCotVal && [ih][2].PriceMax > [ih][1].PriceFirst) {

        (cfield0) = (pl)
        return true;
    }
}()
```
