const HTML="<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"theme-color\" content=\"#080808\"><title>LoyalLoop — Digital loyalty for every business</title><meta name=\"description\" content=\"Design branded digital cards, reward repeat visits and manage loyalty across businesses.\"><link rel=\"stylesheet\" href=\"/style.css\"></head><body><div id=\"app\"><div class=\"loading\"><div class=\"brand-mark\">L</div><h2>Loading LoyalLoop</h2><p>Opening your loyalty studio…</p></div></div><div id=\"modal\"></div><div id=\"toast\" role=\"status\"></div><script src=\"/app.js\" defer></script></body></html>\r\n";
const CSS=":root{--bg:#f4f6f3;--ink:#172923;--muted:#61736b;--line:#e1e8e2;--green:#23634e;--light:#e1f1e7;--dark:#142e29;--lime:#d6f67e;--white:#fff;--shadow:0 6px 20px #152b2310}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;font-size:15px}button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{opacity:.55;cursor:not-allowed}button,input,select,textarea{border-radius:10px}input,select,textarea{width:100%;border:1px solid var(--line);background:#fff;color:var(--ink);padding:11px 12px;outline:none}input:focus,select:focus,textarea:focus{border-color:#458867;box-shadow:0 0 0 3px #cde6d4}input[type=color]{padding:4px;height:44px}input[type=checkbox]{width:auto;accent-color:var(--green)}button:focus-visible,a:focus-visible{outline:3px solid #92c9ac;outline-offset:2px}a{color:var(--green)}h1,h2,h3,p{margin:0}h1{font-size:31px;letter-spacing:-1.2px;line-height:1.2}h2{font-size:20px;letter-spacing:-.35px}h3{font-size:16px}small,.small{font-size:12px;color:var(--muted)}.muted{color:var(--muted)}.layout{display:grid;grid-template-columns:245px minmax(0,1fr);min-height:100vh}.sidebar{background:var(--dark);color:#e8f2ea;position:sticky;top:0;height:100vh;padding:25px 16px 20px;display:flex;flex-direction:column;gap:25px;overflow-y:auto}.brand{display:flex;align-items:center;gap:11px;font-weight:750;letter-spacing:-.6px;font-size:23px;padding:0 8px}.brand-mark{display:grid;place-items:center;width:39px;height:39px;border-radius:13px;background:var(--lime);color:var(--dark);font-weight:900;font-size:24px;transform:rotate(-4deg)}.brand small{display:block;color:#a2b6aa;font-size:10px;letter-spacing:1.65px;text-transform:uppercase;font-weight:650;margin-top:3px}.workspace{border:1px solid #38534b;padding:12px;border-radius:13px;background:#1b3931}.workspace label{color:#a4b7ad;text-transform:uppercase;letter-spacing:1px;font-size:10px;font-weight:750}.workspace select{background:transparent;border:0;color:#fff;font-weight:650;padding:10px 0 0;cursor:pointer}.workspace option{background:#10372b}.nav-group{font-size:10px;color:#94aba0;text-transform:uppercase;letter-spacing:1.4px;margin:0 12px 8px}.nav{display:grid;gap:4px}.nav button{border:none;background:none;color:#cbdad2;display:flex;align-items:center;gap:11px;padding:11px 13px;text-align:left;font-weight:550;border-radius:9px}.nav button:hover{background:#28483d}.nav button.active{background:#d9f67f;color:#172f25;font-weight:750}.nav-icon{display:inline-grid;place-items:center;width:21px;font-size:18px}.sidebar-foot{margin-top:auto;padding:14px;border:1px solid #3b574d;border-radius:12px;line-height:1.5;color:#b5c8bd}.sidebar-foot strong{color:#eaffd5;display:block}.main{padding:0 32px 40px;min-width:0}.topbar{height:72px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #dce5dd;gap:12px;margin-bottom:27px}.breadcrumb{font-size:14px;color:var(--muted);display:flex;gap:10px;align-items:center}.top-controls{display:flex;gap:10px;align-items:center}.pill{padding:5px 10px;border-radius:99px;font-size:12px;font-weight:650;color:var(--green);background:var(--light);white-space:nowrap}.avatar{display:grid;place-items:center;background:#dce7df;color:#205343;font-weight:750;width:36px;height:36px;border-radius:50%}.page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:23px}.page-head p{margin-top:8px;color:var(--muted);line-height:1.55}.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:0;min-height:42px;padding:10px 15px;font-weight:650;background:var(--green);color:#fff;text-decoration:none;border-radius:10px;white-space:nowrap}.btn:hover{filter:brightness(.95)}.btn.secondary{background:#fff;color:var(--ink);border:1px solid var(--line)}.btn.ghost{background:transparent;color:var(--green);border:1px solid #b4d6c3}.btn.small-btn{font-size:13px;padding:7px 10px;min-height:33px}.btn.danger{background:#9b312f}.button-row{display:flex;gap:9px;flex-wrap:wrap}.banner{background:#d9f2b7;border:1px solid #c6e49f;border-radius:16px;padding:23px 25px;display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:22px}.banner h2{font-size:22px;margin-bottom:5px}.banner p{color:#405b35;max-width:650px;line-height:1.5}.big-icon{font-size:40px;flex:none}.grid{display:grid;gap:18px}.metrics{grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:22px}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;box-shadow:var(--shadow);min-width:0}.metric{padding:19px}.metric .metric-label{font-size:13px;color:var(--muted);font-weight:600}.metric-value{font-size:34px;font-weight:760;letter-spacing:-1px;margin:9px 0 5px}.metric .mini{font-size:12px;color:var(--muted)}.two{grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);align-items:start}.section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}.section-head p{font-size:13px;color:var(--muted);margin-top:5px}.chart{display:flex;align-items:end;gap:9px;height:180px;padding:10px 0 0;border-bottom:1px solid var(--line)}.bar-item{flex:1;min-width:0;display:flex;flex-direction:column;height:100%;align-items:center;justify-content:flex-end;gap:6px}.bar{background:#72af88;border-radius:7px 7px 0 0;width:min(100%,32px);min-height:3px}.bar-item:nth-last-child(1) .bar{background:#23634e}.bar-item small{font-size:10px;white-space:nowrap}.chart-value{font-size:11px;color:var(--muted)}.list-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #eff2ee}.list-row:last-child{border-bottom:0}.list-row strong{font-size:14px}.list-row p{font-size:12px;color:var(--muted);margin-top:3px}.person{display:flex;gap:10px;align-items:center}.initial{background:#e6f0e8;color:#366749;display:grid;place-items:center;border-radius:10px;width:38px;height:38px;font-size:13px;font-weight:750;flex:none}.status{font-size:12px;background:#edf1ed;padding:5px 8px;border-radius:8px;white-space:nowrap}.status.good{color:#1c6845;background:#daf1df}.status.warn{color:#89501d;background:#fff0d8}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;text-align:left;font-size:14px;white-space:nowrap}th{font-size:12px;color:var(--muted);font-weight:650;text-transform:uppercase;letter-spacing:.4px;padding:12px 10px;border-bottom:1px solid var(--line)}td{padding:14px 10px;border-bottom:1px solid #edf0ed}tr:last-child td{border:0}.search-row{display:flex;gap:11px;align-items:center;margin-bottom:15px}.search-row input{max-width:340px}.search-row select{max-width:170px}.template-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.template-card{padding:15px;cursor:pointer}.template-card:hover{border-color:#78a98d}.mini-pass{border-radius:12px;padding:15px;background:var(--pass);color:#fff;min-height:128px;display:flex;flex-direction:column;gap:12px;box-shadow:inset 0 -5px 30px #0002}.mini-pass .mini-title{display:flex;gap:8px;align-items:center;font-size:17px;font-weight:750}.mini-pass .mini-footer{display:flex;align-items:flex-end;justify-content:space-between;margin-top:auto;font-size:12px}.stamps{display:flex;gap:5px;flex-wrap:wrap}.stamp{width:21px;height:21px;border:1px solid #ffffff70;border-radius:50%;display:grid;place-items:center;font-size:11px}.stamp.filled{background:var(--accent);color:#152d28;border-color:var(--accent)}.template-caption{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px}.template-caption h3{font-size:15px}.field{display:grid;gap:6px;margin:13px 0}.field label{font-size:13px;font-weight:650}.fields{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}.editor{grid-template-columns:minmax(0,1fr) minmax(310px,.75fr)}.preview{position:sticky;top:18px}.phone{max-width:345px;margin:10px auto;background:#111a19;padding:9px;border-radius:32px;box-shadow:0 18px 36px #122b2529;border:2px solid #263b34}.phone-screen{background:#f4f6f5;border-radius:24px;padding:21px 13px 19px;min-height:435px;overflow:hidden}.phone-top{display:flex;justify-content:space-between;margin:0 7px 15px;font-size:11px;font-weight:700}.phone-heading{font-weight:750;font-size:21px;margin:5px 4px 12px}.full-pass{border-radius:14px;padding:18px;color:#fff;background:var(--pass);box-shadow:0 6px 20px #0002}.pass-brand{display:flex;align-items:center;gap:10px;font-size:21px;font-weight:750;line-height:1.1}.pass-logo{height:36px;width:36px;border-radius:10px;object-fit:contain;background:#ffffffc0;padding:3px;display:grid;place-items:center}.pass-symbol{background:#ffffff25;border-radius:9px;width:36px;height:36px;display:grid;place-items:center;font-size:20px}.pass-program{font-size:12px;opacity:.8;margin:8px 0 15px}.pass-stat{display:flex;justify-content:space-between;align-items:flex-start;gap:9px;margin-bottom:15px}.pass-stat label{display:block;font-size:11px;letter-spacing:.6px;opacity:.8;text-transform:uppercase;margin-bottom:3px}.pass-stat strong{font-size:21px}.pass-stat .reward{font-size:15px;text-align:right}.full-pass .stamps{display:grid;grid-template-columns:repeat(5,1fr);gap:9px;margin:17px 0}.full-pass .stamp{width:auto;aspect-ratio:1;font-size:17px}.qr{background:white;padding:7px;border-radius:9px;width:116px;height:116px;display:block;margin:auto;object-fit:contain}.qr.big{width:175px;height:175px;border:1px solid var(--line)}.pass-code{text-align:center;font-size:10px;letter-spacing:.7px;margin-top:5px}.phone-note{font-size:12px;text-align:center;color:var(--muted);padding:13px 3px 0}.wallet-actions{display:grid;gap:8px;margin-top:14px}.wallet{background:#141b19;color:#fff;border:none;padding:11px;border-radius:9px;font-size:14px;font-weight:700}.scanner-layout{grid-template-columns:minmax(0,1fr) minmax(270px,.8fr);align-items:start}.scan-box{min-height:210px;border:1px dashed #9cbea8;border-radius:12px;background:#f5faf6;display:grid;place-items:center;padding:20px;text-align:center;margin:16px 0}.scan-box video{width:100%;max-height:280px;object-fit:contain;border-radius:12px}.scan-symbol{font-size:37px;display:block;margin-bottom:10px}.scan-box p{color:var(--muted);line-height:1.5}.empty{padding:32px;text-align:center;color:var(--muted);line-height:1.7}.campaign-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.switch{display:flex;align-items:flex-start;gap:9px;font-size:14px;font-weight:650}.switch input{margin-top:4px}.campaign-card p{margin:9px 0;color:var(--muted);line-height:1.5}.business-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.business-icon{width:46px;height:46px;border-radius:12px;background:var(--pass);display:grid;place-items:center;color:#fff;font-size:24px}.business-title{display:flex;gap:10px;align-items:center;margin-bottom:18px}.stats-row{display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:13px;margin-top:13px}.stats-row strong{display:block;font-size:21px}.notice{padding:13px 15px;border:1px solid #f2d6aa;background:#fff8e9;color:#77531d;border-radius:11px;margin:12px 0;font-size:13px;line-height:1.5}.loading{min-height:100vh;display:grid;place-content:center;justify-items:center;gap:13px;color:var(--muted)}.loading h2{color:var(--ink)}.modal-backdrop{position:fixed;inset:0;z-index:40;background:#0c211e7a;display:flex;justify-content:center;align-items:center;padding:15px;overflow:auto}.modal{background:white;border-radius:18px;width:min(100%,510px);max-height:90vh;overflow:auto;padding:24px;box-shadow:0 20px 60px #1114}.modal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:15px}.close{border:0;background:#edf1ed;border-radius:50%;width:33px;height:33px;font-size:20px;color:var(--ink)}#toast{position:fixed;bottom:24px;right:24px;z-index:100;background:#153e2e;color:#fff;padding:14px 20px;border-radius:11px;max-width:calc(100vw - 36px);box-shadow:0 7px 20px #0002;display:none;line-height:1.5}#toast.error{background:#8b2e2e}.customer-view{max-width:520px;padding:30px 20px;margin:auto}.customer-view .card{margin-top:20px}.customer-view .brand{padding:0;color:var(--ink);justify-content:center}.customer-view .brand small{color:var(--muted)}.customer-view .phone{margin:25px auto}.customer-view .button-row{justify-content:center}.customer-view .card h2{margin-bottom:10px}.customer-view .card p{color:var(--muted);line-height:1.5}.menu-button{display:none}.mobile-overlay{display:none}.footnote{font-size:12px;color:var(--muted);line-height:1.5;margin-top:20px}.loading button{margin-top:15px}\r\n@media(max-width:1050px){.main{padding:0 22px 32px}.metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.template-grid,.business-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.layout{grid-template-columns:215px minmax(0,1fr)}}@media(max-width:760px){.layout{display:block}.sidebar{position:fixed;inset:0 auto 0 0;z-index:30;width:250px;transform:translateX(-102%);transition:transform .2s}.sidebar.open{transform:translateX(0)}.mobile-overlay.open{position:fixed;inset:0;background:#0006;display:block;z-index:25}.menu-button{display:inline-flex}.main{padding:0 15px 26px}.topbar{height:60px;margin-bottom:20px}.breadcrumb{font-size:12px}.page-head{flex-direction:column;align-items:stretch}.page-head h1{font-size:27px}.two,.editor,.scanner-layout{grid-template-columns:1fr}.preview{position:static}.metrics{gap:10px}.metric{padding:14px}.metric-value{font-size:28px}.template-grid,.business-grid,.campaign-grid{grid-template-columns:1fr 1fr;gap:10px}.banner{padding:17px;align-items:start}.banner .big-icon{font-size:26px}.banner h2{font-size:19px}.banner p{font-size:13px}.card{padding:15px}.search-row{flex-direction:column;align-items:stretch}.search-row input,.search-row select{max-width:none}.fields{grid-template-columns:1fr 1fr}.top-controls .pill{display:none}.full-pass .stamp{max-width:45px}}@media(max-width:420px){.template-grid,.business-grid,.campaign-grid{grid-template-columns:1fr}.fields{grid-template-columns:1fr}.page-head .button-row .btn{flex:1}.topbar .breadcrumb span{display:none}}\r\n.full-pass .stamps{grid-template-columns:repeat(5,minmax(0,1fr));justify-items:center}\r\n.full-pass .stamp{width:100%;max-width:42px;height:auto;aspect-ratio:1;min-height:28px}\r\n/* A family of distinct card layouts */\r\n.mini-pass,.full-pass{position:relative;overflow:hidden;isolation:isolate}\r\n.mini-counter{display:none;font-weight:850;letter-spacing:-1px}\r\n.mini-pass.style-bold,.full-pass.style-bold{background:linear-gradient(145deg,var(--pass) 60%,color-mix(in srgb,var(--pass),#000 26%) 60%);border-radius:18px}\r\n.mini-pass.style-bold .mini-counter{display:block;font-size:29px;line-height:1;color:var(--accent)}\r\n.style-bold .mini-title{font-size:14px;text-transform:uppercase;letter-spacing:1px}\r\n.full-pass.style-bold .pass-brand{font-size:17px;text-transform:uppercase;letter-spacing:.65px}\r\n.full-pass.style-bold .pass-stat{border-radius:12px;background:#ffffff12;padding:14px;align-items:center}\r\n.full-pass.style-bold .pass-stat strong{font-size:30px;color:var(--accent);font-weight:850}\r\n.full-pass.style-bold .pass-stat .reward strong{font-size:14px;color:#fff}\r\n.style-bold .stamp{border-radius:7px;border-color:#ffffff45}\r\n.style-minimal{color:#183329!important;background:var(--pass)!important;border:1px solid #d9e0d4;box-shadow:none}\r\n.style-minimal .mini-title,.style-minimal .pass-brand{color:var(--accent);font-weight:680}\r\n.style-minimal .mini-footer,.style-minimal .pass-stat{border-top:1px solid var(--accent);padding-top:12px}\r\n.style-minimal .stamp{border:1px solid var(--accent);border-radius:4px;color:var(--accent)}\r\n.style-minimal .stamp.filled{background:var(--accent);border-color:var(--accent);color:#fff}\r\n.style-minimal .pass-symbol{color:var(--accent);background:#e5e9da}\r\n.style-minimal .pass-program{opacity:1}\r\n.style-minimal .pass-stat strong{font-weight:650}\r\n.style-ticket{border:0!important;border-radius:10px; background:linear-gradient(0deg,color-mix(in srgb,var(--pass),#000 15%) 34%,var(--pass) 34%)}\r\n.style-ticket:before,.style-ticket:after{content:\"\";position:absolute;top:65%;width:18px;height:18px;border-radius:50%;background:#f4f6f5;z-index:2;transform:translateY(-50%);pointer-events:none}\r\n.style-ticket:before{left:-9px}.style-ticket:after{right:-9px}\r\n.style-ticket .mini-footer{border-top:1px dashed #ffffffa0;padding-top:10px}\r\n.style-ticket .pass-stat{background:#ffffff12;padding:12px;border-radius:9px}\r\n.style-ticket .stamps{border-bottom:2px dashed #ffffff7c;padding-bottom:18px}\r\n.style-ticket .stamp{border-radius:4px;aspect-ratio:1}\r\n.style-luxe{background:linear-gradient(150deg,var(--pass),#101d18);border:1px solid var(--accent);border-radius:16px;box-shadow:inset 0 0 0 3px #e5bd702a}\r\n.style-luxe:before{content:\"VIP\";position:absolute;top:8px;right:10px;font-size:10px;letter-spacing:2px;color:var(--accent);border:1px solid var(--accent);border-radius:4px;padding:3px 5px}\r\n.style-luxe .mini-title,.style-luxe .pass-brand{color:var(--accent);font-family:Georgia,serif;font-weight:normal}\r\n.style-luxe .pass-brand{margin-top:17px;font-size:25px}\r\n.style-luxe .pass-stat{border-top:1px solid #e5bd704d;border-bottom:1px solid #e5bd704d;padding:12px 0}\r\n.style-luxe .stamp{border-color:#e5bd7080;transform:rotate(45deg);border-radius:10px}\r\n.style-luxe .stamp.filled{color:#332512}\r\n.style-luxe .stamps{gap:14px;padding:3px 4px}\r\n.filter-chips{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:24px}.filter-chips button,.style-pick{border:1px solid var(--line);color:var(--ink);background:white;padding:10px 13px;border-radius:10px;font-weight:600}.filter-chips button.chosen,.style-pick.chosen{background:#d9f2b7;border-color:#91b66b;color:#274335}\r\n.template-section{margin-bottom:27px}.five-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.five-grid .template-card{padding:10px}.five-grid .mini-pass{min-height:155px;padding:12px}.five-grid .mini-title{font-size:13px}.five-grid .mini-footer{display:grid;gap:4px;font-size:10px}.five-grid .mini-footer strong{font-size:12px}.five-grid .stamp{width:17px;height:17px;font-size:9px}.style-picks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.style-pick{text-align:left}.style-pick small{display:block;font-size:11px;font-weight:500;margin-top:4px;line-height:1.3}.role-link{display:block;padding:9px 13px;text-decoration:none;color:#dcebe1;border:1px solid #426254;border-radius:8px;font-size:13px;margin-bottom:2px}.role-link:hover{background:#28483d}\r\n/* Marketing website */\r\n.marketing{background:#f8faf6;color:#17302a;font-family:inherit;min-height:100vh}.marketing p{line-height:1.6}.marketing-nav{display:flex;align-items:center;justify-content:space-between;gap:20px;max-width:1440px;margin:auto;padding:22px clamp(18px,5vw,76px);position:relative;z-index:2}.market-brand{font-size:24px;color:#142e29;text-decoration:none;padding:0;white-space:nowrap}.market-brand .brand-mark{font-size:23px}.marketing-nav nav{display:flex;gap:25px;align-items:center}.marketing-nav nav a,.market-footer a:not(.brand){color:#40594f;text-decoration:none;font-size:14px;font-weight:650}.marketing-nav nav a:hover{text-decoration:underline}.market-hero{max-width:1440px;margin:0 auto;padding:46px clamp(18px,5vw,76px) 75px;display:grid;grid-template-columns:minmax(0,1.03fr) minmax(0,1fr);align-items:center;gap:30px;min-height:580px}.hero-copy h1{font-size:clamp(47px,5.8vw,80px);line-height:1.01;letter-spacing:-4.8px;margin:19px 0 22px;font-weight:820}.hero-copy h1 span{color:#2b7657}.hero-copy p{max-width:580px;font-size:18px;color:#55685d}.market-kicker{display:inline-flex;align-items:center;gap:8px;color:#43755a;font-size:12px;text-transform:uppercase;font-weight:750;letter-spacing:.9px}.live-dot{width:8px;height:8px;border-radius:50%;background:#68a44d}.market-cta{background:#142e29;color:#f0ffda;border-radius:12px;padding:14px 21px;font-size:16px}.hero-copy .button-row{margin-top:25px}.hero-copy .btn.secondary{padding:14px 20px}.hero-trust{display:flex;gap:12px 17px;flex-wrap:wrap;margin-top:28px;color:#586b61;font-size:13px}.hero-visual{position:relative;min-height:490px;border-radius:30px;overflow:hidden;background:#dcefd0;isolation:isolate;display:grid;place-items:center}.hero-orbit{position:absolute;z-index:-1;width:620px;height:620px;border-radius:50%;border:1px solid #b7d5a3;box-shadow:0 0 0 34px #cce6b840,0 0 0 80px #b7d5a330}.hero-phone{position:relative;z-index:2;transform:rotate(-6deg);width:260px}.hero-phone .phone{margin:0;max-width:260px;padding:6px;border-radius:26px}.hero-phone .phone-screen{padding:12px 9px;min-height:360px;border-radius:20px}.hero-phone .phone-heading{font-size:17px}.hero-phone .full-pass{padding:13px}.hero-phone .pass-brand{font-size:16px}.hero-phone .full-pass .stamps{grid-template-columns:repeat(4,1fr);gap:7px;margin:10px 0}.hero-phone .qr{width:91px;height:91px}.hero-phone .phone-note{font-size:10px}.floating-brand{position:absolute;top:28px;left:25px;color:#2b513e;font-size:11px;letter-spacing:.6px;font-weight:800}.floating-brand span{font-weight:500}.marketing-pass{min-width:0}.floating-brand+.marketing-pass,.float-two{position:absolute;z-index:1;width:210px;box-shadow:1px 12px 40px #1a392844;border-radius:15px}.float-one{right:-12px;top:66px;transform:rotate(11deg)}.float-two{left:-24px;bottom:72px;transform:rotate(-13deg)}.float-tag{position:absolute;z-index:3;right:18px;bottom:21px;background:#fff;border:1px solid #cedecb;border-radius:14px;padding:10px 14px;display:flex;gap:10px;align-items:center;box-shadow:0 8px 20px #1f382921;font-size:12px}.float-tag strong{font-size:22px;color:#285e42;white-space:nowrap}.market-strip{border-top:1px solid #dce5d9;border-bottom:1px solid #dce5d9;padding:20px clamp(18px,5vw,76px);display:flex;align-items:center;gap:22px;justify-content:space-between;max-width:1440px;margin:auto}.market-strip>span{font-size:13px;color:#536b5e;font-weight:700;white-space:nowrap}.market-strip>div{display:flex;justify-content:flex-end;gap:22px;flex-wrap:wrap;color:#2a5140;font-weight:650;font-size:13px}.market-section{max-width:1440px;margin:auto;padding:75px clamp(18px,5vw,76px)}.market-section-head{display:grid;grid-template-columns:1.2fr 1fr;gap:35px;align-items:end;margin-bottom:30px}.market-section h2,.market-close h2{font-size:clamp(32px,4vw,53px);letter-spacing:-2px;line-height:1.07;margin-top:13px}.market-section-head p,.market-section>div>p{max-width:550px;color:#5a7062;font-size:17px}.market-category-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px}.market-cat{display:block;text-decoration:none;color:#19372b;padding:14px;background:#fff;border-radius:16px;border:1px solid #dfe7dc;box-shadow:0 3px 17px #1d39210b}.market-cat:hover{border-color:#86a985;transform:translateY(-2px)}.market-cat .mini-pass{min-height:155px}.market-cat h3{font-size:19px;margin:12px 0 3px}.market-cat p{font-size:13px;color:#677a6d;margin-bottom:12px;min-height:20px}.market-features{background:#16352b;color:#f0f8ed;border-radius:26px;max-width:1320px;margin:0 auto;display:grid;grid-template-columns:1fr 1.45fr;gap:30px;padding:50px}.market-features .market-kicker{color:#cbe99b}.market-features>div>p{color:#b8cdbd;margin-top:17px}.market-feature-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.market-feature-grid article{padding:16px;background:#22463a;border:1px solid #3b5e4f;border-radius:13px}.market-icon{display:grid;place-items:center;background:#d6f0a4;color:#1c3e2f;border-radius:10px;width:37px;height:37px;font-size:21px;font-weight:bold;margin-bottom:12px}.market-feature-grid h3{font-size:17px;margin-bottom:8px}.market-feature-grid p{font-size:14px;color:#c1d4c6}.market-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.market-steps article{border-top:2px solid #89ad82;padding:22px 6px}.step-no{font-size:33px;font-weight:800;color:#497653;letter-spacing:-1px}.market-steps h3{font-size:24px;margin:15px 0 8px}.market-steps p{color:#5a7062}.plans{background:#edf3e9;max-width:none}.market-plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;max-width:1288px;margin:auto}.market-plan-grid article{background:#fff;border:1px solid #d9e1d6;border-radius:17px;padding:24px;display:flex;flex-direction:column;align-items:flex-start}.market-plan-grid article.featured{background:#d9f1af;border-color:#a8c983}.market-plan-grid h3{font-size:26px;margin:16px 0 8px}.plan-price{font-size:30px;font-weight:800;letter-spacing:-1px}.market-plan-grid p{color:#627366;font-size:14px;margin:8px 0}.market-plan-grid ul{list-style:none;padding:0;margin:13px 0 23px;font-size:14px;line-height:2;flex:1}.market-plan-grid .btn{width:100%}.market-faq{display:grid;grid-template-columns:.8fr 1.2fr;gap:40px}.market-faq details{border-bottom:1px solid #dbe4d8;padding:15px 0}.market-faq summary{font-weight:700;cursor:pointer;font-size:17px}.market-faq details p{color:#5a7062;margin-top:12px}.market-close{background:#d8f0a6;text-align:center;padding:53px 20px}.market-close .btn{margin-top:22px;padding:14px 24px}.market-footer{max-width:1440px;margin:auto;padding:28px clamp(18px,5vw,76px);display:flex;align-items:center;justify-content:space-between;gap:25px;flex-wrap:wrap}.market-footer p{color:#5a7062;font-size:14px}.market-footer>div{display:flex;gap:17px;flex-wrap:wrap}.portal-error{min-height:65vh;text-align:center;padding:25px}.market-demo{padding-top:30px}.market-demo .editor{align-items:start}\r\n@media(max-width:1240px){.five-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.market-features{margin:0 20px}.market-category-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:950px){.marketing-nav nav{display:none}.market-hero{min-height:0;grid-template-columns:1fr 1fr;padding-top:18px;gap:15px}.hero-copy h1{font-size:clamp(41px,6vw,60px);letter-spacing:-2.8px}.hero-visual{min-height:440px}.hero-phone{width:230px}.float-one,.float-two{width:150px}.market-strip{display:block}.market-strip>div{justify-content:flex-start;margin-top:10px}.market-features{grid-template-columns:1fr;padding:30px}.market-category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.five-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:640px){.marketing-nav{padding:15px;gap:10px}.marketing-nav .brand{font-size:20px;gap:6px}.marketing-nav .brand-mark{width:32px;height:32px}.marketing-nav .button-row{gap:6px}.marketing-nav .btn{font-size:12px;padding:8px;min-height:35px}.marketing-nav .btn.secondary{display:none}.market-hero{grid-template-columns:1fr;padding:25px 16px 40px;gap:23px}.hero-copy h1{font-size:48px;letter-spacing:-2.5px}.hero-copy p{font-size:16px}.hero-visual{min-height:430px}.hero-trust{font-size:12px;gap:8px}.market-section{padding:44px 16px}.market-section-head{grid-template-columns:1fr;gap:12px}.market-section-head p{font-size:15px}.market-cat{padding:9px}.market-cat .mini-pass{padding:10px;min-height:135px}.market-cat h3{font-size:16px}.market-cat p{font-size:12px}.market-category-grid{gap:10px}.market-features{margin:0 12px;padding:25px 16px}.market-feature-grid,.market-steps,.market-plan-grid,.market-faq{grid-template-columns:1fr}.market-footer{padding:20px 16px}.market-demo .style-picks{grid-template-columns:repeat(2,1fr)}.market-close h2{font-size:34px}.five-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.five-grid .mini-pass{min-height:134px}.five-grid .mini-footer strong{font-size:11px}}\r\n\r\n/* Big4 Digital brand skin. Source reference: https://big4digital.com/\r\n   Brand red is #FF343B. Use a deeper red for white-on-red controls.\r\n   Merchant card colours remain independently customizable. */\r\n:root{\r\n  --brand-red:#ff343b;--brand-action:#d71e29;--brand-hover:#ba1720;\r\n  --bg:#101010;--surface:#1a1a1a;--surface-2:#242424;--ink:#f7f7f7;\r\n  --muted:#b9b9b9;--line:#353535;--green:var(--brand-red);\r\n  --light:#392022;--dark:#080808;--lime:var(--brand-red);--white:#fff;\r\n  --shadow:0 6px 20px #0003; color-scheme:dark;\r\n}\r\nbody{background:var(--bg);color:var(--ink)}\r\na{color:var(--brand-red)}\r\ninput,select,textarea{background:#111;color:var(--ink);border-color:var(--line)}\r\ninput:focus,select:focus,textarea:focus{border-color:var(--brand-red);box-shadow:0 0 0 3px #ff343b30}\r\nbutton:focus-visible,a:focus-visible{outline-color:#ff777b}\r\n.sidebar{background:#080808;color:#f1f1f1;border-right:1px solid #313131}\r\n.brand-mark{background:var(--brand-red);color:#0b0b0b}\r\n.brand small,.workspace label,.nav-group{color:#acacac}\r\n.workspace{background:#171717;border-color:#363636}\r\n.workspace option{background:#171717;color:#fff}\r\n.nav button,.role-link{color:#d9d9d9}\r\n.nav button:hover,.role-link:hover{background:#242424}\r\n.nav button.active{background:var(--brand-red);color:#080808;font-weight:750}\r\n.sidebar-foot{background:#141414;border-color:#323232;color:#c4c4c4}\r\n.sidebar-foot strong{color:#ff7479}\r\n.role-link{border-color:#373737}\r\n.topbar{border-color:var(--line)}\r\n.pill{background:#3b2022;color:#ff9da0}\r\n.avatar{background:#392022;color:#ff898e}\r\n.btn{background:var(--brand-action);color:#fff}\r\n.btn:hover{filter:none;background:var(--brand-hover)}\r\n.btn.secondary{background:#222;color:#f7f7f7;border-color:#484848}\r\n.btn.secondary:hover{background:#303030}\r\n.btn.ghost{color:#ff888c;border-color:#a33e43}\r\n.btn.ghost:hover{background:#3b2022}\r\n.btn.danger{background:#8e1c26;color:#fff}\r\n.banner{background:linear-gradient(100deg,#351719,#1a1a1a);border-color:#683237}\r\n.banner p{color:#ddd}\r\n.card,.modal{background:var(--surface);border-color:var(--line)}\r\n.bar{background:#9f343a}\r\n.bar-item:nth-last-child(1) .bar{background:var(--brand-red)}\r\n.list-row,td{border-color:var(--line)}\r\n.initial{background:#3d2022;color:#ff9297}\r\n.status{background:#303030;color:#dedede}\r\n.status.good{background:#183b2a;color:#94e9b7}\r\n.status.warn{background:#473416;color:#ffdb99}\r\n.template-card:hover{border-color:var(--brand-red)}\r\n.scan-box{background:#171717;border-color:#a43d43}\r\n.notice{background:#3a2b17;border-color:#79552c;color:#ffe0a8}\r\n.close{background:#333;color:#fff}\r\n#toast{background:#202020;border:1px solid #5d5d5d;color:#fff}\r\n#toast.error{background:#831b25;border-color:#b83b44}\r\n.modal-backdrop{background:#000a}\r\n.filter-chips button,.style-pick{background:#242424;color:#f0f0f0;border-color:#444}\r\n.filter-chips button:hover,.style-pick:hover{border-color:#ff343b}\r\n.filter-chips button.chosen,.style-pick.chosen{background:#3d2022;border-color:var(--brand-red);color:#ffadb0}\r\n.phone{background:#0a0a0a;border-color:#444;box-shadow:0 14px 32px #0006}\r\n.phone-screen{background:#f4f4f4;color:#141414;color-scheme:light}\r\n.phone-note{color:#585858}\r\n.wallet{background:#141414;color:#fff}\r\n.style-ticket:before,.style-ticket:after{background:#f4f4f4}\r\n.style-minimal{color:#262626!important}\r\n.style-minimal .pass-symbol{background:#ececec}\r\n.style-luxe{background:linear-gradient(150deg,var(--pass),#111)}\r\n/* Marketing */\r\n.marketing{color:var(--ink);background:#090909}\r\n.marketing-nav{border-bottom:1px solid #242424}\r\n.market-brand{color:#fff}\r\n.marketing-nav nav a,.market-footer a:not(.brand){color:#d7d7d7}\r\n.marketing-nav nav a:hover,.market-footer a:not(.brand):hover{color:var(--brand-red)}\r\n.hero-copy h1{font-weight:790}\r\n.hero-copy h1 span{color:var(--brand-red)}\r\n.hero-copy p,.hero-trust{color:#c0c0c0}\r\n.market-kicker{color:var(--brand-red);letter-spacing:1.3px}\r\n.live-dot{background:var(--brand-red);box-shadow:0 0 15px #ff343b88}\r\n.market-cta{background:var(--brand-action);color:#fff}\r\n.hero-visual{background:radial-gradient(ellipse at 70% 50%,#4a171b 0%,#211112 45%,#101010 78%);border:1px solid #48292b}\r\n.hero-orbit{border-color:#94383b;box-shadow:0 0 0 34px #ff343b12,0 0 0 80px #ff343b08}\r\n.floating-brand{color:#ffb8bb}\r\n.float-tag{background:#222;border-color:#555;color:#fff;box-shadow:0 8px 20px #0006}\r\n.float-tag strong{color:#ff7d83}\r\n.market-strip{border-color:#333}\r\n.market-strip>span,.market-strip>div{color:#c6c6c6}\r\n.market-section-head p,.market-section>div>p,.market-steps p,.market-faq details p{color:#bfbfbf}\r\n.market-cat{background:#1a1a1a;color:#fff;border-color:#333}\r\n.market-cat:hover{border-color:var(--brand-red)}\r\n.market-cat p{color:#bdbdbd}\r\n.market-features{background:#141414;color:#fff;border:1px solid #383838}\r\n.market-features .market-kicker{color:var(--brand-red)}\r\n.market-features>div>p{color:#c6c6c6}\r\n.market-feature-grid article{background:#202020;border-color:#393939}\r\n.market-icon{background:var(--brand-red);color:#101010}\r\n.market-feature-grid p{color:#c7c7c7}\r\n.market-steps article{border-color:var(--brand-red)}\r\n.step-no{color:var(--brand-red)}\r\n.plans{background:#111}\r\n.market-plan-grid article{background:#1b1b1b;border-color:#393939}\r\n.market-plan-grid article.featured{background:#33191b;border-color:#a43d43}\r\n.market-plan-grid p{color:#c9c9c9}\r\n.market-faq details{border-color:#353535}\r\n.market-close{background:linear-gradient(125deg,#53171c,#191515 70%);border-top:1px solid #703335}\r\n.market-footer{border-top:1px solid #2c2c2c}\r\n.market-footer p{color:#bdbdbd}\r\n.marketing-nav{flex-wrap:nowrap;padding:16px clamp(16px,4vw,56px)}\r\n.market-nav-brand-group{display:flex;align-items:center;gap:12px;min-width:0;flex-shrink:0}\r\n.big4-back-wrap{display:flex;align-items:center;gap:10px;flex-shrink:0}\r\n.big4-back-pill{display:inline-flex;align-items:center;gap:6px;padding:7px 13px;border-radius:999px;background:#191919;border:1px solid #3a3a3a;color:#fff!important;text-decoration:none;font-size:12.5px;font-weight:650;white-space:nowrap;transition:border-color .2s,color .2s}\r\n.big4-back-pill:hover{border-color:var(--brand-red);color:var(--brand-red)!important}\r\n.big4-parent-logo{display:inline-flex;align-items:center;text-decoration:none;flex-shrink:0}\r\n.nav-divider{width:1px;height:22px;background:#333;flex-shrink:0}\r\n.marketing-nav nav{gap:18px;flex-wrap:wrap;justify-content:center}\r\n.marketing-nav nav a{white-space:nowrap}\r\n.nav-cta-group{flex-wrap:nowrap;align-items:center}\r\n.market-burger{display:none;min-width:42px;padding:8px 12px;font-size:18px;line-height:1}\r\n.market-drawer{background:#0e0e0e;border-bottom:1px solid #2d2d2d;padding:16px 20px 22px;position:relative;z-index:20}\r\n.market-drawer[hidden]{display:none}\r\n.market-drawer-top{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid #262626;margin-bottom:12px}\r\n.market-drawer-links{display:grid;grid-template-columns:1fr 1fr;gap:8px 14px}\r\n.market-drawer-links a{color:#f1f1f1;text-decoration:none;font-size:14px;font-weight:600;padding:8px 4px;border-bottom:1px solid #1e1e1e}\r\n.market-drawer-links a:hover{color:var(--brand-red)}\r\n.market-strip>div a{color:inherit;text-decoration:none;padding:4px 8px;border-radius:8px;transition:color .2s,background .2s}\r\n.market-strip>div a:hover{color:var(--brand-red);background:#1b1b1b}\r\n.cardtype-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}\r\n.cardtype-card{display:flex;flex-direction:column;gap:12px}\r\n.cardtype-card h3,.cardtype-card h2{font-size:20px;margin:4px 0 0}\r\n.cardtype-card p{flex:1;color:#bdbdbd;font-size:14px;margin:0}\r\n.cat-visual-link{display:block;color:inherit;text-decoration:none}\r\n.cat-actions{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:10px}\r\n.cat-actions a{text-decoration:none}\r\n.cat-demo-link{font-size:12.5px;font-weight:650;color:#ff8a8e}\r\n.seo-hero{padding-top:46px;padding-bottom:26px}\r\n.seo-hero h1{font-size:clamp(34px,4.5vw,56px);letter-spacing:-1.8px;line-height:1.08;margin-top:14px;max-width:860px}\r\n.seo-lead{margin-top:16px;font-size:17px;color:#c7c7c7;max-width:740px}\r\n.seo-bullets{list-style:none;padding:0;margin:16px 0 20px;display:grid;gap:10px;color:#d6d6d6;line-height:1.5}\r\n.market-footer{max-width:none;display:block;background:#070707;padding:46px clamp(16px,5vw,76px)}\r\n.market-footer-grid{max-width:1360px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:28px;align-items:start}\r\n.market-footer-logos{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:14px}\r\n.market-footer-brand p{max-width:400px;margin:0 0 16px}\r\n.market-footer-brand p a{color:#fff;font-weight:650}\r\n.market-footer-grid h4{margin:0 0 12px;font-size:12px;text-transform:uppercase;letter-spacing:1.2px;color:#ff6a6f}\r\n.market-footer-grid ul{list-style:none;padding:0;margin:0;display:grid;gap:9px}\r\n@media(max-width:1380px){.marketing-nav{padding:14px 20px;gap:12px}.market-nav-brand-group{gap:8px}.big4-back-pill{padding:6px 10px;font-size:12px}.market-brand{font-size:20px}.marketing-nav nav{gap:12px}.marketing-nav nav a{font-size:13px}.marketing-nav .btn{padding:8px 12px;font-size:13px}}\r\n@media(max-width:1120px){.marketing-nav nav{display:none}.marketing-nav .btn.secondary.market-burger{display:inline-flex}}\r\n@media(max-width:950px){.cardtype-grid{grid-template-columns:1fr}.market-footer-grid{grid-template-columns:1fr 1fr}}\r\n@media(max-width:640px){.marketing-nav{padding:10px 14px 12px;gap:10px;flex-wrap:wrap}.market-nav-brand-group{display:contents}.big4-back-wrap{order:-1;width:100%;justify-content:space-between;padding-bottom:9px;border-bottom:1px solid #242424}.big4-back-pill{padding:6px 10px;font-size:11.5px}.nav-divider{display:none}.marketing-nav .btn.secondary.nav-signin{display:none}.marketing-nav .btn.secondary.market-burger{display:inline-flex}.market-footer-grid{grid-template-columns:1fr}.market-drawer-links{grid-template-columns:1fr}}\r\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important}}\r\n";
const APP_JS="const STYLES=[{id:'classic',name:'Signature',description:'Classic stamp grid'},{id:'bold',name:'Bold Club',description:'Big brand, big rewards'},{id:'minimal',name:'Minimal',description:'Clean and timeless'},{id:'ticket',name:'Ticket',description:'Collectible ticket design'},{id:'luxe',name:'Luxe',description:'Premium membership feel'}];\r\nconst INDUSTRIES=[\r\n {id:'cafe',category:'Café',name:'Coffee Club',symbol:'☕',color:'#234c45',accent:'#eebb86',mode:'stamps',threshold:8,reward:'Free coffee',headline:'Café & Coffee Shop Customer Loyalty Software',summary:'Replace paper coffee punch cards with branded digital stamp cards customers open right from a counter QR code.',bullets:['Classic 8-stamp coffee club rewards with your café logo and colors','Birthday bonus stamps and friend referral links on every member pass','Duplicate-proof staff counter scanning via phone camera or card code']},\r\n {id:'restaurant',category:'Restaurant',name:'Dine & Delight',symbol:'🍴',color:'#a23829',accent:'#ffd097',mode:'points',threshold:100,reward:'15% off your meal',headline:'Restaurant Customer Loyalty Software & Points Cards',summary:'Bring diners back with flexible spend-to-points rewards, branded digital passes, and simple counter staff permissions.',bullets:['Points balance tracking (100 points for 15% off a meal)','Instant QR enrollment at the table or receipt without app downloads','Owner analytics for active regulars, redemptions, and win-back lists']},\r\n {id:'salon',category:'Salon',name:'Beauty Circle',symbol:'✂',color:'#814765',accent:'#fbd4d8',mode:'stamps',threshold:5,reward:'20% off a service',headline:'Salon & Spa Digital Loyalty Card Software',summary:'Keep salon clients returning between appointments with five customizable card styles and automated referral tracking.',bullets:['Visit milestone rewards (5 visits for 20% off next service)','Custom salon palette, symbol, and logo preview across all 5 card layouts','Front-desk staff scanner isolated from owner pricing and settings']},\r\n {id:'clinic',category:'Clinic',name:'Care Membership',symbol:'✚',color:'#28617d',accent:'#a1e9ef',mode:'visits',threshold:6,reward:'Membership milestone',headline:'Privacy-First Clinic Membership & Loyalty Cards',summary:'Reward routine wellness visits with clean visit-count membership passes designed to exclude all medical or diagnostic data.',bullets:['Visit-only counters with automatic rejection of patient IDs or clinical terms','High-entropy QR member tokens and consent capture at enrollment','Separate workspace access for front-desk staff and clinic managers']},\r\n {id:'retail',category:'Retail',name:'Shop & Save',symbol:'✦',color:'#393777',accent:'#d3caff',mode:'points',threshold:100,reward:'PKR 500 voucher',headline:'Retail Store Digital Loyalty & Points Software',summary:'Turn walk-in shoppers into repeat store members with branded web loyalty cards, points milestones, and audited staff redemptions.',bullets:['Configurable points targets and store voucher rewards','Multi-workspace super admin support for retail groups and brands','CSV activity export and audited point adjustments with reason tracking']},\r\n {id:'gym',category:'Gym',name:'Move Club',symbol:'⚡',color:'#293440',accent:'#cdf46c',mode:'visits',threshold:10,reward:'Guest day pass',headline:'Gym & Fitness Check-In Loyalty Software',summary:'Motivate consistent gym attendance using branded digital visit passes, guest day-pass milestones, and quick front-desk QR scans.',bullets:['10-visit attendance milestones and customizable guest day-pass rewards','Inactive-member detection list to spot members dropping off after 21+ days','Zero app install required for members — works directly in mobile browsers']},\r\n {id:'bakery',category:'Bakery',name:'Fresh Rewards',symbol:'🥐',color:'#7c493a',accent:'#f8d3ae',mode:'stamps',threshold:6,reward:'Free pastry',headline:'Bakery & Patisserie Digital Stamp Card Software',summary:'Give daily pastry and bread shoppers a fast QR stamp card tailored to warm bakery branding and quick counter queues.',bullets:['Short 6-stamp reward loops ideal for high-frequency bakery purchases','Five visual card styles including Collectible Ticket and Signature grids','Idempotent counter credit protection during busy morning rush hours']},\r\n {id:'other',category:'Other',name:'Your Rewards',symbol:'★',color:'#174b76',accent:'#d4eafa',mode:'stamps',threshold:10,reward:'Special reward',headline:'Customer Loyalty Software for Every Local Business',summary:'Start from flexible stamp, points, or visit templates and tailor every color, icon, threshold, and reward to match your brand.',bullets:['Switch freely between stamps, points, and visits modes in the card studio','Role-separated Super Admin, Business Owner, and Staff Scanner portals','Atomic MySQL ledger with duplicate-retry safety and CSV reporting']}\r\n];\r\nfunction variant(t,sty){let palettes={classic:[t.color,t.accent],bold:[t.color,t.accent],minimal:['#faf8f2',t.color],ticket:[t.color,t.accent],luxe:['#18231f','#e5bd70']},[color,accent]=palettes[sty]||palettes.classic;return {...t,designStyle:sty,color,accent,unit:t.mode==='points'?'points':t.mode==='visits'?'visits':'stamps'}}\r\nfunction big4Mark(){return '<svg width=\"112\" height=\"22\" viewBox=\"0 0 112 22\" fill=\"none\" aria-hidden=\"true\"><rect x=\"0\" y=\"3\" width=\"16\" height=\"16\" rx=\"4\" fill=\"#FF343B\"/><path d=\"M5 7h4.2c1.8 0 2.8.8 2.8 2.1 0 .9-.5 1.5-1.3 1.8 1 .3 1.6 1 1.6 2 0 1.4-1.1 2.2-3 2.2H5V7zm2.1 3.1h1.7c.7 0 1.1-.3 1.1-.8s-.4-.8-1.1-.8H7.1v1.6zm0 3.3h1.9c.8 0 1.2-.3 1.2-.9s-.4-.9-1.2-.9H7.1v1.8z\" fill=\"#fff\"/><text x=\"22\" y=\"16\" fill=\"#fff\" font-family=\"Inter,system-ui,sans-serif\" font-weight=\"800\" font-size=\"13\" letter-spacing=\"0.4\">BIG4<tspan fill=\"#FF343B\">DIGITAL</tspan></text></svg>'}\r\nfunction landingNav(){\r\n return '<header class=\"marketing-nav\">'\r\n +'<div class=\"market-nav-brand-group\">'\r\n +'<div class=\"big4-back-wrap\">'\r\n +'<a class=\"big4-parent-logo\" href=\"https://big4digital.com/\" aria-label=\"Big4Digital parent website\">'+big4Mark()+'</a>'\r\n +'<a class=\"big4-back-pill\" href=\"https://big4digital.com/\" title=\"Return to Big4Digital.com\">&larr; Back to Big4Digital</a>'\r\n +'</div>'\r\n +'<span class=\"nav-divider\" aria-hidden=\"true\"></span>'\r\n +'<a class=\"brand market-brand\" href=\"/\"><span class=\"brand-mark\">L</span><span>LoyalLoop</span></a>'\r\n +'</div>'\r\n +'<nav aria-label=\"Product navigation\">'\r\n +'<a href=\"/#card-types\">Card Types</a>'\r\n +'<a href=\"/#industries\">Industries</a>'\r\n +'<a href=\"/#features\">Features</a>'\r\n +'<a href=\"/#how\">How It Works</a>'\r\n +'<a href=\"/#pricing\">Pricing</a>'\r\n +'<a href=\"/#faq\">FAQ</a>'\r\n +'</nav>'\r\n +'<div class=\"button-row nav-cta-group\">'\r\n +'<a class=\"btn secondary nav-signin\" href=\"/business\">Sign In</a>'\r\n +'<a class=\"btn nav-demo\" href=\"/demo\">Free Demo</a>'\r\n +'<button type=\"button\" class=\"btn secondary market-burger\" id=\"marketBurger\" aria-label=\"Open menu\" aria-expanded=\"false\">&#9776;</button>'\r\n +'</div>'\r\n +'</header>'\r\n +'<div class=\"market-drawer\" id=\"marketDrawer\" hidden>'\r\n +'<div class=\"market-drawer-top\">'\r\n +'<a class=\"big4-parent-logo\" href=\"https://big4digital.com/\" aria-label=\"Big4Digital parent website\">'+big4Mark()+'</a>'\r\n +'<a class=\"big4-back-pill\" href=\"https://big4digital.com/\">&larr; Back to Big4Digital</a>'\r\n +'</div>'\r\n +'<nav class=\"market-drawer-links\" aria-label=\"Mobile product navigation\">'\r\n +'<a href=\"/\">LoyalLoop Home</a>'\r\n +'<a href=\"/#card-types\">Card Types</a>'\r\n +'<a href=\"/digital-loyalty-cards\">Digital Loyalty Cards</a>'\r\n +'<a href=\"/qr-loyalty-cards\">QR Loyalty Cards</a>'\r\n +'<a href=\"/#industries\">Industries</a>'\r\n +'<a href=\"/#features\">Features</a>'\r\n +'<a href=\"/#how\">How It Works</a>'\r\n +'<a href=\"/#pricing\">Pricing</a>'\r\n +'<a href=\"/#faq\">FAQ</a>'\r\n +'</nav>'\r\n +'<div class=\"button-row\" style=\"margin-top:14px\">'\r\n +'<a class=\"btn secondary\" style=\"flex:1\" href=\"/business\">Sign In</a>'\r\n +'<a class=\"btn\" style=\"flex:1\" href=\"/demo\">Free Demo</a>'\r\n +'</div>'\r\n +'</div>';\r\n}\r\nfunction landingFooter(){\r\n return '<footer class=\"market-footer\">'\r\n +'<div class=\"market-footer-grid\">'\r\n +'<div class=\"market-footer-brand\">'\r\n +'<div class=\"market-footer-logos\">'\r\n +'<a class=\"big4-parent-logo\" href=\"https://big4digital.com/\" aria-label=\"Big4Digital parent website\">'+big4Mark()+'</a>'\r\n +'<a class=\"brand market-brand\" href=\"/\"><span class=\"brand-mark\">L</span><span>LoyalLoop</span></a>'\r\n +'</div>'\r\n +'<p>Customer loyalty software by <a href=\"https://big4digital.com/\">Big4Digital</a>. Branded web QR loyalty cards, 40 starter templates, and counter verification.<br><small>Web QR cards, merchant portals, and MySQL ledger are active. Native Apple/Google Wallet passes and automated billing are pending approval.</small></p>'\r\n +'<a class=\"big4-back-pill\" href=\"https://big4digital.com/\">&larr; Back to Big4Digital</a>'\r\n +'</div>'\r\n +'<div><h4>Product</h4><ul>'\r\n +'<li><a href=\"/#card-types\">Card Types</a></li>'\r\n +'<li><a href=\"/digital-loyalty-cards\">Digital Loyalty Cards</a></li>'\r\n +'<li><a href=\"/qr-loyalty-cards\">QR Loyalty Cards</a></li>'\r\n +'<li><a href=\"/#industries\">Industries</a></li>'\r\n +'<li><a href=\"/#features\">Features</a></li>'\r\n +'<li><a href=\"/#how\">How It Works</a></li>'\r\n +'<li><a href=\"/#pricing\">Pricing</a></li>'\r\n +'<li><a href=\"/#faq\">FAQ</a></li>'\r\n +'</ul></div>'\r\n +'<div><h4>Big4Digital</h4><ul>'\r\n +'<li><a href=\"https://big4digital.com/\">Home</a></li>'\r\n +'<li><a href=\"https://big4digital.com/software/\">Software</a></li>'\r\n +'<li><a href=\"https://big4digital.com/contact-us\">Contact</a></li>'\r\n +'<li><a href=\"/privacy\">Privacy</a></li>'\r\n +'<li><a href=\"https://big4digital.com/contact-us\">Support</a></li>'\r\n +'</ul></div>'\r\n +'<div><h4>Workspaces</h4><ul>'\r\n +'<li><a href=\"/demo\">Free Demo</a></li>'\r\n +'<li><a href=\"/business\">Sign In (Business)</a></li>'\r\n +'<li><a href=\"/staff\">Staff Scanner</a></li>'\r\n +'<li><a href=\"/admin\">Super Admin</a></li>'\r\n +'</ul></div>'\r\n +'</div>'\r\n +'</footer>';\r\n}\r\nfunction heroPass(t,style,extra=''){let b={...variant(t,style),name:t.name};return '<div class=\"marketing-pass '+extra+'\">'+miniPass(b)+'</div>'}\r\nfunction marketingHome(){\r\n let categories=INDUSTRIES;\r\n let cardTypes=[\r\n  ['Digital Stamp Cards','Classic collect-and-redeem stamp grids (for example buy 7 coffees, 8th free) ideal for cafés, bakeries, and salons.',variant(INDUSTRIES[0],'classic')],\r\n  ['Digital Points Cards','Reward spend or ticket size with points targets (100 points for a dining discount or retail voucher).',variant(INDUSTRIES[4],'bold')],\r\n  ['Visit & Membership Passes','Track recurring check-ins at gyms or wellness clinics (non-medical visit counts only) with clear reward milestones.',variant(INDUSTRIES[3],'luxe')]\r\n ];\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main>'\r\n +'<section class=\"market-hero\"><div class=\"hero-copy\">'\r\n +'<div class=\"market-kicker\"><span class=\"live-dot\"></span> Customer loyalty software by Big4Digital</div>'\r\n +'<h1>Customer Loyalty Software That Turns Visits Into Regulars.</h1>'\r\n +'<p>Create branded digital loyalty cards and QR membership passes without requiring customers to install an app. Built for cafés, restaurants, salons, clinics, retail stores, and gyms.</p>'\r\n +'<div class=\"button-row\"><a class=\"btn market-cta\" href=\"/demo\">Free Demo</a><a class=\"btn secondary\" href=\"/business\">Sign In</a><a class=\"btn ghost\" href=\"#how\">How It Works</a></div>'\r\n +'<div class=\"hero-trust\"><span>✓ 8 industry categories</span><span>✓ 40 starter card designs</span><span>✓ Browser QR loyalty cards</span><span>✓ Duplicate-safe MySQL tracking</span></div>'\r\n +'</div><div class=\"hero-visual\"><div class=\"hero-orbit\"></div><div class=\"floating-brand\">THE DAILY BREW <span>• MEMBERSHIP</span></div>'+heroPass(INDUSTRIES[4],'luxe','float-one')+heroPass(INDUSTRIES[2],'ticket','float-two')+'<div class=\"hero-phone\">'+pass({...INDUSTRIES[0],name:'The Daily Brew',program:'Coffee Club',designStyle:'bold',unit:'stamps',color:'#202020',accent:'#ff6268'},{name:'Sample member',balance:5,code:'LL-DEMO000000'})+'</div><div class=\"float-tag\"><strong>5 / 8</strong><span>Sample stamp balance preview</span></div></div></section>'\r\n +'<section class=\"market-strip\"><span>Built around your business</span><div>'+categories.map(t=>'<a href=\"/industries/'+t.id+'\">'+esc(t.symbol)+' '+esc(t.category)+'</a>').join('')+'</div></section>'\r\n +'<section id=\"card-types\" class=\"market-section\"><div class=\"market-section-head\"><div><span class=\"market-kicker\">CARD TYPES</span><h2>Choose stamp, points,<br>or visit loyalty cards.</h2></div><div><p>Match your checkout cadence with three proven reward mechanics across five visual card layouts. <a href=\"/digital-loyalty-cards\">Compare digital loyalty card types &rarr;</a></p></div></div>'\r\n +'<div class=\"cardtype-grid\">'+cardTypes.map(([title,desc,card])=>'<article class=\"market-cat cardtype-card\">'+miniPass(card)+'<h3>'+title+'</h3><p>'+desc+'</p><div class=\"button-row\"><a class=\"btn small-btn\" href=\"/demo?industry='+card.id+'\">Customize</a><a class=\"btn secondary small-btn\" href=\"/digital-loyalty-cards\">Learn more</a></div></article>').join('')+'</div></section>'\r\n +'<section id=\"industries\" class=\"market-section\"><div class=\"market-section-head\"><div><span class=\"market-kicker\">INDUSTRIES</span><h2>Eight industries.<br>Forty card designs.</h2></div><p>Start with an industry template pre-configured with reward rules, then upload your logo and brand palette.</p></div>'\r\n +'<div class=\"market-category-grid\">'+categories.map((t,i)=>'<div class=\"market-cat\"><a class=\"cat-visual-link\" href=\"/industries/'+t.id+'\">'+heroPass(t,STYLES[i%5].id)+'<h3>'+esc(t.category)+'</h3><p>'+esc(t.reward)+'</p></a><div class=\"cat-actions\"><a class=\"pill\" href=\"/industries/'+t.id+'\">Guide</a><a class=\"cat-demo-link\" href=\"/demo?industry='+t.id+'\">Try demo &rarr;</a></div></div>').join('')+'</div></section>'\r\n +'<section id=\"features\" class=\"market-features market-section\"><div><span class=\"market-kicker\">FEATURES</span><h2>Not just a card.<br>Counter-ready loyalty.</h2><p>Designed around fast enrollment, clean owner visibility, and strict role isolation between admins, merchants, and staff.</p><div style=\"margin-top:18px\"><a class=\"btn\" href=\"/qr-loyalty-cards\">Explore QR Loyalty Cards &rarr;</a></div></div>'\r\n +'<div class=\"market-feature-grid\">'+[['⌗','QR loyalty cards & scanner','Display a signup QR at your counter and earn or redeem using a phone camera or manual card code.'],['◈','Brand & layout studio','Switch across Signature, Bold Club, Minimal, Collectible Ticket, and Luxe styles with custom logos and hex colors.'],['♟','Retention & activity insights','Review 7-day check-ins, reward-ready members, inactive member lists, and CSV transaction exports.'],['✦','Birthday & referral rules','Award annual birthday bonuses and reward first-visit friend referrals automatically in MySQL.'],['▦','Isolated role workspaces','Separate Super Admin, Business Owner, and Staff Scanner views backed by server-verified sessions and CSRF checks.'],['◎','Honest Wallet & billing status','Instant mobile-browser web cards work today; native Apple/Google Wallet passes and live billing await issuer approval.']].map(([i,t,d])=>'<article><span class=\"market-icon\">'+i+'</span><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></section>'\r\n +'<section id=\"how\" class=\"market-section\"><div class=\"market-section-head\"><div><span class=\"market-kicker\">HOW IT WORKS</span><h2>From first QR scan<br>to repeat reward.</h2></div><p>Launch a clean web loyalty program in three steps without making customers download an app.</p></div>'\r\n +'<div class=\"market-steps\">'+[['Design your card','Choose an industry template and card style, upload your logo, and set your stamp, points, or visit reward goal.'],['Enable your team','Provision your business workspace and invite counter staff with scanner-only email credentials.'],['Scan & reward safely','Customers join via QR with explicit consent; staff scan cards with duplicate-retry protection.']].map(([t,d],i)=>'<article><div class=\"step-no\">0'+(i+1)+'</div><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></section>'\r\n +'<section id=\"pricing\" class=\"market-section plans\"><div class=\"market-section-head\"><div><span class=\"market-kicker\">PRICING</span><h2>Start with a free demo.<br>Grow cleanly.</h2></div><p>Proposed launch tiers shown transparently — automated online card billing is not enabled yet.</p></div>'\r\n +'<div class=\"market-plan-grid\">'+[['Starter','Free Demo','Preview & single-brand testing','Interactive card designer','All 8 industry templates','QR enrollment & staff scanner'],['Growth','Pending Launch','For active single-location brands','40 card layout combinations','Birthday & referral automation','Retention insights & CSV export'],['Pro','Pending Launch','For multi-branch groups','Super Admin workspace hub','Multi-tenant team access control','Manual plan provisioning via Big4Digital']].map((p,i)=>'<article class=\"'+(i===1?'featured':'')+'\"><span class=\"pill\">'+(i===1?'Most Popular Plan':p[0])+'</span><h3>'+p[0]+'</h3><div class=\"plan-price\">'+p[1]+'</div><p>'+p[2]+'</p><ul>'+p.slice(3).map(x=>'<li>✓ '+x+'</li>').join('')+'</ul><a href=\"/demo\" class=\"btn '+(i===1?'':'secondary')+'\">Try Free Demo</a></article>').join('')+'</div></section>'\r\n +'<section id=\"faq\" class=\"market-section market-faq\"><div><span class=\"market-kicker\">FAQ</span><h2>Common questions<br>answered clearly.</h2></div><div>'\r\n +[['Do customers need to install a mobile app?','No. Members open their digital loyalty card directly in their phone browser from your signup QR link.'],['Are Apple Wallet and Google Wallet active?','Web QR loyalty cards are active right now. Native Apple Wallet and Google Wallet issuer APIs are intentionally not enabled yet until certificates and issuer accounts are configured.'],['How do QR loyalty cards stop duplicate stamps?','Each checkout action carries a unique operation ID enforced in MySQL, so accidental network retries never double-credit or double-redeem.'],['Can clinic loyalty cards store medical history?','No. Clinic cards track non-medical visit counts only and block patient or diagnostic terms by design.'],['How is staff access isolated from owner settings?','Staff sign in to the Staff Scanner portal with scanner-only permissions and cannot edit card branding, export lists, or manage other businesses.'],['How do I return to the main Big4Digital website?','Use the Back to Big4Digital button or Big4Digital logo in the top header or footer on any page.']].map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')\r\n +'</div></section>'\r\n +'<section class=\"market-close\"><h2>Give customers a simple reason to come back.</h2><div class=\"button-row\" style=\"justify-content:center;margin-top:20px\"><a class=\"btn\" href=\"/demo\">Launch Free Demo</a><a class=\"btn secondary\" href=\"https://big4digital.com/contact-us\">Contact Big4Digital</a></div></section>'\r\n +'</main>'+landingFooter()+'</div>';\r\n}\r\nfunction marketingCardTypes(){\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main>'\r\n +'<section class=\"market-section seo-hero\"><span class=\"market-kicker\">DIGITAL LOYALTY CARDS</span><h1>Digital Loyalty Cards for Modern Counter Businesses</h1><p class=\"seo-lead\">Offer browser-accessible digital loyalty cards in stamp, points, or visit modes — customized with your logo and ready across five layouts without app downloads.</p><div class=\"button-row\" style=\"margin-top:20px\"><a class=\"btn\" href=\"/demo\">Customize in Free Demo</a><a class=\"btn secondary\" href=\"/qr-loyalty-cards\">See QR Workflows</a><a class=\"btn ghost\" href=\"https://big4digital.com/\">Back to Big4Digital</a></div></section>'\r\n +'<section class=\"market-section\"><div class=\"cardtype-grid\">'\r\n +[['Digital Stamp Cards','Best for coffee, bakeries, smoothies, and salons where repeat visits count equally toward one signature reward.',variant(INDUSTRIES[0],'classic')],['Digital Points Cards','Best for dining and retail stores where staff enter purchase points (up to 1,000 per transaction) toward voucher tiers.',variant(INDUSTRIES[4],'bold')],['Visit & Membership Cards','Best for gyms and non-medical wellness clinics tracking milestone visits cleanly with zero patient data.',variant(INDUSTRIES[3],'luxe')]].map(([t,d,c])=>'<article class=\"market-cat cardtype-card\">'+miniPass(c)+'<h2>'+t+'</h2><p>'+d+'</p><a class=\"btn small-btn\" href=\"/demo?industry='+c.id+'\">Try '+esc(c.category)+' Card</a></article>').join('')\r\n +'</div></section>'\r\n +'<section class=\"market-section\"><h2>All Five Visual Card Layouts</h2><p style=\"margin:8px 0 22px;color:#bfbfbf\">Every business workspace can switch between Signature, Bold Club, Minimal, Ticket, and Luxe themes.</p><div class=\"five-grid grid\">'+STYLES.map(st=>'<div class=\"card template-card\">'+miniPass(variant(INDUSTRIES[0],st.id))+'<div class=\"template-caption\"><div><h3>'+esc(st.name)+'</h3><span class=\"small\">'+esc(st.description)+'</span></div></div></div>').join('')+'</div></section>'\r\n +'</main>'+landingFooter()+'</div>';\r\n}\r\nfunction marketingQrCards(){\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main>'\r\n +'<section class=\"market-section seo-hero\"><span class=\"market-kicker\">QR LOYALTY CARDS</span><h1>QR Loyalty Cards Built for Fast Counter Checkout</h1><p class=\"seo-lead\">Each business generates a dedicated signup QR code and issues high-entropy LL- member tokens verified safely at checkout.</p><div class=\"button-row\" style=\"margin-top:20px\"><a class=\"btn\" href=\"/demo\">Design Your QR Card</a><a class=\"btn secondary\" href=\"/digital-loyalty-cards\">Compare Card Types</a><a class=\"btn ghost\" href=\"https://big4digital.com/\">Back to Big4Digital</a></div></section>'\r\n +'<section class=\"market-section\"><div class=\"market-steps\">'\r\n +[['QR Signup & Consent','Customers scan your printed or screen QR code, enter name/contact, accept privacy consent, and receive a personal card URL.'],['Camera or Code Scan','Counter staff scan QR codes with a supported device camera or enter the member’s unique LL- card code.'],['Atomic & Idempotent Ledger','Every earn, redeem, referral, and adjustment records an operation ID in MySQL so dropped-network retries never double-count.']].map(([t,d],i)=>'<article><div class=\"step-no\">0'+(i+1)+'</div><h2>'+t+'</h2><p>'+d+'</p></article>').join('')\r\n +'</div></section>'\r\n +'</main>'+landingFooter()+'</div>';\r\n}\r\nfunction marketingIndustry(id){\r\n let t=INDUSTRIES.find(x=>x.id===id)||INDUSTRIES[0];\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main>'\r\n +'<section class=\"market-section seo-hero\"><span class=\"market-kicker\">'+esc(t.category.toUpperCase())+' LOYALTY SOFTWARE</span><h1>'+esc(t.headline)+'</h1><p class=\"seo-lead\">'+esc(t.summary)+'</p><div class=\"button-row\" style=\"margin-top:20px\"><a class=\"btn\" href=\"/demo?industry='+t.id+'\">Customize '+esc(t.category)+' Demo</a><a class=\"btn secondary\" href=\"/#industries\">All 8 Industries</a><a class=\"btn ghost\" href=\"https://big4digital.com/\">Back to Big4Digital</a></div></section>'\r\n +'<section class=\"market-section\"><div class=\"grid two\"><div class=\"card\"><h2>Built for '+esc(t.category)+' Workflows</h2><ul class=\"seo-bullets\">'+t.bullets.map(b=>'<li>✓ '+esc(b)+'</li>').join('')+'</ul><div class=\"list-row\"><strong>Default mode</strong><span>'+esc(t.mode)+'</span></div><div class=\"list-row\"><strong>Starter target</strong><span>'+t.threshold+' '+esc(t.mode)+'</span></div><div class=\"list-row\"><strong>Sample reward</strong><span>'+esc(t.reward)+'</span></div></div><div>'+pass(variant(t,'bold'),{name:'Sample member',balance:Math.max(1,Math.floor(t.threshold*0.6)),code:'LL-DEMO000000'})+'</div></div></section>'\r\n +'<section class=\"market-section\"><h2>5 '+esc(t.category)+' Card Layouts</h2><div class=\"five-grid grid\" style=\"margin-top:18px\">'+STYLES.map(st=>'<a class=\"card template-card\" style=\"text-decoration:none;color:inherit\" href=\"/demo?industry='+t.id+'\">'+miniPass(variant(t,st.id))+'<div class=\"template-caption\"><div><h3>'+esc(st.name)+'</h3><span class=\"small\">'+esc(st.description)+'</span></div></div></a>').join('')+'</div></section>'\r\n +'</main>'+landingFooter()+'</div>';\r\n}\r\nfunction marketingPrivacy(){\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main>'\r\n +'<section class=\"market-section seo-hero\"><span class=\"market-kicker\">PRIVACY & GOVERNANCE</span><h1>Privacy Policy & Loyalty Data Retention</h1><p class=\"seo-lead\">LoyalLoop by Big4Digital collects only the contact details a customer consents to share for merchant loyalty rewards.</p>'\r\n +'<div class=\"card\" style=\"margin-top:26px;max-width:860px;display:grid;gap:14px\">'\r\n +'<h2>Key Privacy Practices</h2>'\r\n +'<p><strong>Enrollment Consent:</strong> Public QR signups require explicit customer opt-in before creating a member profile.</p>'\r\n +'<p><strong>No Medical Records:</strong> Clinic loyalty templates track non-medical visit milestones only and reject diagnostic or patient-record terms.</p>'\r\n +'<p><strong>Session Security:</strong> Workspace logins use HttpOnly, SameSite=Lax cookies and server-verified CSRF tokens; public card pages receive no admin access.</p>'\r\n +'<p><strong>Retention & Support:</strong> Businesses configure retention windows (default 365 days). For inquiries or data removal, reach <a href=\"https://big4digital.com/contact-us\">Big4Digital Support</a>.</p>'\r\n +'</div></section></main>'+landingFooter()+'</div>';\r\n}\r\nfunction marketingNotFound(){\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<main class=\"market-section seo-hero\"><span class=\"market-kicker\">404</span><h1>Page not found</h1><p class=\"seo-lead\">The page you requested is unavailable on LoyalLoop.</p><div class=\"button-row\" style=\"margin-top:20px\"><a class=\"btn\" href=\"/\">LoyalLoop Homepage</a><a class=\"btn secondary\" href=\"https://big4digital.com/\">Back to Big4Digital</a></div></main>'+landingFooter()+'</div>';\r\n}\r\nlet marketingDraft;\r\nfunction marketingDemo(){let id=new URLSearchParams(location.search).get('industry')||'cafe',t=INDUSTRIES.find(x=>x.id===id)||INDUSTRIES[0];if(!marketingDraft)marketingDraft={...variant(t,'classic'),name:'Your business',program:t.name,logo:'',template:t.id};let d=marketingDraft;app.innerHTML='<div class=\"marketing\">'+landingNav()+'<section class=\"market-section market-demo\"><div class=\"market-section-head\"><div><span class=\"market-kicker\">FREE DESIGN DEMO</span><h1>Interactive Card Studio</h1></div><p>Pick an industry, compare 5 card layouts, and customize colors and rewards. Web preview only — native Wallet passes require issuer setup.</p></div><div class=\"grid editor\"><div class=\"card\"><div class=\"field\"><label for=\"demoIndustry\">Choose your industry</label><select id=\"demoIndustry\">'+INDUSTRIES.map(t=>'<option value=\"'+t.id+'\" '+(d.template===t.id?'selected':'')+'>'+esc(t.category)+'</option>').join('')+'</select></div><div class=\"field\"><label>Choose a layout</label><div class=\"style-picks\">'+STYLES.map(s=>'<button data-demo-style=\"'+s.id+'\" class=\"style-pick '+(d.designStyle===s.id?'chosen':'')+'\">'+esc(s.name)+'<small>'+esc(s.description)+'</small></button>').join('')+'</div></div><form id=\"demoForm\">'+field('Business name','demoName',d.name)+field('Program name','demoProgram',d.program)+field('Primary color','demoColor',d.color,'color')+field('Accent color','demoAccent',d.accent,'color')+field('Reward','demoReward',d.reward)+field('Target','demoTarget',d.threshold,'number','min=\"1\" max=\"500\"')+'</form></div><div class=\"card preview\"><div class=\"section-head\"><h2>Your card</h2><span class=\"pill\">Live web preview</span></div><div id=\"demoPreview\">'+pass(d)+'</div><div class=\"button-row\" style=\"margin-top:12px\"><a class=\"btn\" style=\"flex:1\" href=\"/business\">Sign In to Workspace</a><a class=\"btn secondary\" href=\"https://big4digital.com/\">Back to Big4Digital</a></div></div></div></section>'+landingFooter()+'</div>'}\r\ndocument.addEventListener('change',e=>{if(e.target.id==='demoIndustry'){let t=INDUSTRIES.find(x=>x.id===e.target.value);marketingDraft={...variant(t,'classic'),name:marketingDraft.name,program:t.name,logo:'',template:t.id};marketingDemo()}});\r\ndocument.addEventListener('click',e=>{\r\n let burger=e.target.closest('#marketBurger');\r\n if(burger){let d=$('#marketDrawer');if(d){let open=d.hasAttribute('hidden');if(open)d.removeAttribute('hidden');else d.setAttribute('hidden','');burger.setAttribute('aria-expanded',String(open))}return}\r\n if(e.target.closest('#marketDrawer a')){let d=$('#marketDrawer');if(d)d.setAttribute('hidden','');let bg=$('#marketBurger');if(bg)bg.setAttribute('aria-expanded','false')}\r\n let b=e.target.closest('[data-demo-style]');if(!b)return;let t=INDUSTRIES.find(x=>x.id===marketingDraft.template),v=variant(t,b.dataset.demoStyle);marketingDraft={...marketingDraft,color:v.color,accent:v.accent,designStyle:b.dataset.demoStyle};marketingDemo()\r\n});\r\ndocument.addEventListener('input',e=>{if(e.target.closest('#demoForm')){let f=new FormData($('#demoForm'));marketingDraft.name=f.get('demoName');marketingDraft.program=f.get('demoProgram');marketingDraft.color=f.get('demoColor');marketingDraft.accent=f.get('demoAccent');marketingDraft.reward=f.get('demoReward');marketingDraft.threshold=Math.max(1,Math.min(500,Number(f.get('demoTarget'))||1));$('#demoPreview').innerHTML=pass(marketingDraft)}});\r\n\nconst $=(s)=>document.querySelector(s), app=$('#app'),modal=$('#modal');let S,T,templateFilter='all',selected=localStorage.getItem('ll-business'),page='Overview',draft=null,scanId=null,query='',filter='all',menu=false,camera=null,cameraTick=null,pending=false,timer,csrfToken='',authBootstrapped=true;\r\nconst opCache=new Map();\r\nfunction getOpId(key){if(!opCache.has(key))opCache.set(key,'op-'+crypto.randomUUID());return opCache.get(key)}\r\nfunction clearOpId(key){opCache.delete(key)}\r\nconst esc=v=>String(v??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c])), num=v=>Number(v).toLocaleString(), fmt=d=>new Date(d).toLocaleDateString('en-PK',{day:'numeric',month:'short'}), age=d=>Math.max(0,Math.floor((Date.now()-new Date(d))/86400000)), init=n=>String(n||'U').split(/\\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join(''), B=()=>S.businesses.find(b=>b.id===selected)||S.businesses[0], customers=()=>S.customers.filter(c=>c.businessId===B().id), events=()=>S.events.filter(x=>x.businessId===B().id).sort((a,b)=>b.at.localeCompare(a.at)), nameOf=id=>S.customers.find(c=>c.id===id)?.name||'Customer', qr=v=>'/api/qr?value='+encodeURIComponent(v), link=(key,val,ref)=>location.origin+'/?'+key+'='+encodeURIComponent(val)+(ref?'&ref='+encodeURIComponent(ref):'');\r\nconst P=new URLSearchParams(location.search), joinId=P.get('join'), cardCode=P.get('card'), refCode=P.get('ref'), inviteTok=P.get('invite'), resetTok=P.get('reset'), PATH=location.pathname.replace(/\\/$/,'')||'/', VIEW=['/admin','/wp-admin'].includes(PATH)?'admin':PATH==='/staff'?'staff':'business';page=VIEW==='admin'?'Admin overview':VIEW==='staff'?'Scanner':'Overview';\r\nfunction toast(m,error=false){let e=$('#toast');e.textContent=m;e.className=error?'error':'';e.style.display='block';clearTimeout(timer);timer=setTimeout(()=>e.style.display='none',4200)}\r\nasync function request(a){if(pending)throw Error('Please wait for the current request.');pending=true;try{let publicMode=!!(joinId||cardCode),headers={'Content-Type':'application/json'};if(!publicMode&&csrfToken)headers['X-CSRF-Token']=csrfToken;let r=await fetch(publicMode?'/api/join':'/api/action?view='+VIEW,{method:'POST',headers,body:JSON.stringify(a)}),j=await r.json();if(!r.ok)throw Error(j.error||'Something went wrong');if(j.state)S=j.state;return j.result}finally{pending=false}}\r\nfunction renderAuthGate(msg='',mode='login'){\r\n let title=mode==='invite'?'Accept team invitation':mode==='reset'?'Set new password':mode==='forgot'?'Reset password':mode==='bootstrap'?'Super Admin First-Time Setup':(VIEW==='admin'?'Super Admin Sign In':VIEW==='staff'?'Staff Scanner Sign In':'Business Portal Sign In');\r\n let body='';\r\n if(mode==='invite'){\r\n  body='<form id=\"authInviteForm\" style=\"width:min(360px,90vw);text-align:left\">'+field('Your name','authName','','text','required')+field('Create password (10+ chars, letter + number/symbol)','authPass','','password','required minlength=\"10\"')+'<button class=\"btn\" style=\"width:100%;margin-top:8px\">Activate Account & Sign In</button></form>';\r\n }else if(mode==='reset'){\r\n  body='<form id=\"authResetForm\" style=\"width:min(360px,90vw);text-align:left\">'+field('New password (10+ chars, letter + number/symbol)','authPass','','password','required minlength=\"10\"')+'<button class=\"btn\" style=\"width:100%;margin-top:8px\">Update Password</button></form>';\r\n }else if(mode==='forgot'){\r\n  body='<form id=\"authForgotForm\" style=\"width:min(360px,90vw);text-align:left\">'+field('Account email','authEmail','','email','required')+'<button class=\"btn\" style=\"width:100%;margin-top:8px\">Send Reset Link</button><div style=\"margin-top:12px;text-align:center\"><button type=\"button\" class=\"btn secondary small-btn\" data-auth-mode=\"login\">Back to Sign In</button></div></form>';\r\n }else if(mode==='bootstrap'){\r\n  body='<form id=\"authBootstrapForm\" style=\"width:min(360px,90vw);text-align:left\">'+field('Super Admin email','authEmail','','email','required')+field('Owner name','authName','Platform Owner','text','required')+field('Password (10+ chars, letter + number/symbol)','authPass','','password','required minlength=\"10\"')+field('Server bootstrap secret','authSecret','','password','required')+'<button class=\"btn\" style=\"width:100%;margin-top:8px\">Create Super Admin</button><div style=\"margin-top:12px;text-align:center\"><button type=\"button\" class=\"btn secondary small-btn\" data-auth-mode=\"login\">Back to Sign In</button></div></form>';\r\n }else{\r\n  body='<form id=\"authLoginForm\" style=\"width:min(360px,90vw);text-align:left\">'+field('Work email','authEmail','','email','required autocomplete=\"username\"')+field('Password','authPass','','password','required autocomplete=\"current-password\"')+'<button class=\"btn\" style=\"width:100%;margin-top:8px\">Sign In</button><div class=\"button-row\" style=\"justify-content:center;margin-top:12px\"><button type=\"button\" class=\"btn secondary small-btn\" data-auth-mode=\"forgot\">Forgot password</button>'+(VIEW==='admin'&&!authBootstrapped?'<button type=\"button\" class=\"btn secondary small-btn\" data-auth-mode=\"bootstrap\">First-Time Setup</button>':'')+'</div></form>';\r\n }\r\n app.innerHTML='<div class=\"marketing\">'+landingNav()+'<div class=\"loading portal-error\"><div class=\"brand-mark\">L</div><h2>'+esc(title)+'</h2>'+(msg?'<p>'+esc(msg)+'</p>':'')+body+'<div class=\"button-row\" style=\"margin-top:10px;justify-content:center\"><a href=\"/\">LoyalLoop Home</a><span>·</span><a href=\"https://big4digital.com/\">Back to Big4Digital</a></div></div>'+landingFooter()+'</div>';\r\n}\r\nasync function load(){\r\n if(inviteTok){renderAuthGate('Set your password to activate workspace access.','invite');return}\r\n if(resetTok){renderAuthGate('Choose a strong new password for your account.','reset');return}\r\n if(!joinId&&!cardCode){\r\n  if(PATH==='/'){marketingHome();return}\r\n  if(PATH==='/demo'){marketingDemo();return}\r\n  if(PATH==='/digital-loyalty-cards'){marketingCardTypes();return}\r\n  if(PATH==='/qr-loyalty-cards'){marketingQrCards();return}\r\n  if(PATH==='/privacy'){marketingPrivacy();return}\r\n  if(PATH.startsWith('/industries/')){let slug=PATH.slice('/industries/'.length).toLowerCase();if(INDUSTRIES.some(x=>x.id===slug)){marketingIndustry(slug);return}}\r\n  if(!['/admin','/wp-admin','/business','/staff'].includes(PATH)){marketingNotFound();return}\r\n }\r\n try{\r\n  let publicMode=!!(joinId||cardCode);\r\n  if(!publicMode){\r\n   try{let m=await fetch('/api/auth/me',{cache:'no-store'});if(m.ok){let mj=await m.json();authBootstrapped=mj.bootstrapped!==false;if(mj.csrfToken)csrfToken=mj.csrfToken}}catch{}\r\n  }\r\n  let r=await fetch(publicMode?'/api/public?'+(joinId?'join='+encodeURIComponent(joinId):'card='+encodeURIComponent(cardCode)):'/api/state?view='+VIEW,{cache:'no-store'}),j=await r.json();\r\n  if(!r.ok){\r\n   if(r.status===401&&!publicMode){renderAuthGate(j.error||'Sign in with your verified email and password.');return}\r\n   throw Error(j.error||'Could not load data');\r\n  }\r\n  if(publicMode){S={businesses:j.business?[j.business]:[],customers:j.customer?[j.customer]:[],events:[]};render();return}\r\n  S=j.state;T=j.templates;if(j.csrfToken)csrfToken=j.csrfToken;\r\n  if(!S.businesses.some(b=>b.id===selected))selected=S.businesses[0]?.id;\r\n  render();\r\n }catch(e){\r\n  app.innerHTML='<div class=\"marketing\">'+landingNav()+'<div class=\"loading portal-error\"><div class=\"brand-mark\">L</div><h2>'+esc(VIEW==='admin'?'Super Admin':VIEW==='staff'?'Staff scanner':'Business portal')+'</h2><p>'+esc(e.message)+'</p><div class=\"button-row\"><button class=\"btn\" data-act=\"signout-reset\">Sign out / Switch account</button><a class=\"btn secondary\" href=\"/\">Back to homepage</a></div></div></div>';\r\n }\r\n}\r\n\r\nconst icons={'Admin overview':'⊞','Access control':'🔑','Overview':'⊞','Businesses':'▦','Templates':'▧','Card designer':'◈','Customers':'♟','Scanner':'⌗','Campaigns':'◎','Activity':'◷','Settings':'⚙'};\r\nfunction nav(p){return '<button class=\"'+(page===p?'active':'')+'\" data-page=\"'+p+'\"><span class=\"nav-icon\">'+icons[p]+'</span>'+p+'</button>'}\r\nfunction shell(body){let admin=S.actor?.kind==='admin',navs=VIEW==='admin'?['Admin overview','Businesses','Access control','Settings']:VIEW==='staff'?['Scanner']:['Overview','Templates','Card designer','Customers','Scanner','Campaigns','Activity','Access control','Settings'];let roleTitle=VIEW==='admin'?'SUPER ADMIN':VIEW==='staff'?'STAFF PORTAL':'BUSINESS PORTAL';return '<div class=\"layout\"><div class=\"mobile-overlay '+(menu?'open':'')+'\" data-act=\"menu\"></div><aside class=\"sidebar '+(menu?'open':'')+'\"><a class=\"brand\" style=\"color:inherit;text-decoration:none\" href=\"/\"><span class=\"brand-mark\">L</span><div>LoyalLoop<small>'+roleTitle+'</small></div></a>'+(VIEW!=='admin'&&B()?'<div class=\"workspace\"><label>Active workspace</label><select id=\"workspace\" aria-label=\"Active business\">'+S.businesses.map(b=>'<option value=\"'+esc(b.id)+'\" '+(B().id===b.id?'selected':'')+'>'+esc(b.name)+'</option>').join('')+'</select></div>':'')+'<div><div class=\"nav-group\">'+(VIEW==='admin'?'Platform control':VIEW==='staff'?'Till access':'Workspace')+'</div><nav class=\"nav\">'+navs.map(nav).join('')+'</nav></div>'+(admin?'<div><div class=\"nav-group\">Preview roles</div><div class=\"nav\"><a class=\"role-link\" href=\"/admin\">Super Admin</a><a class=\"role-link\" href=\"/business\">Business dashboard</a><a class=\"role-link\" href=\"/staff\">Staff scanner</a></div></div>':'')+'<div class=\"sidebar-foot\"><strong>'+ (admin&&VIEW!=='admin'?'Owner role preview':'Authenticated session')+'</strong> '+(admin?'Platform Admin':VIEW==='staff'?'Scanner only':'Business data only')+'<br>Native Wallets & live billing pending.</div></aside><main class=\"main\"><header class=\"topbar\"><div class=\"breadcrumb\"><button class=\"btn secondary small-btn menu-button\" data-act=\"menu\" aria-label=\"Menu\">☰</button><span>'+roleTitle+' /</span> <strong>'+esc(page)+'</strong></div><div class=\"top-controls\"><a href=\"/\" class=\"btn secondary small-btn\">Website</a><span class=\"pill\">'+(admin?'Platform owner':VIEW==='staff'?'Staff':'Business owner')+'</span>'+(VIEW==='business'&&B()?'<button class=\"btn secondary small-btn\" data-act=\"join-open\">Join QR</button>':'')+'<button class=\"btn secondary small-btn\" data-act=\"logout\">Sign out</button><span class=\"avatar\" title=\"'+esc(S.actor?.email||'Signed in')+'\">'+esc(init(S.actor?.name||S.actor?.email||'L'))+'</span></div></header>'+body+'<p class=\"footnote\">Secured Node.js + MySQL loyalty workspace · Web loyalty cards & QR scanner active; native Apple/Google Wallet & live billing not yet connected.</p></main></div>'}\r\n\r\nfunction head(title,sub,actions=''){return '<div class=\"page-head\"><div><h1>'+title+'</h1><p>'+sub+'</p></div><div class=\"button-row\">'+actions+'</div></div>'}\r\nfunction btn(label,act,variant='',extra=''){return '<button class=\"btn '+variant+'\" data-act=\"'+act+'\" '+extra+'>'+label+'</button>'}\r\nfunction status(c,b){return c.balance>=b.threshold?'<span class=\"status good\">Reward ready</span>':age(c.last)>=b.campaigns.days?'<span class=\"status warn\">Inactive</span>':'<span class=\"status good\">Active</span>'}\r\nfunction person(c){return '<div class=\"person\"><span class=\"initial\">'+esc(init(c.name))+'</span><div><strong>'+esc(c.name)+'</strong><p class=\"small\">'+esc(c.contact)+'</p></div></div>'}\r\nfunction eventRow(e){let labels={earn:'Earned',redeem:'Redeemed',join:'Joined',birthday:'Birthday bonus',referral:'Referral bonus',adjust:'Adjustment'};return '<div class=\"list-row\"><div class=\"person\"><span class=\"initial\">'+(e.kind==='redeem'?'✓':e.kind==='join'?'＋':e.kind==='adjust'?'±':'✦')+'</span><div><strong>'+esc(nameOf(e.customerId))+'</strong><p>'+esc(labels[e.kind]||e.kind)+' · '+esc(e.note)+(e.operationId?' · Ref '+esc(e.operationId.slice(-8)):'')+'</p></div></div><div style=\"text-align:right\"><strong>'+((e.amount>0?'+':'')+e.amount)+'</strong><p>'+fmt(e.at)+'</p></div></div>'}\r\nfunction overview(){if(!B())return head('No workspace assigned','Ask the Super Admin to create a business workspace for you.');let b=B(),cs=customers(),es=events(),active=cs.filter(c=>age(c.last)<b.campaigns.days).length,ready=cs.filter(c=>c.balance>=b.threshold).length,visits=es.filter(e=>e.kind==='earn'&&age(e.at)<30).length,redeemed=es.filter(e=>e.kind==='redeem').length,days=Array.from({length:7},(_,i)=>{let d=new Date(Date.now()-(6-i)*86400000),iso=d.toISOString().slice(0,10);return {label:d.toLocaleDateString('en',{weekday:'short'}),n:es.filter(e=>e.kind==='earn'&&e.at.slice(0,10)===iso).length}}),max=Math.max(1,...days.map(d=>d.n));let metrics=[['Members',cs.length,'All enrolled customers'],['Visits · 30d',visits,'Recorded check-ins'],['Active members',active,cs.length?Math.round(active/cs.length*100)+'% of members':'No members yet'],['Rewards ready',ready,redeemed+' redeemed overall']];return head('Your loyalty overview',esc(b.name)+' · Manage your customers, rewards and growth.',btn('+ Add customer','customer-new'))+'<section class=\"banner\"><div><h2>Make every visit count.</h2><p>Your '+esc(b.category.toLowerCase())+' loyalty program is ready to personalize. Create a branded digital card and give members a reason to come back.</p><div class=\"button-row\" style=\"margin-top:13px\">'+btn('Design your card','designer')+btn('Open scanner','scanner','secondary')+'</div></div><span class=\"big-icon\">'+esc(b.symbol)+'</span></section><div class=\"grid metrics\">'+metrics.map(m=>'<div class=\"card metric\"><div class=\"metric-label\">'+m[0]+'</div><div class=\"metric-value\">'+num(m[1])+'</div><div class=\"mini\">'+esc(m[2])+'</div></div>').join('')+'</div><div class=\"grid two\"><section class=\"card\"><div class=\"section-head\"><div><h2>Visit activity</h2><p>Check-ins over the last 7 days</p></div><span class=\"pill\">Last 7 days</span></div><div class=\"chart\">'+days.map(d=>'<div class=\"bar-item\"><span class=\"chart-value\">'+d.n+'</span><div class=\"bar\" style=\"height:'+Math.max(3,d.n/max*115)+'px\"></div><small>'+d.label+'</small></div>').join('')+'</div></section><section class=\"card\"><div class=\"section-head\"><div><h2>Win them back</h2><p>Members inactive for '+b.campaigns.days+'+ days</p></div>'+btn('Campaigns','campaigns','small-btn secondary')+'</div>'+((cs.filter(c=>age(c.last)>=b.campaigns.days).sort((a,b)=>age(b.last)-age(a.last)).slice(0,5).map(c=>'<div class=\"list-row\">'+person(c)+'<span class=\"status warn\">'+age(c.last)+'d</span></div>').join(''))||'<div class=\"empty\">No inactive members 🎉</div>')+'</section></div><section class=\"card\" style=\"margin-top:18px\"><div class=\"section-head\"><h2>Recent activity</h2>'+btn('All activity','activity','secondary small-btn')+'</div>'+(es.slice(0,5).map(eventRow).join('')||'<div class=\"empty\">No activity yet. Add a customer to get started.</div>')+'</section>'}\r\nfunction miniPass(t){let sty=t.designStyle||'classic';return '<div class=\"mini-pass style-'+sty+'\" style=\"--pass:'+t.color+';--accent:'+t.accent+'\"><div class=\"mini-title\"><span>'+esc(t.symbol)+'</span> '+esc(t.category||t.name)+'</div><div class=\"mini-counter\">3 / '+Math.min(100,t.threshold)+'</div><div class=\"stamps\">'+Array.from({length:Math.min(8,t.threshold)},(_,i)=>'<span class=\"stamp '+(i<3?'filled':'')+'\">'+(i<3?'✓':'')+'</span>').join('')+'</div><div class=\"mini-footer\"><span>'+esc(STYLES.find(x=>x.id===sty)?.name||'LOYALTY')+'</span><strong>'+esc(t.reward)+'</strong></div></div>'}\r\nfunction templates(){let list=templateFilter==='all'?T:T.filter(t=>t.id===templateFilter);return head('Template library','8 industries × 5 distinct layouts. Pick a design and customize it for your brand.')+'<div class=\"filter-chips\"><button data-template-filter=\"all\" class=\"'+(templateFilter==='all'?'chosen':'')+'\">All 40</button>'+T.map(t=>'<button data-template-filter=\"'+t.id+'\" class=\"'+(templateFilter===t.id?'chosen':'')+'\">'+esc(t.symbol)+' '+esc(t.category)+'</button>').join('')+'</div>'+list.map(t=>'<section class=\"template-section\"><div class=\"section-head\"><div><h2>'+esc(t.category)+'</h2><p>Five distinctive designs</p></div></div><div class=\"grid template-grid five-grid\">'+STYLES.map(st=>'<button class=\"card template-card\" style=\"text-align:left\" data-template=\"'+t.id+'\" data-style=\"'+st.id+'\">'+miniPass(variant(t,st.id))+'<div class=\"template-caption\"><div><h3>'+esc(st.name)+'</h3><span class=\"small\">'+esc(st.description)+'</span></div></div></button>').join('')+'</div></section>').join('')}\r\n\r\nfunction adminOverview(){let total=S.businesses.length,active=S.businesses.filter(b=>b.status!=='suspended').length,staff=(S.roles||[]).filter(r=>r.role==='staff').length,merchants=(S.roles||[]).filter(r=>r.role==='merchant').length;return head('Super Admin','Control every business and access grant from one place.',btn('+ Add business','business-new')+btn('Manage access','access','secondary'))+'<section class=\"banner\"><div><h2>Your platform, your rules.</h2><p>Create a business workspace, assign a business owner, and let them grant scanner access to their staff.</p></div><span class=\"big-icon\">▦</span></section><div class=\"grid metrics\">'+[['Businesses',total,'All workspaces'],['Active workspaces',active,'Active manual plans'],['Business owner grants',merchants,'Distinct role grants'],['Staff grants',staff,'Limited scanner access']].map(m=>'<div class=\"card metric\"><div class=\"metric-label\">'+m[0]+'</div><div class=\"metric-value\">'+m[1]+'</div><div class=\"mini\">'+m[2]+'</div></div>').join('')+'</div>'+adminBusinessTable()}\r\nfunction adminBusinessTable(){return '<section class=\"card\"><div class=\"section-head\"><h2>Business directory</h2><span class=\"pill\">'+S.businesses.length+' workspaces</span></div><div class=\"table-wrap\"><table><thead><tr><th>Business</th><th>Industry</th><th>Members</th><th>Plan</th><th>Access</th><th>Actions</th></tr></thead><tbody>'+S.businesses.map(b=>'<tr><td><div class=\"person\"><span class=\"business-icon\" style=\"--pass:'+b.color+'\">'+esc(b.symbol)+'</span><strong>'+esc(b.name)+'</strong></div></td><td>'+esc(b.category)+'</td><td>'+S.customers.filter(c=>c.businessId===b.id).length+'</td><td>'+esc(b.plan||'Starter')+'</td><td><span class=\"status '+(b.status==='suspended'?'warn':'good')+'\">'+esc(b.status||'active')+'</span></td><td><div class=\"button-row\">'+btn('Open','open-business','small-btn','data-id=\"'+b.id+'\"')+btn('Manage','plan','small-btn secondary','data-id=\"'+b.id+'\"')+'</div></td></tr>').join('')+'</tbody></table></div></section>'}\r\nfunction accessPage(){let admin=VIEW==='admin',roles=(S.roles||[]).filter(r=>admin||r.businessId===B().id);return head(admin?'Access control':'Staff access',admin?'Grant business owners and staff access to specific workspaces.':'Grant limited scanner access to your staff.',btn('+ Grant access','invite-role'))+'<div class=\"notice\">Team members sign in with their own email and password. New invitees receive a one-time setup link (48h expiry) to set their own password.</div><section class=\"card\"><div class=\"section-head\"><h2>Role grants</h2><span class=\"pill\">'+roles.length+' total</span></div><div class=\"table-wrap\"><table><thead><tr><th>Email account</th><th>Workspace</th><th>Role</th><th>Created</th><th>Action</th></tr></thead><tbody>'+roles.map(r=>'<tr><td>'+esc(r.email)+'</td><td>'+esc(S.businesses.find(b=>b.id===r.businessId)?.name)+'</td><td><span class=\"status good\">'+(r.role==='merchant'?'Business owner':'Staff')+'</span></td><td>'+fmt(r.created)+'</td><td>'+btn('Revoke','revoke-role','danger small-btn','data-id=\"'+r.id+'\" data-bid=\"'+r.businessId+'\"')+'</td></tr>').join('')+'</tbody></table></div>'+(roles.length?'':'<div class=\"empty\">No role grants yet. Grant access to a team member.</div>')+'</section>'}\r\nfunction grantForm(){modalShow('Grant role access','<form id=\"grantForm\">'+field('Work email','roleEmail','','email','required')+'<div class=\"field\"><label for=\"roleBiz\">Business workspace</label><select id=\"roleBiz\" name=\"roleBiz\">'+(VIEW==='admin'?S.businesses:[B()]).map(b=>'<option value=\"'+b.id+'\">'+esc(b.name)+'</option>').join('')+'</select></div><div class=\"field\"><label for=\"roleType\">Role</label><select id=\"roleType\" name=\"roleType\">'+(VIEW==='admin'?'<option value=\"merchant\">Business owner</option>':'')+'<option value=\"staff\">Staff scanner</option></select></div><p class=\"small\">If this email has no account yet, a 48-hour invitation link will be generated.</p><button class=\"btn\" style=\"width:100%;margin-top:12px\">Grant role</button></form>')}\r\nfunction planForm(b){modalShow('Manage '+b.name,'<form id=\"planForm\"><input type=\"hidden\" name=\"businessId\" value=\"'+b.id+'\"><div class=\"field\"><label for=\"planName\">Plan (manual)</label><select name=\"planName\" id=\"planName\">'+['Starter','Growth','Pro'].map(x=>'<option '+(x===b.plan?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div class=\"field\"><label for=\"planStatus\">Account status</label><select name=\"planStatus\" id=\"planStatus\"><option value=\"active\" '+(b.status!=='suspended'?'selected':'')+'>Active</option><option value=\"suspended\" '+(b.status==='suspended'?'selected':'')+'>Suspended</option></select></div><p class=\"small\">Plan assignment is manual; no automated card billing is active.</p><button class=\"btn\" style=\"width:100%;margin-top:12px\">Save changes</button></form>')}\r\nfunction businesses(){if(VIEW==='admin')return head('All businesses','Manage business workspaces and plans.',btn('+ Add business','business-new'))+adminBusinessTable();return head('All businesses','Switch workspaces or view your assigned brands. Each business has its own members, rewards and activity.',S.actor?.kind==='admin'?btn('+ Add business','business-new'):'')+'<div class=\"grid business-grid\">'+S.businesses.map(b=>{let cs=S.customers.filter(c=>c.businessId===b.id);return '<section class=\"card\"><div class=\"business-title\"><span class=\"business-icon\" style=\"--pass:'+b.color+'\">'+esc(b.symbol)+'</span><div><h3>'+esc(b.name)+'</h3><p class=\"small\">'+esc(b.category)+' · '+esc(b.location)+'</p></div></div>'+miniPass(b)+'<div class=\"stats-row\"><div><small>Members</small><strong>'+cs.length+'</strong></div><div><small>Reward target</small><strong>'+b.threshold+'</strong></div></div><button class=\"btn '+(b.id===B().id?'secondary':'')+'\" style=\"width:100%;margin-top:16px\" data-switch=\"'+esc(b.id)+'\">'+(b.id===B().id?'Open current workspace':'Open workspace')+'</button></section>'}).join('')+'</div>'}\r\nfunction pass(b,c={name:'Sample customer',balance:3,code:'LL-DEMO000000'}){let n=Math.min(10,b.threshold),filled=b.mode==='points'?Math.floor(c.balance/b.threshold*n):Math.min(c.balance,n);return '<div class=\"phone\"><div class=\"phone-screen\"><div class=\"phone-top\"><span>9:41</span><span>●●● ▰</span></div><div class=\"phone-heading\">Digital Loyalty Card</div><div class=\"full-pass style-'+(b.designStyle||'classic')+'\" style=\"--pass:'+b.color+';--accent:'+b.accent+'\"><div class=\"pass-brand\">'+(b.logo?'<img class=\"pass-logo\" alt=\"\" src=\"'+esc(b.logo)+'\">':'<span class=\"pass-symbol\">'+esc(b.symbol)+'</span>')+'<span>'+esc(b.name)+'</span></div><div class=\"pass-program\">'+esc(b.program)+' · '+esc(c.name)+'</div><div class=\"pass-stat\"><div><label>'+esc(b.unit)+'</label><strong>'+num(c.balance)+' / '+num(b.threshold)+'</strong></div><div class=\"reward\"><label>Reward</label><strong style=\"font-size:14px\">'+esc(c.balance>=b.threshold?'Ready to redeem':b.reward)+'</strong></div></div><div class=\"stamps\">'+Array.from({length:n},(_,i)=>'<span class=\"stamp '+(i<filled?'filled':'')+'\">'+(i<filled?esc(b.symbol):'·')+'</span>').join('')+'</div><img class=\"qr\" alt=\"Customer QR code\" src=\"'+qr(c.code)+'\"><div class=\"pass-code\">'+esc(c.code)+'</div></div><div class=\"phone-note\">Show the code at the counter to collect rewards.</div></div></div>'}\r\nfunction setDraft(t,sty='classic'){let b=B();if(t){let v=variant(t,sty);draft={...b,template:t.id,category:t.category,program:t.name,symbol:t.symbol,color:v.color,accent:v.accent,designStyle:sty,mode:t.mode,unit:t.unit,threshold:t.threshold,reward:t.reward}}else draft={...b,designStyle:b.designStyle||'classic'}}\r\nfunction field(label,name,value,type='text',extra=''){return '<div class=\"field\"><label for=\"'+name+'\">'+label+'</label><input id=\"'+name+'\" name=\"'+name+'\" type=\"'+type+'\" value=\"'+esc(value)+'\" '+extra+'></div>'}\r\nfunction designer(){if(!draft)setDraft();let d=draft;return head('Card designer','Build a unique brand identity and see the card update live.',btn('Save changes','save-design'))+'<div class=\"grid editor\"><section class=\"card\"><h2>Brand & reward configuration</h2><div class=\"field\"><label for=\"templateSelect\">Industry template</label><select id=\"templateSelect\">'+T.map(t=>'<option value=\"'+t.id+'\" '+(t.id===d.template?'selected':'')+'>'+esc(t.category)+'</option>').join('')+'</select></div><div class=\"field\"><label>Card layout</label><div class=\"style-picks\">'+STYLES.map(st=>'<button data-design-style=\"'+st.id+'\" class=\"style-pick '+(d.designStyle===st.id?'chosen':'')+'\">'+esc(st.name)+'<small>'+esc(st.description)+'</small></button>').join('')+'</div></div><form id=\"designForm\"><div class=\"fields\">'+field('Business name','name',d.name)+field('Program name','program',d.program)+field('Primary color','color',d.color,'color')+field('Accent color','accent',d.accent,'color')+field('Stamp icon / emoji','symbol',d.symbol,'text','maxlength=\"8\"')+field('Location','location',d.location)+'</div><div class=\"field\"><label for=\"logoFile\">Logo (PNG, JPEG or WebP · max 150 KB)</label><input id=\"logoFile\" type=\"file\" accept=\"image/png,image/jpeg,image/webp\">'+(d.logo?btn('Remove logo','remove-logo','secondary small-btn'):'')+'</div><div class=\"fields\"><div class=\"field\"><label for=\"mode\">Reward type</label><select id=\"mode\" name=\"mode\">'+['stamps','points','visits'].map(m=>'<option '+(m===d.mode?'selected':'')+'>'+m+'</option>').join('')+'</select></div>'+field('Reward threshold','threshold',d.threshold,'number','min=\"1\" max=\"500\"')+'</div>'+field('Reward description','reward',d.reward)+'<div class=\"notice\">Real Apple/Google Wallet layouts are controlled by Apple and Google. This is the live web card design.</div></form></section><section class=\"card preview\"><div class=\"section-head\"><h2>Live preview</h2><span class=\"pill\">Sample card</span></div><div id=\"passPreview\">'+pass(d)+'</div></section></div>'}\r\nfunction customerTable(){let b=B(),cs=customers().filter(c=>(c.name+' '+c.contact+' '+c.code).toLowerCase().includes(query.toLowerCase())).filter(c=>filter==='all'||(filter==='active'&&age(c.last)<b.campaigns.days)||(filter==='inactive'&&age(c.last)>=b.campaigns.days)||(filter==='ready'&&c.balance>=b.threshold));return '<div class=\"table-wrap\"><table><thead><tr><th>Member</th><th>Balance</th><th>Last visit</th><th>Status</th><th>Actions</th></tr></thead><tbody>'+cs.map(c=>'<tr><td>'+person(c)+'</td><td><strong>'+num(c.balance)+'</strong> / '+b.threshold+'</td><td>'+fmt(c.last)+'</td><td>'+status(c,b)+'</td><td><div class=\"button-row\">'+btn('Card','view-card','secondary small-btn','data-id=\"'+c.id+'\"')+btn('Scan','select-scan','small-btn','data-id=\"'+c.id+'\"')+(VIEW!=='staff'?btn('Adjust','adjust-modal','secondary small-btn','data-id=\"'+c.id+'\"'):'')+'</div></td></tr>').join('')+'</tbody></table></div>'+(cs.length?'':'<div class=\"empty\">No matching members. Add a customer or change the filter.</div>')}\r\nfunction customerView(){return head('Customers','View, filter and manage the members in '+esc(B().name)+'.',btn('Join QR','join-open','secondary')+btn('+ Add customer','customer-new'))+'<section class=\"card\"><div class=\"search-row\"><input id=\"memberSearch\" aria-label=\"Search customers\" placeholder=\"Search name, contact or card code…\" value=\"'+esc(query)+'\"><select id=\"memberFilter\" aria-label=\"Filter customers\">'+[['all','All members'],['active','Active'],['inactive','Inactive'],['ready','Reward ready']].map(([v,txt])=>'<option value=\"'+v+'\" '+(filter===v?'selected':'')+'>'+txt+'</option>').join('')+'</select></div><div id=\"memberTable\">'+customerTable()+'</div></section>'}\r\nfunction scanner(){let b=B(),c=customers().find(x=>x.id===scanId);return head('Staff scanner','Scan a member card, record a purchase, or redeem a reward.')+'<div class=\"grid scanner-layout\"><section class=\"card\"><h2>Find a customer</h2><div id=\"scanBox\" class=\"scan-box\"><div><span class=\"scan-symbol\">⌗</span><h3>Scan a QR code</h3><p>Use the camera on supported devices, or enter the unique card code.</p><div style=\"margin-top:13px\">'+btn('Open camera','camera','secondary')+'</div></div></div><form id=\"scanForm\"><div class=\"field\"><label for=\"scanCode\">Card code</label><input id=\"scanCode\" placeholder=\"LL-XXXXXXXXXXXXXXXXXXXXXXXX\" autocomplete=\"off\" required></div><button class=\"btn\" style=\"width:100%\">Find customer</button></form><div class=\"field\"><label for=\"scanSelect\">Or choose a member</label><select id=\"scanSelect\"><option value=\"\">Select member</option>'+customers().map(u=>'<option value=\"'+u.id+'\" '+(scanId===u.id?'selected':'')+'>'+esc(u.name)+' · '+u.balance+' '+esc(b.unit)+'</option>').join('')+'</select></div></section><section class=\"card\"><h2>Current transaction</h2>'+(c?'<div class=\"list-row\">'+person(c)+status(c,b)+'</div><div class=\"metric-value\">'+num(c.balance)+' / '+b.threshold+'</div><p class=\"muted\">'+esc(b.unit)+' · '+esc(b.reward)+'</p><div class=\"field\">'+(b.mode==='points'?'<label for=\"earnAmount\">Points to add</label><input id=\"earnAmount\" type=\"number\" min=\"1\" max=\"1000\" value=\"10\">':'')+'</div><div class=\"button-row\">'+btn(b.mode==='points'?'Add points':'＋ Add '+(b.mode==='visits'?'visit':'stamp'),'earn')+btn('Redeem reward','redeem','secondary',c.balance<b.threshold?'disabled':'')+'</div><div style=\"margin-top:18px\">'+pass(b,c)+'</div>':'<div class=\"empty\">Find a member to record a visit or redeem a reward.</div>')+'</section></div>'}\r\nfunction campaigns(){let b=B(),x=b.campaigns,eligible=customers().filter(c=>age(c.last)>=x.days).length;return head('Campaigns & automation','Set reward rules and test retention flows. Outbound messaging is not connected yet.',btn('Save rules','save-campaigns')+btn('Run campaign check','run-campaign','secondary'))+'<div class=\"notice\">Inactive check builds an eligible list; birthday and referral bonuses are recorded atomically in MySQL. Location & push notifications require native Wallet setup and consent.</div><form id=\"campaignForm\" class=\"grid campaign-grid\"><section class=\"card campaign-card\"><label class=\"switch\"><input type=\"checkbox\" name=\"inactive\" '+(x.inactive?'checked':'')+'><span>Win-back reminders</span></label><p>Find customers who have not visited recently.</p>'+field('Inactive after (days)','days',x.days,'number','min=\"1\" max=\"365\"')+'<span class=\"pill\">'+eligible+' eligible</span></section><section class=\"card campaign-card\"><label class=\"switch\"><input type=\"checkbox\" name=\"birthday\" '+(x.birthday?'checked':'')+'><span>Birthday reward</span></label><p>Give the member a bonus on their birthday, once per year.</p>'+field('Bonus balance','bonus',x.bonus,'number','min=\"1\" max=\"100\"')+'</section><section class=\"card campaign-card\"><label class=\"switch\"><input type=\"checkbox\" name=\"referral\" '+(x.referral?'checked':'')+'><span>Friend referrals</span></label><p>A referring member receives a bonus after their invited friend’s first visit.</p><span class=\"pill\">Referral links on customer cards</span></section><section class=\"card campaign-card\"><label class=\"switch\"><input type=\"checkbox\" name=\"nearby\" '+(x.nearby?'checked':'')+'><span>Nearby reminders</span></label><p>Configure a planned location reminder for wallet passes.</p>'+field('Target radius (meters)','radius',x.radius,'number','min=\"100\" max=\"2000\"')+'<span class=\"status warn\">Integration pending</span></section></form><section class=\"card\" style=\"margin-top:18px\"><h2>Recent campaign checks</h2>'+(S.campaignRuns.filter(r=>r.businessId===b.id).slice(0,5).map(r=>'<div class=\"list-row\"><strong>'+fmt(r.at)+'</strong><span>'+r.inactive+' inactive · '+r.birthdays+' birthday bonuses</span></div>').join('')||'<div class=\"empty\">Run a campaign check to evaluate configured rules.</div>')+'</section>'}\r\nfunction activity(){return head('Activity log','Review member events, idempotent operation IDs, and audited corrections for this workspace.',btn('Export CSV','export','secondary'))+'<section class=\"card\">'+(events().slice(0,200).map(eventRow).join('')||'<div class=\"empty\">No recorded events.</div>')+'</section>'}\r\nfunction settings(){return head('Settings & integrations','Production status & compliance checklist.')+'<div class=\"grid two\"><section class=\"card\"><h2>Workspace</h2><div class=\"list-row\"><strong>Business name</strong><span>'+esc(B().name)+'</span></div><div class=\"list-row\"><strong>Industry</strong><span>'+esc(B().category)+'</span></div><div class=\"list-row\"><strong>Reward structure</strong><span>'+esc(B().mode)+'</span></div><div class=\"list-row\"><strong>Retention window</strong><span>'+esc(B().retentionDays||365)+' days</span></div><div class=\"list-row\"><strong>Database</strong><span class=\"status good\">Connected (Normalized)</span></div><div style=\"margin-top:12px\">'+btn('Edit brand','designer')+'</div></section><section class=\"card\"><h2>Go-live checklist</h2>'+[['Normalized transactional DB','Working'],['Idempotent checkout retries','Working'],['Verified session auth & CSRF','Working'],['Role-restricted Admin / Owner / Staff','Working'],['Apple Wallet certificate','Not configured'],['Google Wallet issuer API','Not configured'],['Live subscription billing','Not configured']].map(([x,y])=>'<div class=\"list-row\"><strong>'+x+'</strong><span class=\"status '+(y==='Working'?'good':'warn')+'\">'+y+'</span></div>').join('')+'<p class=\"footnote\">Clinic templates store loyalty visit counts only — never enter patient diagnosis or medical records.</p></section></div>'}\r\nfunction render(){if(joinId||cardCode){renderPublic();return}let bodies={'Admin overview':adminOverview,'Access control':accessPage,'Overview':overview,'Businesses':businesses,'Templates':templates,'Card designer':designer,'Customers':customerView,'Scanner':scanner,'Campaigns':campaigns,'Activity':activity,'Settings':settings};app.innerHTML=shell(bodies[page]());}\r\nfunction goto(p){stopCamera();page=p;menu=false;if(p!=='Card designer')draft=null;render();window.scrollTo(0,0)}\r\nfunction modalShow(title,body){modal.innerHTML='<div class=\"modal-backdrop\"><section class=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-label=\"'+esc(title)+'\"><div class=\"modal-head\"><h2>'+esc(title)+'</h2><button type=\"button\" class=\"close\" data-act=\"close\" aria-label=\"Close\">×</button></div>'+body+'</section></div>'}\r\nfunction close(){modal.innerHTML=''}\r\nfunction businessForm(){modalShow('Add a business','<form id=\"businessForm\">'+field('Business name','bizName','', 'text','required')+'<div class=\"field\"><label for=\"bizTemplate\">Business category</label><select id=\"bizTemplate\">'+T.map(t=>'<option value=\"'+t.id+'\">'+esc(t.category)+'</option>').join('')+'</select></div>'+field('City / location','bizLocation','Lahore')+'<button class=\"btn\" style=\"width:100%;margin-top:12px\">Create workspace</button></form>')}\r\nfunction adjustModal(id){let c=customers().find(x=>x.id===id);if(!c)return;modalShow('Adjust balance — '+c.name,'<form id=\"adjustForm\"><input type=\"hidden\" name=\"customerId\" value=\"'+c.id+'\"><p class=\"small\">Current balance: <strong>'+c.balance+'</strong> '+esc(B().unit)+'. All adjustments are recorded in the audit log.</p>'+field('Balance change (e.g. +1 or -1)','delta','1','number','required min=\"-1000\" max=\"1000\"')+field('Audit reason (required)','reason','','text','required minlength=\"4\"')+'<button class=\"btn\" style=\"width:100%;margin-top:10px\">Apply Audited Adjustment</button></form>')}\r\nfunction customerForm(b,publicMode=false){return '<form id=\"'+(publicMode?'publicJoin':'customerForm')+'\">'+field('Full name','custName','','text','required')+field('Email or phone','custContact','','text','required')+field('Birthday (optional)','custBirthday','','date')+'<label class=\"switch\" style=\"margin:12px 0;font-weight:500;font-size:13px\"><input type=\"checkbox\" name=\"consent\" '+(publicMode?'required':'checked')+'><span>I consent to store my contact details for '+esc(b.name)+' loyalty rewards (no medical or patient information).</span></label><button class=\"btn\" style=\"width:100%\">Create loyalty card</button></form>'}\r\nfunction openJoin(){let b=B(),url=link('join',b.id);modalShow('Customer signup QR','<p class=\"muted\">Customers scan this QR code to enroll in '+esc(b.name)+'.</p><img class=\"qr big\" alt=\"Signup QR code\" src=\"'+qr(url)+'\" style=\"margin:18px auto\"><div class=\"field\"><label>Signup link</label><input readonly value=\"'+esc(url)+'\"></div><div class=\"button-row\"><a class=\"btn\" href=\"'+esc(url)+'\" target=\"_blank\">Open signup</a>'+btn('Copy link','copy','secondary','data-text=\"'+esc(url)+'\"')+btn('Download QR','download-qr','secondary','data-text=\"'+esc(url)+'\"')+'</div>')}\r\nfunction cardBody(b,c){let url=link('card',c.code),ref=link('join',b.id,c.code);return pass(b,c)+'<div class=\"wallet-actions\"><button class=\"wallet\" data-act=\"wallet-info\" data-platform=\"Apple Wallet\">Add to Apple Wallet · Preview (Not configured)</button><button class=\"wallet\" data-act=\"wallet-info\" data-platform=\"Google Wallet\">Add to Google Wallet · Preview (Not configured)</button></div><div class=\"button-row\" style=\"margin-top:15px\">'+btn('Copy card link','copy','secondary','data-text=\"'+esc(url)+'\"')+btn('Copy referral link','copy','secondary','data-text=\"'+esc(ref)+'\"')+'</div>'}\r\nfunction openCard(id){let c=customers().find(x=>x.id===id);if(!c)return;modalShow(c.name+'’s card',cardBody(B(),c))}\r\nfunction renderPublic(){let b=joinId?S.businesses.find(x=>x.id===joinId):null,c=cardCode?S.customers.find(x=>x.code===cardCode):null;if(c)b=S.businesses.find(x=>x.id===c.businessId);app.innerHTML='<main class=\"customer-view\"><div class=\"brand\"><span class=\"brand-mark\">L</span><div>LoyalLoop<small>MEMBER CARD</small></div></div>'+(b?(c?'<div class=\"card\"><h2>Your '+esc(b.name)+' card</h2>'+cardBody(b,c)+'</div>':'<div class=\"card\"><h2>Join '+esc(b.name)+'</h2><p>'+esc(b.program)+' · Collect '+esc(b.unit)+' and unlock '+esc(b.reward)+'.</p>'+customerForm(b,true)+'</div>'):'<section class=\"card\"><h2>Card or business not found</h2><p>Check the QR code and try again.</p></section>')+'<p class=\"footnote\">Digital web loyalty card · <a href=\"/\">LoyalLoop</a> · <a href=\"/privacy\">Privacy</a> · <a href=\"https://big4digital.com/\">Big4Digital</a></p></main>'}\r\nfunction readDesign(){let f=$('#designForm');if(f){let fd=new FormData(f);for(let [k,v] of fd)draft[k]=k==='threshold'?Math.max(1,Math.min(500,Number(v)||1)):v;draft.unit=draft.mode==='points'?'points':draft.mode==='visits'?'visits':'stamps';draft.color=/^#[0-9a-f]{6}$/i.test(draft.color)?draft.color:'#234c45';draft.accent=/^#[0-9a-f]{6}$/i.test(draft.accent)?draft.accent:'#eebb86'}}\r\nfunction readCampaigns(){let f=$('#campaignForm'),fd=new FormData(f);return {type:'campaigns',businessId:B().id,inactive:fd.has('inactive'),birthday:fd.has('birthday'),referral:fd.has('referral'),nearby:fd.has('nearby'),days:fd.get('days'),bonus:fd.get('bonus'),radius:fd.get('radius')}}\r\nfunction findCode(code){let c=customers().find(c=>c.code===code.trim().toUpperCase());if(!c){toast('No matching card in this workspace.',true);return}scanId=c.id;stopCamera();render();toast('Member found: '+c.name)}\r\nasync function startCamera(){if(!navigator.mediaDevices?.getUserMedia||!('BarcodeDetector' in window)){toast('Camera scanning is unavailable in this browser. Enter the card code instead.',true);return}try{camera=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});let box=$('#scanBox');if(!box){stopCamera();return}box.innerHTML='<video id=\"cameraVideo\" autoplay muted playsinline></video>'+btn('Stop camera','stop-camera','secondary small-btn');let v=$('#cameraVideo');v.srcObject=camera;await v.play();let detector=new BarcodeDetector({formats:['qr_code']});cameraTick=setInterval(async()=>{try{let codes=await detector.detect(v);if(codes.length)findCode(codes[0].rawValue)}catch{}},350)}catch(e){stopCamera();toast('Camera permission or access unavailable. Use the manual card code.',true)}}\r\nfunction stopCamera(){clearInterval(cameraTick);cameraTick=null;if(camera){camera.getTracks().forEach(t=>t.stop());camera=null}}\r\nfunction switchBiz(id){selected=id;localStorage.setItem('ll-business',id);draft=null;scanId=null;query='';filter='all';if(VIEW==='admin'){location.href='/business';return}goto(VIEW==='staff'?'Scanner':'Overview')}\r\nasync function doLogout(){try{await fetch('/api/auth/logout',{method:'POST',headers:csrfToken?{'X-CSRF-Token':csrfToken}:{}})}catch{}csrfToken='';location.reload()}\r\ndocument.addEventListener('click',async e=>{\r\n let authBtn=e.target.closest('[data-auth-mode]');if(authBtn){renderAuthGate('',authBtn.dataset.authMode);return}\r\n let el=e.target.closest('button[data-act],button[data-page],button[data-template],button[data-template-filter],button[data-design-style],button[data-switch],.mobile-overlay[data-act]');if(!el)return;if(el.tagName==='BUTTON')e.preventDefault();\r\n try{\r\n  if(el.dataset.page){goto(el.dataset.page);return}\r\n  if(el.dataset.templateFilter){templateFilter=el.dataset.templateFilter;render();return}\r\n  if(el.dataset.designStyle){readDesign();let t=T.find(t=>t.id===draft.template),v=variant(t,el.dataset.designStyle);draft={...draft,designStyle:el.dataset.designStyle,color:v.color,accent:v.accent};render();return}\r\n  if(el.dataset.template){setDraft(T.find(t=>t.id===el.dataset.template),el.dataset.style||'classic');page='Card designer';render();window.scrollTo(0,0);return}\r\n  if(el.dataset.switch){switchBiz(el.dataset.switch);return}\r\n  let a=el.dataset.act;\r\n  switch(a){\r\n   case 'reload':load();break;\r\n   case 'logout':case 'signout-reset':await doLogout();break;\r\n   case 'access':goto('Access control');break;\r\n   case 'invite-role':grantForm();break;\r\n   case 'open-business':switchBiz(el.dataset.id);break;\r\n   case 'plan':planForm(S.businesses.find(b=>b.id===el.dataset.id));break;\r\n   case 'adjust-modal':adjustModal(el.dataset.id);break;\r\n   case 'revoke-role':if(confirm('Revoke this role access?')){await request({type:'revokeRole',id:el.dataset.id,businessId:el.dataset.bid});render();toast('Access revoked.')}break;\r\n   case 'menu':menu=!menu;render();break;\r\n   case 'close':close();break;\r\n   case 'business-new':businessForm();break;\r\n   case 'customer-new':modalShow('Add customer',customerForm(B()));break;\r\n   case 'join-open':openJoin();break;\r\n   case 'designer':setDraft();goto('Card designer');break;\r\n   case 'scanner':scanId=null;goto('Scanner');break;\r\n   case 'campaigns':goto('Campaigns');break;\r\n   case 'activity':goto('Activity');break;\r\n   case 'view-card':openCard(el.dataset.id);break;\r\n   case 'select-scan':scanId=el.dataset.id;goto('Scanner');break;\r\n   case 'remove-logo':readDesign();draft.logo='';render();break;\r\n   case 'save-design':readDesign();await request({type:'saveDesign',businessId:B().id,...draft});setDraft();render();toast('Card design saved.');break;\r\n   case 'earn':case 'redeem':{\r\n    if(!scanId)return;\r\n    let opKey=a+':'+B().id+':'+scanId,opId=getOpId(opKey);\r\n    let res=await request({type:a,businessId:B().id,customerId:scanId,amount:$('#earnAmount')?.value||1,operationId:opId});\r\n    clearOpId(opKey);render();\r\n    toast(res.idempotentReplay?'Confirmed (retry safely deduplicated).':(a==='earn'?'Reward balance updated.':'Reward redeemed successfully.'));\r\n    break;\r\n   }\r\n   case 'camera':await startCamera();break;\r\n   case 'stop-camera':stopCamera();render();break;\r\n   case 'save-campaigns':await request(readCampaigns());render();toast('Campaign rules saved.');break;\r\n   case 'run-campaign':await request(readCampaigns());let rr=await request({type:'runCampaigns',businessId:B().id});render();toast(rr.inactive+' inactive members found; '+rr.birthdays+' birthday bonuses added. No messages sent.');break;\r\n   case 'copy':try{await navigator.clipboard.writeText(el.dataset.text);toast('Link copied.')}catch{prompt('Copy this link:',el.dataset.text)}break;\r\n   case 'download-qr':{let r=await fetch(qr(el.dataset.text));let blob=await r.blob(),an=document.createElement('a');an.href=URL.createObjectURL(blob);an.download='loyalloop-signup-qr.svg';an.click();setTimeout(()=>URL.revokeObjectURL(an.href),1000);break}\r\n   case 'wallet-info':toast(el.dataset.platform+' native pass API is not configured yet. Your web QR card is active.');break;\r\n   case 'export':{let rows=[['Date','Member','Type','Amount','Note','OperationId'],...events().map(x=>[x.at,nameOf(x.customerId),x.kind,x.amount,x.note,x.operationId||''])],csv=rows.map(row=>row.map(v=>{let s=String(v);if(/^[=+\\-@]/.test(s)&&typeof v!=='number')s=\"'\"+s;return '\"'+s.replaceAll('\"','\"\"')+'\"'}).join(',')).join('\\n');let an=document.createElement('a');an.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));an.download='loyalloop-activity.csv';an.click();setTimeout(()=>URL.revokeObjectURL(an.href),1000);toast('Activity exported.');break}\r\n  }\r\n }catch(err){toast(err.message,true)}\r\n});\r\ndocument.addEventListener('input',e=>{if(e.target.id==='memberSearch'){query=e.target.value;$('#memberTable').innerHTML=customerTable()}if(e.target.closest('#designForm')&&e.target.id!=='logoFile'){readDesign();$('#passPreview').innerHTML=pass(draft)}});\r\ndocument.addEventListener('change',e=>{let el=e.target;if(el.id==='workspace')switchBiz(el.value);if(el.id==='memberFilter'){filter=el.value;$('#memberTable').innerHTML=customerTable()}if(el.id==='scanSelect'){scanId=el.value;stopCamera();render()}if(el.id==='templateSelect'){readDesign();let t=T.find(x=>x.id===el.value),brand={name:draft.name,logo:draft.logo,location:draft.location};setDraft(t);draft={...draft,...brand};render()}if(el.id==='logoFile'&&el.files[0]){let f=el.files[0];if(f.size>150000||!['image/png','image/jpeg','image/webp'].includes(f.type)){toast('Choose PNG, JPEG or WebP under 150 KB.',true);return}readDesign();let fr=new FileReader();fr.onload=()=>{draft.logo=fr.result;render()};fr.readAsDataURL(f)}});\r\ndocument.addEventListener('submit',async e=>{\r\n e.preventDefault();\r\n try{\r\n  let f=e.target,fd=new FormData(f);\r\n  if(f.id==='authLoginForm'){\r\n   let r=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fd.get('authEmail'),password:fd.get('authPass')})}),j=await r.json();\r\n   if(!r.ok)throw Error(j.error||'Sign in failed');\r\n   csrfToken=j.csrfToken||'';await load();return;\r\n  }\r\n  if(f.id==='authBootstrapForm'){\r\n   let r=await fetch('/api/auth/bootstrap',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fd.get('authEmail'),name:fd.get('authName'),password:fd.get('authPass'),secret:fd.get('authSecret')})}),j=await r.json();\r\n   if(!r.ok)throw Error(j.error||'Bootstrap failed');\r\n   csrfToken=j.csrfToken||'';authBootstrapped=true;await load();return;\r\n  }\r\n  if(f.id==='authInviteForm'){\r\n   let r=await fetch('/api/auth/accept-invite',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:inviteTok,name:fd.get('authName'),password:fd.get('authPass')})}),j=await r.json();\r\n   if(!r.ok)throw Error(j.error||'Invite failed');\r\n   history.replaceState(null,'',VIEW==='admin'?'/admin':VIEW==='staff'?'/staff':'/business');\r\n   csrfToken=j.csrfToken||'';location.href='/business';return;\r\n  }\r\n  if(f.id==='authForgotForm'){\r\n   let r=await fetch('/api/auth/forgot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:fd.get('authEmail')})}),j=await r.json();\r\n   if(!r.ok)throw Error(j.error||'Request failed');\r\n   renderAuthGate(j.message,'login');return;\r\n  }\r\n  if(f.id==='authResetForm'){\r\n   let r=await fetch('/api/auth/reset',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:resetTok,password:fd.get('authPass')})}),j=await r.json();\r\n   if(!r.ok)throw Error(j.error||'Reset failed');\r\n   history.replaceState(null,'','/business');\r\n   renderAuthGate(j.message,'login');return;\r\n  }\r\n  if(f.id==='grantForm'){\r\n   let res=await request({type:'grantRole',businessId:fd.get('roleBiz'),email:fd.get('roleEmail'),role:fd.get('roleType')});\r\n   close();render();\r\n   if(res.inviteUrl){modalShow('Invitation link ready','<p class=\"small\">SMTP email is not configured on this environment. Share this private one-time 48h setup link with '+esc(res.email)+':</p><div class=\"field\"><input readonly value=\"'+esc(res.inviteUrl)+'\"></div>'+btn('Copy invite link','copy','','data-text=\"'+esc(res.inviteUrl)+'\"'));}\r\n   else toast(res.emailSent?'Role granted and invitation email sent.':'Role granted to existing user.');\r\n  }else if(f.id==='planForm'){\r\n   await request({type:'setBusinessPlan',businessId:fd.get('businessId'),plan:fd.get('planName'),status:fd.get('planStatus')});\r\n   close();render();toast('Plan updated.');\r\n  }else if(f.id==='businessForm'){\r\n   let r=await request({type:'addBusiness',name:fd.get('bizName'),template:fd.get('bizTemplate'),location:fd.get('bizLocation')});\r\n   close();selected=r.businessId;localStorage.setItem('ll-business',selected);goto('Businesses');toast('Business created successfully. Open it to design its card.');\r\n  }else if(f.id==='adjustForm'){\r\n   let opKey='adjust:'+B().id+':'+fd.get('customerId'),opId=getOpId(opKey);\r\n   await request({type:'adjust',businessId:B().id,customerId:fd.get('customerId'),delta:Number(fd.get('delta')),reason:fd.get('reason'),operationId:opId});\r\n   clearOpId(opKey);close();render();toast('Audited balance adjustment applied.');\r\n  }else if(f.id==='customerForm'||f.id==='publicJoin'){\r\n   let opKey='join:'+(f.id==='publicJoin'?joinId:B().id),opId=getOpId(opKey);\r\n   let r=await request({type:'join',businessId:f.id==='publicJoin'?joinId:B().id,name:fd.get('custName'),contact:fd.get('custContact'),birthday:fd.get('custBirthday'),consent:fd.has('consent'),ref:refCode,operationId:opId});\r\n   clearOpId(opKey);\r\n   if(f.id==='publicJoin'){location.href='/?card='+encodeURIComponent(r.code);return}\r\n   close();goto('Customers');openCard(r.customerId);toast('Customer card created.');\r\n  }else if(f.id==='scanForm'){\r\n   findCode(fd.get('scanCode')||$('#scanCode').value);\r\n  }\r\n }catch(err){toast(err.message,true)}\r\n});\r\nload();\r\n";
const qrModules={"index":function(require,module,exports){
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

var QR8bitByte = require('./QR8bitByte');
var QRUtil = require('./QRUtil');
var QRPolynomial = require('./QRPolynomial');
var QRRSBlock = require('./QRRSBlock');
var QRBitBuffer = require('./QRBitBuffer');

function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

module.exports = QRCode;

},
"QR8bitByte":function(require,module,exports){
var QRMode = require('./QRMode');

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

module.exports = QR8bitByte;

},
"QRBitBuffer":function(require,module,exports){
function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

module.exports = QRBitBuffer;

},
"QRErrorCorrectLevel":function(require,module,exports){
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
"QRMaskPattern":function(require,module,exports){
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
"QRMath":function(require,module,exports){
var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

module.exports = QRMath;

},
"QRMode":function(require,module,exports){
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
"QRPolynomial":function(require,module,exports){
var QRMath = require('./QRMath');

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

module.exports = QRPolynomial;

},
"QRRSBlock":function(require,module,exports){
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

module.exports = QRRSBlock;

},
"QRUtil":function(require,module,exports){
var QRMode = require('./QRMode');
var QRPolynomial = require('./QRPolynomial');
var QRMath = require('./QRMath');
var QRMaskPattern = require('./QRMaskPattern');

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

module.exports = QRUtil;

}};
const qrCache={};function qrRequire(id){id=id.replace(/^\.\//,"");if(!qrCache[id]){let module={exports:{}};qrCache[id]=module;qrModules[id](qrRequire,module,module.exports)}return qrCache[id].exports}
// Hosted identity comes only from the Sites authentication dispatch.
function actorOf(req,env,s){
 const id=req.headers.get('oai-authenticated-user-id'), email=(req.headers.get('oai-authenticated-user-email')||'').trim().toLowerCase();
 if(!id||!email)return null;
 let admin=typeof env.ADMIN_EMAIL==='string'&&email===env.ADMIN_EMAIL.trim().toLowerCase();
 let grants=(s.roles||[]).filter(r=>r.email===email);
 return {email,id,admin,grants};
}
function canRole(actor,bid,role){return !!(actor&&(actor.admin||actor.grants.some(r=>r.businessId===bid&&(r.role==='merchant'||(role==='staff'&&r.role==='staff')))))}
function scoped(s,actor,view){
 if(!actor)throw Error('Sign in to continue.');
 if(view==='admin'&&!actor.admin)throw Error('Administrator access required.');
 if(actor.admin)return {...s,roles:s.roles||[],actor:{kind:'admin',preview:view!=='admin'}};
 const allowed=new Set(actor.grants.filter(r=>view==='staff'||r.role==='merchant').map(r=>r.businessId));
 const businesses=s.businesses.filter(b=>allowed.has(b.id)&&b.status!=='suspended');
 if(!businesses.length)throw Error('No '+(view==='staff'?'staff':'business owner')+' access. Ask your administrator to invite your ChatGPT account.');
 const ids=new Set(businesses.map(b=>b.id));
 const customers=s.customers.filter(c=>ids.has(c.businessId)).map(c=>view==='staff'?{...c,contact:'',birthday:'',referredBy:''}:c);
 const events=view==='staff'?[]:s.events.filter(e=>ids.has(e.businessId));
 const roles=view==='staff'?[]:(s.roles||[]).filter(r=>ids.has(r.businessId)&&r.role==='staff');
 return {...s,businesses,customers,events,campaignRuns:view==='staff'?[]:s.campaignRuns.filter(r=>ids.has(r.businessId)),roles,actor:{kind:view==='staff'?'staff':'merchant',preview:false}};
}
function authorize(s,actor,a,view){
 if(!actor)throw Error('Sign in to continue.');
 if(a.type==='addBusiness'||a.type==='setBusinessPlan') {if(!actor.admin||view!=='admin')throw Error('Administrator access required.');return;}
 const b=getBusiness(s,a.businessId);
 if(!actor.admin&&b.status==='suspended')throw Error('This workspace is suspended.');
 if(a.type==='grantRole'||a.type==='revokeRole'){
  if(actor.admin&&view==='admin')return;
  if(view!=='business'||!canRole(actor,b.id,'merchant'))throw Error('Business owner access required.');
  if(a.type==='grantRole'&&a.role!=='staff')throw Error('Only the super admin can grant business owner access.');
  if(a.type==='revokeRole'&&!(s.roles||[]).some(r=>r.id===a.id&&r.businessId===b.id&&r.role==='staff'))throw Error('Only staff access can be revoked here.');
  return;
 }
 const staffAction=['earn','redeem'].includes(a.type);
 if(view==='staff'&&!staffAction)throw Error('Staff scanner cannot change business settings.');
 if(!canRole(actor,b.id,staffAction?'staff':'merchant'))throw Error('You do not have access to this business.');
}
function publicState(s,params){
 const code=params.get('card'),bid=params.get('join');let c=code?s.customers.find(c=>c.code===code):null;
 let b=s.businesses.find(x=>x.id===(c?.businessId||bid));
 if(!b||b.status==='suspended')return {business:null,customer:null};
 return {business:{id:b.id,name:b.name,category:b.category,program:b.program,symbol:b.symbol,color:b.color,accent:b.accent,designStyle:b.designStyle,logo:b.logo,mode:b.mode,unit:b.unit,threshold:b.threshold,reward:b.reward},customer:c?{id:c.id,name:c.name,balance:c.balance,code:c.code,businessId:c.businessId}:null};
}

const DESIGN_STYLES=[{id:'classic',name:'Signature',description:'Balanced stamp grid'},{id:'bold',name:'Bold Club',description:'Oversized brand and counter'},{id:'minimal',name:'Minimal',description:'Clean high-contrast layout'},{id:'ticket',name:'Ticket',description:'Perforated reward pass'},{id:'luxe',name:'Luxe',description:'Premium tier & gold accents'}];
const TEMPLATES=[
 {id:'cafe',category:'Café',name:'The coffee club',symbol:'☕',color:'#234c45',accent:'#eebb86',mode:'stamps',threshold:8,reward:'Free coffee',unit:'stamps'},
 {id:'restaurant',category:'Restaurant',name:'Dine & delight',symbol:'🍴',color:'#a23829',accent:'#ffd097',mode:'points',threshold:100,reward:'15% off your meal',unit:'points'},
 {id:'salon',category:'Salon',name:'Beauty circle',symbol:'✂',color:'#814765',accent:'#fbd4d8',mode:'stamps',threshold:5,reward:'20% off next service',unit:'visits'},
 {id:'clinic',category:'Clinic',name:'Care membership',symbol:'✚',color:'#28617d',accent:'#a1e9ef',mode:'visits',threshold:6,reward:'Membership milestone',unit:'visits'},
 {id:'retail',category:'Retail',name:'Shop & save',symbol:'✦',color:'#393777',accent:'#d3caff',mode:'points',threshold:100,reward:'PKR 500 voucher',unit:'points'},
 {id:'gym',category:'Gym',name:'Move club',symbol:'⚡',color:'#293440',accent:'#cdf46c',mode:'visits',threshold:10,reward:'Guest day pass',unit:'visits'},
 {id:'bakery',category:'Bakery',name:'Fresh rewards',symbol:'🥐',color:'#7c493a',accent:'#f8d3ae',mode:'stamps',threshold:6,reward:'Free pastry',unit:'stamps'},
 {id:'other',category:'Other',name:'Your rewards',symbol:'★',color:'#174b76',accent:'#d4eafa',mode:'stamps',threshold:10,reward:'Special reward',unit:'stamps'}
];
const now=()=>new Date().toISOString(), ago=d=>new Date(Date.now()-d*86400000).toISOString();
const uid=()=>crypto.randomUUID().replaceAll('-','').slice(0,18);
const token=()=> 'LL-'+crypto.randomUUID().replaceAll('-','').slice(0,24).toUpperCase();
const text=(v,n=100)=>String(v??'').trim().slice(0,n);
const hex=(v,f)=>/^#[0-9a-fA-F]{6}$/.test(v)?v:f;
const integer=(v,min,max)=>Math.min(max,Math.max(min,Math.round(Number(v)||min)));
function business(name,template,id=uid()){let t=TEMPLATES.find(x=>x.id===template)||TEMPLATES[0];return {...t,id,template:t.id,designStyle:'classic',plan:'Starter',status:'active',name,program:t.name,logo:'',joined:now(),location:'Lahore',branches:1,campaigns:{inactive:true,days:21,birthday:true,referral:true,nearby:false,bonus:1,radius:300}}}
function seed(){let a=business('The Daily Brew','cafe','brew-demo'),b=business('Bloom Studio','salon','bloom-demo'),c=business('Northside Fitness','gym','gym-demo');let names=['Ayesha Khan','Shoaib Malik','Zayn Ahmed','Hamza Ali','Sana Iqbal','Bilal Hussain','Maria Shah','Usman Raza'];let customers=names.map((name,i)=>({id:uid(),businessId:a.id,name,contact:'demo-'+(i+1)+'@example.test',code:token(),balance:[5,7,2,8,1,4,0,3][i],joined:ago(45-i*3),last:ago([2,3,5,1,28,35,8,25][i]),birthday:'',visits:[5,7,2,8,1,4,0,3][i],referredBy:'',birthdayYear:0}));let events=customers.flatMap((c,i)=>Array.from({length:c.visits},(_,j)=>({id:uid(),businessId:a.id,customerId:c.id,kind:'earn',amount:1,at:ago(Math.max(1,Math.floor((i+j)*1.3))),note:'Demo purchase'})));return {businesses:[a,b,c],customers,events,campaignRuns:[],roles:[],created:now()}}
function getBusiness(s,id){let b=s.businesses.find(x=>x.id===id);if(!b)throw Error('Business not found.');return b}
function customer(s,id,bid){let c=s.customers.find(x=>x.id===id&&x.businessId===bid);if(!c)throw Error('Customer not found in this business.');return c}
function event(s,b,c,kind,amount,note){s.events.unshift({id:uid(),businessId:b.id,customerId:c.id,kind,amount,at:now(),note});if(s.events.length>10000)s.events=s.events.slice(0,10000)}
function action(s,a){let b,c,t;switch(a.type){
case 'grantRole':b=getBusiness(s,a.businessId);{let email=text(a.email,180).toLowerCase(),role=a.role;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Enter a valid email address.');if(!['merchant','staff'].includes(role))throw Error('Invalid role.');s.roles=s.roles||[];if(s.roles.some(x=>x.businessId===b.id&&x.email===email&&x.role===role))throw Error('That access is already granted.');s.roles.push({id:uid(),businessId:b.id,email,role,created:now()});return {}}
case 'revokeRole':b=getBusiness(s,a.businessId);s.roles=(s.roles||[]).filter(r=>!(r.id===a.id&&r.businessId===b.id));return {};
case 'setBusinessPlan':b=getBusiness(s,a.businessId);b.plan=['Starter','Growth','Pro'].includes(a.plan)?a.plan:'Starter';b.status=a.status==='suspended'?'suspended':'active';return {};
case 'addBusiness':{let name=text(a.name,70);if(!name)throw Error('Business name is required.');b=business(name,a.template);b.location=text(a.location,70)||'Pakistan';s.businesses.push(b);return {businessId:b.id}}
case 'saveDesign':b=getBusiness(s,a.businessId);t=TEMPLATES.find(x=>x.id===a.template)||TEMPLATES.find(x=>x.id===b.template);b.template=t.id;b.category=t.category;b.designStyle=DESIGN_STYLES.some(x=>x.id===a.designStyle)?a.designStyle:'classic';b.name=text(a.name,70)||b.name;b.program=text(a.program,60)||t.name;b.symbol=text(a.symbol,8)||t.symbol;b.color=hex(a.color,t.color);b.accent=hex(a.accent,t.accent);b.reward=text(a.reward,90)||t.reward;b.mode=['stamps','points','visits'].includes(a.mode)?a.mode:t.mode;b.unit=b.mode==='points'?'points':b.mode==='visits'?'visits':'stamps';b.threshold=integer(a.threshold,1,500);b.location=text(a.location,70)||b.location;b.logo=typeof a.logo==='string'&&a.logo.length<230000&&/^data:image\/(png|jpeg|webp);base64,/.test(a.logo)?a.logo:'';return {businessId:b.id};
case 'join':b=getBusiness(s,a.businessId);{let name=text(a.name,80),contact=text(a.contact,100);if(!name||!contact)throw Error('Name and email or phone are required.');let existing=s.customers.find(x=>x.businessId===b.id&&x.contact.toLowerCase()===contact.toLowerCase());if(existing)throw Error('This contact already has a card for this business.');let ref=s.customers.find(x=>x.businessId===b.id&&x.code===a.ref);c={id:uid(),businessId:b.id,name,contact,code:token(),balance:0,joined:now(),last:now(),visits:0,birthday:/^\d{4}-\d{2}-\d{2}$/.test(a.birthday)?a.birthday:'',referredBy:ref?.id||'',birthdayYear:0};s.customers.push(c);event(s,b,c,'join',0,'Card created');return {customerId:c.id,code:c.code}}
case 'earn':b=getBusiness(s,a.businessId);c=customer(s,a.customerId,b.id);{let amount=b.mode==='points'?integer(a.amount,1,1000):1;if(c.balance+amount>1000000)throw Error('Balance limit reached.');let first=c.visits===0;c.balance+=amount;c.visits++;c.last=now();event(s,b,c,'earn',amount,'Staff recorded visit');if(first&&c.referredBy&&b.campaigns.referral){let ref=s.customers.find(x=>x.businessId===b.id&&x.id===c.referredBy);if(ref){ref.balance+=b.campaigns.bonus;event(s,b,ref,'referral',b.campaigns.bonus,'Referral first visit')}}return {balance:c.balance}}
case 'redeem':b=getBusiness(s,a.businessId);c=customer(s,a.customerId,b.id);if(c.balance<b.threshold)throw Error('Not enough '+b.unit+'.');c.balance-=b.threshold;c.last=now();event(s,b,c,'redeem',-b.threshold,b.reward);return {balance:c.balance}
case 'campaigns':b=getBusiness(s,a.businessId);b.campaigns={inactive:!!a.inactive,days:integer(a.days,1,365),birthday:!!a.birthday,referral:!!a.referral,nearby:!!a.nearby,bonus:integer(a.bonus,1,100),radius:integer(a.radius,100,2000)};return {};
case 'runCampaigns':b=getBusiness(s,a.businessId);{let inactive=0,birthdays=0,asOf=new Date(),year=asOf.getUTCFullYear(),today=asOf.toISOString().slice(5,10);for(let u of s.customers.filter(x=>x.businessId===b.id)){if(b.campaigns.inactive&&(Date.now()-new Date(u.last).getTime())/86400000>=b.campaigns.days)inactive++;if(b.campaigns.birthday&&u.birthday.slice(5,10)===today&&u.birthdayYear!==year){u.balance+=b.campaigns.bonus;u.birthdayYear=year;birthdays++;event(s,b,u,'birthday',b.campaigns.bonus,'Birthday bonus')}}s.campaignRuns.unshift({id:uid(),businessId:b.id,at:now(),inactive,birthdays});return {inactive,birthdays}}
default:throw Error('Unknown action.');}}
async function readState(db){let row=await db.prepare('SELECT body,revision FROM app_state WHERE id=1').first();if(!row){await db.prepare('INSERT OR IGNORE INTO app_state (id,revision,body) VALUES (1,0,?)').bind(JSON.stringify(seed())).run();row=await db.prepare('SELECT body,revision FROM app_state WHERE id=1').first()}let state=JSON.parse(row.body);state.roles=state.roles||[];for(let b of state.businesses){b.designStyle=b.designStyle||'classic';b.plan=b.plan||'Starter';b.status=b.status||'active'}return {state,revision:row.revision}}
function json(x,status=200){return new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})}
let fallback; // used only by self-contained local tests
async function fetchHandler(req,env){let url=new URL(req.url);try{
 if(url.pathname==='/app.js')return new Response(APP_JS,{headers:{'Content-Type':'application/javascript; charset=utf-8'}});
 if(url.pathname==='/style.css')return new Response(CSS,{headers:{'Content-Type':'text/css; charset=utf-8'}});
 if(url.pathname==='/api/qr'){let val=url.searchParams.get('value')||'';if(!val||val.length>500)return new Response('Invalid QR value',{status:400});let QR=qrRequire('index'),q=new QR(-1,1);q.addData(val);q.make();let n=q.getModuleCount(),paths=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))paths.push('M'+(x+4)+' '+(y+4)+'h1v1h-1z');return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h'+(n+8)+'v'+(n+8)+'H0z"/><path fill="#101b26" d="'+paths.join('')+'"/></svg>',{headers:{'Content-Type':'image/svg+xml','Cache-Control':'private, max-age=300'}})}
 if(url.pathname==='/api/public'&&req.method==='GET'){if(!env.DB)return json({error:'Database not configured'},503);let {state}=await readState(env.DB);return json(publicState(state,url.searchParams))}
 if(url.pathname==='/api/state'&&req.method==='GET'){if(!env.DB)return json({error:'Database not configured'},503);let {state,revision}=await readState(env.DB),actor=actorOf(req,env,state),view=url.searchParams.get('view')||'admin';if(!actor)return json({error:'Sign in with ChatGPT to continue.'},401);try{return json({state:scoped(state,actor,view),revision,templates:TEMPLATES,styles:DESIGN_STYLES})}catch(e){return json({error:e.message},403)}}
 if((url.pathname==='/api/action'||url.pathname==='/api/join')&&req.method==='POST'){
 if(!env.DB)return json({error:'Database not configured'},503);if(!req.headers.get('content-type')?.includes('application/json'))return json({error:'JSON required'},415);if(req.headers.get('origin')&&req.headers.get('origin')!==url.origin)return json({error:'Invalid origin'},403);let raw=await req.text();if(raw.length>300000)return json({error:'Request too large'},413);let a=JSON.parse(raw),isJoin=url.pathname==='/api/join',view=url.searchParams.get('view')||'admin';if(isJoin&&a.type!=='join')return json({error:'Invalid action'},400);
 for(let tries=0;tries<4;tries++){let {state,revision}=await readState(env.DB),actor=actorOf(req,env,state);if(!isJoin){if(!actor)return json({error:'Sign in to continue.'},401);try{scoped(state,actor,view);authorize(state,actor,a,view)}catch(e){return json({error:e.message},403)}}else{try{if(getBusiness(state,a.businessId).status==='suspended')throw Error('Enrollment unavailable.')}catch(e){return json({error:e.message},400)}}
 let result;try{result=action(state,a)}catch(e){return json({error:e.message},400)}let update=await env.DB.prepare('UPDATE app_state SET body=?,revision=revision+1 WHERE id=1 AND revision=?').bind(JSON.stringify(state),revision).run();if(update.meta.changes===1)return json({...(isJoin?{}:{state:scoped(state,actor,view)}),result,revision:revision+1})}
 return json({error:'Changes collided. Try again.'},409)}
 if(url.pathname.startsWith('/api/'))return json({error:'Not found'},404);
 return new Response(HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Permissions-Policy':'camera=(self)'}})
 }catch(e){console.error(e);return json({error:'Could not complete this request. Please retry.'},500)}}
export default {fetch:fetchHandler};
export {action,seed,TEMPLATES,DESIGN_STYLES};
