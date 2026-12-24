// The /rates page. api/rates.js fills in <!--STAMP--> and <!--RATES--> with the saved rates.
export default `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Today's Feed Rates in Karachi | AB Trader</title>
<meta name="description" content="Daily cash and credit (udhaar) rates of cattle and dairy feed raw material: wheat bran, maize, soybean meal, canola, DCP and more. AB Trader, Karachi.">
<meta name="keywords" content="feed rates today Karachi, chokar rate, makai rate, soybean meal rate">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#fbf9f1">
<link rel="canonical" href="https://abtrader.pk/rates">
<link rel="icon" href="/img/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/img/icon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/img/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AB Trader">
<meta property="og:locale" content="en_PK">
<meta property="og:title" content="Today's Feed Rates in Karachi | AB Trader">
<meta property="og:description" content="Daily cash and credit (udhaar) rates of cattle and dairy feed raw material: wheat bran, maize, soybean meal, canola, DCP and more. AB Trader, Karachi.">
<meta property="og:url" content="https://abtrader.pk/rates">
<meta property="og:image" content="https://abtrader.pk/img/logo-og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="AB Trader logo, feed ingredients and agricultural commodities trading">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Today's Feed Rates in Karachi | AB Trader">
<meta name="twitter:description" content="Daily cash and credit (udhaar) rates of cattle and dairy feed raw material: wheat bran, maize, soybean meal, canola, DCP and more. AB Trader, Karachi.">
<meta name="twitter:image" content="https://abtrader.pk/img/logo-og.jpg">
<script type="application/ld+json">{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://abtrader.pk/"}, {"@type": "ListItem", "position": 2, "name": "Today's Rates", "item": "https://abtrader.pk/rates"}]}</script>
<script>document.documentElement.classList.add("js")</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,800;1,9..144,700&family=Hanken+Grotesk:wght@400;600;700&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
<link rel="stylesheet" href="/css/site.css">
</head>
<body class="pub">
<header class="top" id="top"></header>
<div class="pagehead"><div class="wrap"><h1 data-t="rt_h">Today's Rates</h1><p data-t="rt_p">Daily cash and credit rates of feed raw material.</p><p class="stamp" id="stamp"><!--STAMP--></p></div></div>
<main class="wrap pg" id="main">
<div class="tools"><input id="q" type="search" data-ph="rt_search" autocomplete="off" aria-label="Search item"></div>
<div class="ratebtns"><button type="button" class="btn sm" id="share-wa" data-t="rt_wa">Share on WhatsApp</button><button type="button" class="btn sm line" id="share-img" data-t="rt_img">Save as picture</button><button type="button" class="btn sm line" id="print" data-t="rt_print">Print</button></div>
<div id="list"><!--RATES--></div>
<p class="sub" data-t="rt_note">Rates change daily. Call or WhatsApp to confirm before ordering.</p>
<p class="sub" style="margin-top:8px">Tracking dairy farm margins? Check today's Karachi Doodh Mandi rate &amp; Mandi Bill at <a href="https://gujjarmilkwholesalers.com/mandi-rate" target="_blank" rel="noopener"><strong>Gujjar Milk Wholesalers</strong></a>, or read our <a href="/blog"><strong>Dairy &amp; Feed Blog</strong></a>.</p>
</main>
<footer class="foot"><div class="wrap">
  <nav class="footnav" aria-label="Footer"><a href="/" data-t="home">Home</a><a href="/products" data-t="n_products">Products</a><a href="/rates" data-t="n_rates">Today's Rates</a><a href="/lab-reports" data-t="n_lab">Lab Reports</a><a href="/formulas" data-t="n_formula">Formulas</a><a href="/balancing" data-t="n_balance">Feed Balancing</a><a href="/blog" data-t="n_blog">Blog</a><a href="/3d" data-t="n_3d">3D Farm</a><a href="/bill" data-t="n_bill">Bill Maker</a><a href="/#contact" data-t="n_contact">Contact</a></nav>
  <p>© AB Trader · <span>Livestock &amp; Dairy Feed Raw Material Supplier</span> · Bhains Colony, Road No. 7, Karachi · <a href="/admin">Admin</a></p>
</div></footer>
<script type="module" src="/js/rates.js?v=20261224"></script>
</body>
</html>
`;
