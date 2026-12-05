OptiRank - speed + loader update
- CSS ab ek file me hai: styles/bundle.min.css (purani CSS files ko merge + minify + unused rules hata ke).
  Agar CSS change karni ho to naye rules styles/or-extra.css me nahi, balki bundle.min.css ke END me daalo
  (ya naya <link> custom.css banao).
- Loader: har page par max 2.2s (mobile) / 3s (desktop) me hat jata hai, ya page load hote hi.
- Google Search Console meta tag: index.html <head> me add hai.
