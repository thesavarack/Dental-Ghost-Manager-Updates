// Dental Ghost registration form, made by make-form.py from form-source.html. Do not edit here.
(() => {
if (document.getElementById("dgf")) return;
const host = document.getElementById("dgf-host") || document.currentScript.parentNode.insertBefore(document.createElement("div"), document.currentScript);
const style = document.createElement("style");
style.textContent = "#dgf{--green:#395144;--beige:#f1f0ea;--gold:#a47843;--text:#1f2d26;--muted:#5b665f;--line:#d6d3c7;--card:#ffffff;--chip:#f6f4ee;text-align:left;letter-spacing:normal;max-width:640px;margin:0 auto;background:var(--beige);color:var(--text);border-radius:8px;overflow:hidden;font:16px/1.45 Inter,system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}#dgf,#dgf *{box-sizing:border-box}#dgf .dg-bar{background:var(--green);color:var(--beige);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px}#dgf .dg-bar h1{font:inherit;font-family:Lora,Georgia,\"Times New Roman\",serif;font-size:19px;font-weight:600;margin:0;color:inherit}#dgf .dg-lang{display:flex;gap:4px;flex:none}#dgf .dg-lang button{background:transparent;color:var(--beige);border:1px solid #f1f0ea80;border-radius:8px;padding:4px 10px;font:inherit;font-size:14px;cursor:pointer}#dgf .dg-lang button.on{background:var(--gold);border-color:var(--gold)}#dgf .dg-body{padding:16px}#dgf .dg-card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:18px;margin-bottom:14px}#dgf h2{font:inherit;font-size:20px;font-weight:500;margin:0 0 6px;color:var(--text)}#dgf p{margin:0 0 10px}#dgf .dg-label{display:block;margin:14px 0 6px;font-size:14px;font-weight:500;color:var(--muted)}#dgf .dg-hint{color:var(--muted);font-size:13px;margin:4px 0 0}#dgf .dg-lock{font-size:14px;color:var(--muted)}#dgf input[type=text],#dgf input[type=tel],#dgf input[type=email],#dgf select{width:100%;height:52px;padding:0 14px;font:inherit;color:var(--text);background:var(--card);border:1px solid #9aa39d;border-radius:8px;outline:none;margin:0}#dgf input:focus,#dgf select:focus{border:2px solid var(--gold);padding:0 13px}#dgf .dg-date{display:grid;grid-template-columns:1fr 1.6fr 1.2fr;gap:8px}#dgf .dg-date span{display:block;font-size:13px;color:var(--muted);margin-bottom:4px}#dgf .dg-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}#dgf .dg-chip{display:inline-flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border:1px solid var(--line);border-radius:8px;background:var(--chip);font-size:15px}#dgf .dg-chip.allergy{border-color:var(--gold);color:var(--gold);font-weight:500}#dgf .dg-chip button{border:0;background:transparent;color:inherit;font-size:18px;line-height:1;padding:0 4px;cursor:pointer}#dgf .dg-add{display:flex;gap:8px}#dgf .dg-add button{flex:none;width:52px;height:52px;border:0;border-radius:8px;background:var(--green);color:var(--beige);font-size:26px;cursor:pointer}#dgf .dg-suggest{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#dgf .dg-suggest button{border:1px dashed var(--line);background:transparent;color:var(--muted);border-radius:8px;padding:5px 10px;font:inherit;font-size:14px;cursor:pointer}#dgf .dg-switch{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;cursor:pointer;font-weight:400}#dgf #dg-rmRow{margin-top:18px}#dgf .dg-switch input{position:absolute;opacity:0;width:1px;height:1px}#dgf .dg-track{flex:none;width:52px;height:32px;border-radius:16px;background:#e4e1d6;border:2px solid #9aa39d;position:relative;transition:background .15s}#dgf .dg-track::after{content:\"\";position:absolute;top:6px;left:6px;width:16px;height:16px;border-radius:50%;background:#7d877f;transition:all .15s}#dgf .dg-switch input:checked + .dg-track{background:var(--green);border-color:var(--green)}#dgf .dg-switch input:checked + .dg-track::after{left:22px;top:2px;width:24px;height:24px;background:var(--beige)}#dgf .dg-switch input:focus-visible + .dg-track{outline:2px solid var(--gold);outline-offset:2px}#dgf .dg-consent{display:flex;gap:10px;align-items:flex-start;cursor:pointer}#dgf .dg-consent input{width:22px;height:22px;margin:1px 0 0;flex:none;accent-color:#395144}#dgf .dg-main{display:block;width:100%;padding:15px;margin-top:12px;font:inherit;font-weight:600;background:var(--green);color:var(--beige);border:0;border-radius:8px;cursor:pointer;text-align:center}#dgf .dg-second{display:inline-block;padding:10px 14px;margin:6px 6px 0 0;font:inherit;background:transparent;color:var(--text);border:1px solid var(--line);border-radius:8px;text-decoration:none;cursor:pointer}#dgf .dg-error{color:#b23a48;font-weight:500;margin-top:10px}#dgf #dg-code{font-family:ui-monospace,monospace;font-size:12px;word-break:break-all;background:var(--beige);padding:8px;border-radius:8px;max-height:120px;overflow:auto;margin-top:10px}#dgf [hidden]{display:none !important}#dgf .dg-start{text-align:center;padding:24px 18px}#dgf .dg-start img{display:block;max-width:220px;max-height:120px;margin:0 auto 14px}#dgf .dg-start h2{font-size:22px;margin-bottom:10px}#dgf .dg-links{display:flex;flex-wrap:wrap;gap:6px 18px;justify-content:center;margin-top:16px}#dgf .dg-link{background:none;border:0;padding:4px 0;color:var(--green);text-decoration:underline;font:inherit;font-size:14px;cursor:pointer}#dgf .dg-doc h3{font:inherit;font-weight:600;margin:14px 0 4px}#dgf .dg-doc p{margin:0 0 8px}#dgf .dg-contact{margin:4px 0 14px;font-size:15px}#dgf .dg-contact p{margin:0 0 4px}#dgf .dg-contact a,#dgf .dg-doc a{color:var(--green)}#dgf .dg-price{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line)}#dgf .dg-price span:last-child{white-space:nowrap;font-weight:600}#dgf #dg-book{display:block;width:100%;margin:12px 0 0;padding:14px;text-align:center;font-weight:500;border-color:#39514466}#dgf .dg-times{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 8px}#dgf .dg-times button{min-width:76px;min-height:48px;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--chip);color:var(--text);font:inherit;cursor:pointer}#dgf .dg-times button.on{background:var(--green);border-color:var(--green);color:var(--beige);font-weight:600}#dgf.dg-bk .dg-new{display:none !important}";
document.head.appendChild(style);
host.innerHTML = "<div id=\"dgf\"><div class=\"dg-bar\"><h1 data-t=\"title\"></h1><div class=\"dg-lang\"><button type=\"button\" data-lang=\"sr\">SR</button><button type=\"button\" data-lang=\"ru\">RU</button><button type=\"button\" data-lang=\"en\">EN</button></div></div><div class=\"dg-body\"><p id=\"dg-badlink\" class=\"dg-card dg-error\" hidden data-t=\"badLink\"></p><div id=\"dg-start\" class=\"dg-card dg-start\"><img id=\"dg-logo\" alt=\"\" hidden><h2 id=\"dg-clinic\"></h2><p data-t=\"startIntro\"></p><div id=\"dg-contact\" class=\"dg-contact\" hidden></div><button class=\"dg-main\" type=\"button\" id=\"dg-begin\" data-t=\"begin\"></button><button class=\"dg-second\" type=\"button\" id=\"dg-book\" data-t=\"bookBegin\" hidden></button><div class=\"dg-links\"><button class=\"dg-link\" type=\"button\" id=\"dg-pricesLink\" data-t=\"pricesLink\" hidden></button><button class=\"dg-link\" type=\"button\" data-doc=\"privacyDoc\" data-t=\"privacyLink\"></button><button class=\"dg-link\" type=\"button\" data-doc=\"termsDoc\" data-t=\"termsLink\"></button></div></div><div id=\"dg-doc\" class=\"dg-card dg-doc\" hidden><h2 id=\"dg-docTitle\"></h2><div id=\"dg-docBody\"></div><button class=\"dg-main\" type=\"button\" id=\"dg-docBack\" data-t=\"back\"></button></div><div id=\"dg-form\" hidden><p data-t=\"intro\"></p><p class=\"dg-lock\" data-t=\"privacy\"></p><div class=\"dg-card\"><label class=\"dg-label\" for=\"dg-n\" data-t=\"name\"></label><input id=\"dg-n\" type=\"text\" autocomplete=\"name\" autocapitalize=\"words\" maxlength=\"200\"><span class=\"dg-label\" data-t=\"birth\"></span><div class=\"dg-date\"><label><span data-t=\"day\"></span><select id=\"dg-bd\"></select></label><label><span data-t=\"month\"></span><select id=\"dg-bm\"></select></label><label><span data-t=\"year\"></span><select id=\"dg-by\"></select></label></div><div id=\"dg-gBox\" hidden><label class=\"dg-label\" for=\"dg-g\" data-t=\"guardian\"></label><input id=\"dg-g\" type=\"text\" autocapitalize=\"words\" maxlength=\"200\"><p class=\"dg-hint\" data-t=\"guardianHint\"></p></div><label class=\"dg-label\" for=\"dg-p\" data-t=\"phone\"></label><input id=\"dg-p\" type=\"tel\" autocomplete=\"tel\" maxlength=\"50\"><label class=\"dg-label\" for=\"dg-e\" data-t=\"email\"></label><input id=\"dg-e\" type=\"email\" autocomplete=\"email\" maxlength=\"200\"><label class=\"dg-label\" for=\"dg-a\" data-t=\"address\"></label><input id=\"dg-a\" type=\"text\" autocomplete=\"street-address\" autocapitalize=\"words\" maxlength=\"300\"><label class=\"dg-label\" for=\"dg-o\" data-t=\"occupation\"></label><input id=\"dg-o\" type=\"text\" maxlength=\"200\"></div><div class=\"dg-card\"><h2 data-t=\"medical\"></h2><div data-list=\"al\" data-ph=\"addAllergy\"></div><div data-list=\"di\" data-ph=\"addDisease\"></div><div data-list=\"rx\" data-ph=\"addMedication\"></div><label class=\"dg-switch\"><span data-t=\"underTreatment\"></span><input id=\"dg-mt\" type=\"checkbox\"><span class=\"dg-track\"></span></label><div id=\"dg-mdBox\" hidden><label class=\"dg-label\" for=\"dg-md\" data-t=\"treatmentWhich\"></label><input id=\"dg-md\" type=\"text\" maxlength=\"500\"></div><label class=\"dg-switch\"><span data-t=\"pregnant\"></span><input id=\"dg-pr\" type=\"checkbox\"><span class=\"dg-track\"></span></label></div><div id=\"dg-apBox\" class=\"dg-card\" hidden><h2 id=\"dg-apTitle\"></h2><p class=\"dg-hint\" data-t=\"pickHint\"></p><label class=\"dg-label\" for=\"dg-apDay\" data-t=\"day\"></label><select id=\"dg-apDay\"></select><div id=\"dg-apTimes\" class=\"dg-times\"></div><p class=\"dg-hint\" id=\"dg-apLater\" data-t=\"pickLater\"></p></div><div class=\"dg-card\"><label class=\"dg-consent\"><input id=\"dg-c\" type=\"checkbox\"><span data-t=\"consent\"></span></label><p id=\"dg-formError\" class=\"dg-error\" hidden></p><button class=\"dg-main\" type=\"button\" id=\"dg-prepare\" data-t=\"prepare\"></button></div></div><div id=\"dg-sent\" class=\"dg-card\" hidden><h2 data-t=\"sentTitle\"></h2><p id=\"dg-sentBody\"></p><p id=\"dg-sentTime\" data-t=\"sentTime\" hidden></p><p class=\"dg-hint\" data-t=\"restartSoon\"></p><button class=\"dg-main dg-again\" type=\"button\" data-t=\"again\"></button></div><div id=\"dg-done\" class=\"dg-card\" hidden><h2 data-t=\"doneTitle\"></h2><p data-t=\"doneBody\"></p><button class=\"dg-main\" type=\"button\" id=\"dg-share\" data-t=\"send\"></button><p class=\"dg-hint\" style=\"margin-top:12px\" data-t=\"orCopy\"></p><button class=\"dg-second\" type=\"button\" id=\"dg-copy\" data-t=\"copy\"></button><a class=\"dg-second\" id=\"dg-sms\" data-t=\"sms\"></a><a class=\"dg-second\" id=\"dg-mail\" data-t=\"mail\"></a><p id=\"dg-code\"></p><button class=\"dg-second\" type=\"button\" id=\"dg-edit\" data-t=\"edit\"></button><button class=\"dg-main dg-again\" type=\"button\" data-t=\"again\"></button></div></div></div>";
})();
window.DGT=window.DGT||{};Object.assign(window.DGT,{
sr: {
title: "Prijava novog pacijenta",
startTitle: "Prijava novog pacijenta", startIntro: "Dobro do\u0161li. Pre prvog pregleda popunite kratak upitnik o sebi i svom zdravlju. Traje nekoliko minuta.",
begin: "Zapo\u010dni prijavu novog pacijenta", privacyLink: "Politika privatnosti", termsLink: "Uslovi kori\u0161\u0107enja", back: "Nazad",
again: "Nova prijava", restartSoon: "Stranica se za nekoliko sekundi vra\u0107a na po\u010detak, za slede\u0107eg pacijenta.", yourClinic: "va\u0161a ordinacija/stomatolog", map: "Prika\u017ei na mapi", days: ["pon", "uto", "sre", "\u010det", "pet", "sub", "ned"], pricesLink: "Cenovnik", from: "od", pricesNote: "Cene su okvirne. Ta\u010dna cena se dogovara na pregledu.",
privacyDoc: ["Politika privatnosti", [
["Ko obra\u0111uje podatke", "Rukovalac podacima je {clinic}. Za sva pitanja o va\u0161im podacima obratite se direktno ordinaciji."],
["Koje podatke", "Ime i prezime, datum ro\u0111enja, kontakt, adresu i zanimanje, zdravstvene podatke koje upi\u0161ete (alergije, bolesti, lekovi, le\u010denje, trudno\u0107a), doktora koga birate, ko vas je uputio, kako ste \u010duli za nas, da li i kako \u017eelite podsetnike i termin pregleda koji birate."],
["Za\u0161to", "Da biste bili upisani kao pacijent, da bi se zakazao termin koji tra\u017eite i da bi le\u010denje bilo bezbedno. Osnov je va\u0161a saglasnost i pru\u017eanje zdravstvene za\u0161tite (Zakon o za\u0161titi podataka o li\u010dnosti, GDPR \u010dl. 6 i 9)."],
["Kako se \u010duvaju", "Odgovori se \u0161ifruju na va\u0161em ure\u0111aju pre slanja i mo\u017ee da ih otvori samo aplikacija va\u0161e ordinacije. Ova stranica ni\u0161ta ne \u010duva. Ordinacija ih \u010duva u svojoj zdravstvenoj dokumentaciji onoliko dugo koliko zakon propisuje."],
["Va\u0161a prava", "Imate pravo na uvid, ispravku, brisanje (kada zakon to dozvoljava), ograni\u010denje obrade i prigovor, i mo\u017eete povu\u0107i saglasnost. Mo\u017eete se \u017ealiti Povereniku za informacije od javnog zna\u010daja i za\u0161titu podataka o li\u010dnosti."]]],
termsDoc: ["Uslovi kori\u0161\u0107enja", [
["Namena", "Ovaj upitnik slu\u017ei za prijavu pacijenta kod: {clinic}. Termin koji izaberete je zahtev dok ga ordinacija ne potvrdi. Upitnik nije medicinski savet. U hitnom slu\u010daju pozovite 194."],
["Ta\u010dni podaci", "Upi\u0161ite ta\u010dne i potpune podatke. Za osobu mla\u0111u od 18 godina upitnik popunjava roditelj ili staratelj. Ordinacija \u0107e podatke proveriti sa vama na prvom pregledu."],
["Odgovornost", "Za va\u0161e podatke odgovara ordinacija kojoj ih \u0161aljete. Upitnik je deo programa Dental Ghost Manager."]]],
intro: "Popunite podatke pre prvog pregleda. Na kraju \u0107ete dobiti kod koji po\u0161aljete svojoj ordinaciji/stomatologu porukom (Viber, SMS ili imejl).",
privacy: "\ud83d\udd12 Podaci se zaklju\u010davaju na va\u0161em ure\u0111aju tako da samo va\u0161a ordinacija/stomatolog mo\u017ee da ih pro\u010dita. Ova stranica ni\u0161ta ne \u010duva i ni\u0161ta ne \u0161alje.",
introAuto: "Popunite podatke pre prvog pregleda. Na kraju pritisnite \u201ePo\u0161alji ordinaciji/stomatologu\u201c i podaci sti\u017eu direktno va\u0161oj ordinaciji/stomatologu.",
privacyAuto: "\ud83d\udd12 Podaci se zaklju\u010davaju na va\u0161em ure\u0111aju tako da samo va\u0161a ordinacija/stomatolog mo\u017ee da ih pro\u010dita. Ova stranica ni\u0161ta ne \u010duva.",
to: "Podatke \u0161aljete:",
badLink: "Link nije potpun. Zamolite ordinaciju/stomatologa da vam ponovo po\u0161alje link za prijavu.",
name: "Ime i prezime *", birth: "Datum ro\u0111enja *", day: "Dan", month: "Mesec", year: "Godina",
months: ["januar", "februar", "mart", "april", "maj", "jun", "jul", "avgust", "septembar", "oktobar", "novembar", "decembar"],
phone: "Telefon *", email: "Imejl", address: "Adresa", occupation: "Zanimanje",
guardian: "Roditelj ili staratelj", guardianHint: "Pacijent je mla\u0111i od 18 godina.",
medical: "Medicinski podaci",
al: "Alergije", addAllergy: "Dodaj alergiju", di: "Bolesti", addDisease: "Dodaj bolest", rx: "Lekovi", addMedication: "Dodaj lek",
remove: "Ukloni", add: "Dodaj",
underTreatment: "Na le\u010denju", treatmentWhich: "Koje le\u010denje", pregnant: "Trudno\u0107a",
doctor: "Va\u0161 doktor *", chooseDoctor: "Izaberite doktora", needDoctor: "Izaberite doktora.",
heard: "Kako ste \u010duli za nas?", choose: "Izaberite", heardOther: "Napi\u0161ite kako",
heardOptions: { friend: "Preporuka prijatelja ili porodice", internet: "Pretraga na internetu (Google)", social: "Dru\u0161tvene mre\u017ee", doctor: "Drugi doktor", nearby: "Prolazio/la sam pored ordinacije", other: "Drugo" },
remind: "\u017delite li da vas podsetimo na budu\u0107e termine?", remindVia: "Kako da vas podsetimo? *", needRemindVia: "Izaberite kako da vas podsetimo.",
remindOptions: { Call: "Poziv", Sms: "SMS", Email: "Imejl", Viber: "Viber" },
referred: "Uputio me je drugi doktor", referredBy: "Ime doktora koji vas je uputio *", needReferrer: "Upi\u0161ite ime doktora koji vas je uputio.",
pregnancyMonth: "Mesec trudno\u0107e *", needMonth: "Izaberite mesec trudno\u0107e.",
consent: "Saglasan/saglasna sam da ordinacija/stomatolog \u010duva i obra\u0111uje ove podatke radi mog le\u010denja. *",
prepare: "Pripremi za slanje",
needName: "Upi\u0161ite ime i prezime.", needBirth: "Izaberite datum ro\u0111enja (dan, mesec i godinu).", needPhone: "Upi\u0161ite broj telefona.", needEmail: "Upi\u0161ite ispravan imejl.", needConsent: "Potrebna je va\u0161a saglasnost.",
noCrypto: "Ovaj pregleda\u010d ne mo\u017ee da zaklju\u010da podatke. Otvorite link u Chrome-u ili Safari-ju.",
sentTitle: "Poslato \u2713", sentBody: "Va\u0161a prijava je stigla va\u0161oj ordinaciji/stomatologu. Mo\u017eete da zatvorite ovu stranicu.", sendAuto: "Po\u0161alji ordinaciji/stomatologu", sending: "\u0160alje se\u2026",
doneTitle: "Spremno \u2713", doneBody: "Po\u0161aljite ovaj kod svojoj ordinaciji/stomatologu, na isti broj ili imejl odakle je stigao link. Ne menjajte tekst poruke.",
send: "Po\u0161alji ordinaciji/stomatologu", orCopy: "Ili kopirajte kod i po\u0161aljite ga sami:", copy: "Kopiraj", copied: "Kopirano \u2713",
sms: "SMS", mail: "Imejl", edit: "Izmeni podatke", message: "Prijava pacijenta (Dental Ghost):",
suggest: {
al: ["Penicilin", "Lokalni anestetik", "Lateks", "Aspirin / analgetici", "Jod"],
di: ["Dijabetes", "Visok krvni pritisak", "Bolest srca", "Astma", "Epilepsija", "Poreme\u0107aj zgru\u0161avanja krvi", "Hepatitis", "HIV", "Bolest \u0161titne \u017elezde", "Osteoporoza"],
rx: [],
},
},
ru: {
title: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043d\u043e\u0432\u043e\u0433\u043e \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430",
startTitle: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043d\u043e\u0432\u043e\u0433\u043e \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430", startIntro: "\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c! \u041f\u0435\u0440\u0435\u0434 \u043f\u0435\u0440\u0432\u044b\u043c \u043f\u0440\u0438\u0451\u043c\u043e\u043c \u0437\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u043a\u043e\u0440\u043e\u0442\u043a\u0443\u044e \u0430\u043d\u043a\u0435\u0442\u0443 \u043e \u0441\u0435\u0431\u0435 \u0438 \u0441\u0432\u043e\u0451\u043c \u0437\u0434\u043e\u0440\u043e\u0432\u044c\u0435. \u042d\u0442\u043e \u0437\u0430\u0439\u043c\u0451\u0442 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u043c\u0438\u043d\u0443\u0442.",
begin: "\u041d\u0430\u0447\u0430\u0442\u044c \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044e \u043d\u043e\u0432\u043e\u0433\u043e \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430", privacyLink: "\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438", termsLink: "\u0423\u0441\u043b\u043e\u0432\u0438\u044f \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u044f", back: "\u041d\u0430\u0437\u0430\u0434",
again: "\u041d\u043e\u0432\u0430\u044f \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f", restartSoon: "\u0427\u0435\u0440\u0435\u0437 \u043d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0441\u0435\u043a\u0443\u043d\u0434 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u0432\u0435\u0440\u043d\u0451\u0442\u0441\u044f \u0432 \u043d\u0430\u0447\u0430\u043b\u043e \u0434\u043b\u044f \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0435\u0433\u043e \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430.", yourClinic: "\u0432\u0430\u0448\u0430 \u043a\u043b\u0438\u043d\u0438\u043a\u0430/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433", map: "\u041f\u043e\u043a\u0430\u0437\u0430\u0442\u044c \u043d\u0430 \u043a\u0430\u0440\u0442\u0435", days: ["\u043f\u043d", "\u0432\u0442", "\u0441\u0440", "\u0447\u0442", "\u043f\u0442", "\u0441\u0431", "\u0432\u0441"], pricesLink: "\u0426\u0435\u043d\u044b", from: "\u043e\u0442", pricesNote: "\u0426\u0435\u043d\u044b \u043e\u0440\u0438\u0435\u043d\u0442\u0438\u0440\u043e\u0432\u043e\u0447\u043d\u044b\u0435. \u0422\u043e\u0447\u043d\u0430\u044f \u0446\u0435\u043d\u0430 \u0441\u043e\u0433\u043b\u0430\u0441\u0443\u0435\u0442\u0441\u044f \u043d\u0430 \u043f\u0440\u0438\u0451\u043c\u0435.",
privacyDoc: ["\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438", [
["\u041a\u0442\u043e \u043e\u0431\u0440\u0430\u0431\u0430\u0442\u044b\u0432\u0430\u0435\u0442 \u0434\u0430\u043d\u043d\u044b\u0435", "\u041e\u043f\u0435\u0440\u0430\u0442\u043e\u0440 \u0434\u0430\u043d\u043d\u044b\u0445: {clinic}. \u041f\u043e \u0432\u0441\u0435\u043c \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c \u043e \u0432\u0430\u0448\u0438\u0445 \u0434\u0430\u043d\u043d\u044b\u0445 \u043e\u0431\u0440\u0430\u0449\u0430\u0439\u0442\u0435\u0441\u044c \u043d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u0432 \u043a\u043b\u0438\u043d\u0438\u043a\u0443."],
["\u041a\u0430\u043a\u0438\u0435 \u0434\u0430\u043d\u043d\u044b\u0435", "\u0418\u043c\u044f \u0438 \u0444\u0430\u043c\u0438\u043b\u0438\u044f, \u0434\u0430\u0442\u0430 \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044f, \u043a\u043e\u043d\u0442\u0430\u043a\u0442\u044b, \u0430\u0434\u0440\u0435\u0441 \u0438 \u043f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u044f, \u043c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u0438\u0435 \u0434\u0430\u043d\u043d\u044b\u0435, \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0432\u044b \u0443\u043a\u0430\u0437\u044b\u0432\u0430\u0435\u0442\u0435 (\u0430\u043b\u043b\u0435\u0440\u0433\u0438\u0438, \u0437\u0430\u0431\u043e\u043b\u0435\u0432\u0430\u043d\u0438\u044f, \u043b\u0435\u043a\u0430\u0440\u0441\u0442\u0432\u0430, \u043b\u0435\u0447\u0435\u043d\u0438\u0435, \u0431\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u043e\u0441\u0442\u044c), \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u044b\u0439 \u0432\u0440\u0430\u0447, \u043a\u0442\u043e \u0432\u0430\u0441 \u043d\u0430\u043f\u0440\u0430\u0432\u0438\u043b, \u043a\u0430\u043a \u0432\u044b \u043e \u043d\u0430\u0441 \u0443\u0437\u043d\u0430\u043b\u0438 \u0438 \u0445\u043e\u0442\u0438\u0442\u0435 \u043b\u0438 \u0432\u044b \u043f\u043e\u043b\u0443\u0447\u0430\u0442\u044c \u043d\u0430\u043f\u043e\u043c\u0438\u043d\u0430\u043d\u0438\u044f \u0438 \u043a\u0430\u043a\u0438\u043c \u0441\u043f\u043e\u0441\u043e\u0431\u043e\u043c, \u0430 \u0442\u0430\u043a\u0436\u0435 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f \u043f\u0440\u0438\u0451\u043c\u0430."],
["\u0417\u0430\u0447\u0435\u043c", "\u0427\u0442\u043e\u0431\u044b \u0437\u0430\u043f\u0438\u0441\u0430\u0442\u044c \u0432\u0430\u0441 \u043a\u0430\u043a \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430, \u043d\u0430\u0437\u043d\u0430\u0447\u0438\u0442\u044c \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0435 \u0432\u0430\u043c\u0438 \u0432\u0440\u0435\u043c\u044f \u043f\u0440\u0438\u0451\u043c\u0430 \u0438 \u043e\u0431\u0435\u0441\u043f\u0435\u0447\u0438\u0442\u044c \u0431\u0435\u0437\u043e\u043f\u0430\u0441\u043d\u043e\u0435 \u043b\u0435\u0447\u0435\u043d\u0438\u0435. \u041e\u0441\u043d\u043e\u0432\u0430\u043d\u0438\u0435: \u0432\u0430\u0448\u0435 \u0441\u043e\u0433\u043b\u0430\u0441\u0438\u0435 \u0438 \u043e\u043a\u0430\u0437\u0430\u043d\u0438\u0435 \u043c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u043e\u0439 \u043f\u043e\u043c\u043e\u0449\u0438 (\u0417\u0430\u043a\u043e\u043d \u0421\u0435\u0440\u0431\u0438\u0438 \u043e \u0437\u0430\u0449\u0438\u0442\u0435 \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u0434\u0430\u043d\u043d\u044b\u0445, GDPR \u0441\u0442. 6 \u0438 9)."],
["\u041a\u0430\u043a \u0445\u0440\u0430\u043d\u044f\u0442\u0441\u044f", "\u041e\u0442\u0432\u0435\u0442\u044b \u0448\u0438\u0444\u0440\u0443\u044e\u0442\u0441\u044f \u043d\u0430 \u0432\u0430\u0448\u0435\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435 \u043f\u0435\u0440\u0435\u0434 \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u043e\u0439, \u0438 \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u0438\u0445 \u043c\u043e\u0436\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u043f\u0440\u0438\u043b\u043e\u0436\u0435\u043d\u0438\u0435 \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0438. \u042d\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0445\u0440\u0430\u043d\u0438\u0442. \u041a\u043b\u0438\u043d\u0438\u043a\u0430 \u0445\u0440\u0430\u043d\u0438\u0442 \u0438\u0445 \u0432 \u043c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u043e\u0439 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442\u0430\u0446\u0438\u0438 \u0441\u0442\u043e\u043b\u044c\u043a\u043e, \u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0437\u0430\u043a\u043e\u043d."],
["\u0412\u0430\u0448\u0438 \u043f\u0440\u0430\u0432\u0430", "\u0412\u044b \u0438\u043c\u0435\u0435\u0442\u0435 \u043f\u0440\u0430\u0432\u043e \u043d\u0430 \u0434\u043e\u0441\u0442\u0443\u043f, \u0438\u0441\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435, \u0443\u0434\u0430\u043b\u0435\u043d\u0438\u0435 (\u0435\u0441\u043b\u0438 \u0437\u0430\u043a\u043e\u043d \u043f\u043e\u0437\u0432\u043e\u043b\u044f\u0435\u0442), \u043e\u0433\u0440\u0430\u043d\u0438\u0447\u0435\u043d\u0438\u0435 \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0438 \u0438 \u0432\u043e\u0437\u0440\u0430\u0436\u0435\u043d\u0438\u0435, \u0430 \u0442\u0430\u043a\u0436\u0435 \u043c\u043e\u0436\u0435\u0442\u0435 \u043e\u0442\u043e\u0437\u0432\u0430\u0442\u044c \u0441\u043e\u0433\u043b\u0430\u0441\u0438\u0435. \u0412\u044b \u043c\u043e\u0436\u0435\u0442\u0435 \u043f\u043e\u0434\u0430\u0442\u044c \u0436\u0430\u043b\u043e\u0431\u0443 \u0423\u043f\u043e\u043b\u043d\u043e\u043c\u043e\u0447\u0435\u043d\u043d\u043e\u043c\u0443 \u043f\u043e \u0437\u0430\u0449\u0438\u0442\u0435 \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u0434\u0430\u043d\u043d\u044b\u0445 \u0421\u0435\u0440\u0431\u0438\u0438."]]],
termsDoc: ["\u0423\u0441\u043b\u043e\u0432\u0438\u044f \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u044f", [
["\u041d\u0430\u0437\u043d\u0430\u0447\u0435\u043d\u0438\u0435", "\u042d\u0442\u0430 \u0430\u043d\u043a\u0435\u0442\u0430 \u0441\u043b\u0443\u0436\u0438\u0442 \u0434\u043b\u044f \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438 \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430: {clinic}. \u0412\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f \u043f\u0440\u0438\u0451\u043c\u0430 \u043e\u0441\u0442\u0430\u0451\u0442\u0441\u044f \u0437\u0430\u043f\u0440\u043e\u0441\u043e\u043c, \u043f\u043e\u043a\u0430 \u043a\u043b\u0438\u043d\u0438\u043a\u0430 \u0435\u0433\u043e \u043d\u0435 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442. \u0410\u043d\u043a\u0435\u0442\u0430 \u043d\u0435 \u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u043c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u043e\u0439 \u043a\u043e\u043d\u0441\u0443\u043b\u044c\u0442\u0430\u0446\u0438\u0435\u0439. \u0412 \u044d\u043a\u0441\u0442\u0440\u0435\u043d\u043d\u043e\u043c \u0441\u043b\u0443\u0447\u0430\u0435 \u0437\u0432\u043e\u043d\u0438\u0442\u0435 194."],
["\u0412\u0435\u0440\u043d\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435", "\u0423\u043a\u0430\u0437\u044b\u0432\u0430\u0439\u0442\u0435 \u0432\u0435\u0440\u043d\u044b\u0435 \u0438 \u043f\u043e\u043b\u043d\u044b\u0435 \u0434\u0430\u043d\u043d\u044b\u0435. \u0417\u0430 \u043b\u0438\u0446\u043e \u043c\u043b\u0430\u0434\u0448\u0435 18 \u043b\u0435\u0442 \u0430\u043d\u043a\u0435\u0442\u0443 \u0437\u0430\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044c \u0438\u043b\u0438 \u043e\u043f\u0435\u043a\u0443\u043d. \u041a\u043b\u0438\u043d\u0438\u043a\u0430 \u043f\u0440\u043e\u0432\u0435\u0440\u0438\u0442 \u0434\u0430\u043d\u043d\u044b\u0435 \u0432\u043c\u0435\u0441\u0442\u0435 \u0441 \u0432\u0430\u043c\u0438 \u043d\u0430 \u043f\u0435\u0440\u0432\u043e\u043c \u043f\u0440\u0438\u0451\u043c\u0435."],
["\u041e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0441\u0442\u044c", "\u0417\u0430 \u0432\u0430\u0448\u0438 \u0434\u0430\u043d\u043d\u044b\u0435 \u043e\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043a\u043b\u0438\u043d\u0438\u043a\u0430, \u043a\u043e\u0442\u043e\u0440\u043e\u0439 \u0432\u044b \u0438\u0445 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442\u0435. \u0410\u043d\u043a\u0435\u0442\u0430 \u044f\u0432\u043b\u044f\u0435\u0442\u0441\u044f \u0447\u0430\u0441\u0442\u044c\u044e \u043f\u0440\u043e\u0433\u0440\u0430\u043c\u043c\u044b Dental Ghost Manager."]]],
intro: "\u041f\u043e\u0436\u0430\u043b\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0434\u043e \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u043f\u0440\u0438\u0451\u043c\u0430. \u0412 \u043a\u043e\u043d\u0446\u0435 \u0432\u044b \u043f\u043e\u043b\u0443\u0447\u0438\u0442\u0435 \u043a\u043e\u0434, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u043d\u0443\u0436\u043d\u043e \u043e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0435/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u0435\u043c (Viber, SMS \u0438\u043b\u0438 e-mail).",
privacy: "\ud83d\udd12 \u0414\u0430\u043d\u043d\u044b\u0435 \u0448\u0438\u0444\u0440\u0443\u044e\u0442\u0441\u044f \u043d\u0430 \u0432\u0430\u0448\u0435\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435, \u0438 \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u044c \u0438\u0445 \u0441\u043c\u043e\u0436\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u0430\u0448\u0430 \u043a\u043b\u0438\u043d\u0438\u043a\u0430/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433. \u042d\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442 \u0438 \u043d\u0438\u043a\u0443\u0434\u0430 \u043d\u0435 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u044f\u0435\u0442.",
introAuto: "\u041f\u043e\u0436\u0430\u043b\u0443\u0439\u0441\u0442\u0430, \u0437\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0434\u043e \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u043f\u0440\u0438\u0451\u043c\u0430. \u0412 \u043a\u043e\u043d\u0446\u0435 \u043d\u0430\u0436\u043c\u0438\u0442\u0435 \u00ab\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0432 \u043a\u043b\u0438\u043d\u0438\u043a\u0443/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443\u00bb, \u0438 \u0434\u0430\u043d\u043d\u044b\u0435 \u0441\u0440\u0430\u0437\u0443 \u043f\u0440\u0438\u0434\u0443\u0442 \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0435/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443.",
privacyAuto: "\ud83d\udd12 \u0414\u0430\u043d\u043d\u044b\u0435 \u0448\u0438\u0444\u0440\u0443\u044e\u0442\u0441\u044f \u043d\u0430 \u0432\u0430\u0448\u0435\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0435, \u0438 \u043f\u0440\u043e\u0447\u0438\u0442\u0430\u0442\u044c \u0438\u0445 \u0441\u043c\u043e\u0436\u0435\u0442 \u0442\u043e\u043b\u044c\u043a\u043e \u0432\u0430\u0448\u0430 \u043a\u043b\u0438\u043d\u0438\u043a\u0430/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433. \u042d\u0442\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0430 \u043d\u0438\u0447\u0435\u0433\u043e \u043d\u0435 \u0441\u043e\u0445\u0440\u0430\u043d\u044f\u0435\u0442.",
to: "\u041f\u043e\u043b\u0443\u0447\u0430\u0442\u0435\u043b\u044c \u0434\u0430\u043d\u043d\u044b\u0445:",
badLink: "\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0435\u043f\u043e\u043b\u043d\u0430\u044f. \u041f\u043e\u043f\u0440\u043e\u0441\u0438\u0442\u0435 \u043a\u043b\u0438\u043d\u0438\u043a\u0443/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0430 \u0435\u0449\u0451 \u0440\u0430\u0437 \u043f\u0440\u0438\u0441\u043b\u0430\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0443 \u0434\u043b\u044f \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u0438.",
name: "\u0418\u043c\u044f \u0438 \u0444\u0430\u043c\u0438\u043b\u0438\u044f *", birth: "\u0414\u0430\u0442\u0430 \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044f *", day: "\u0414\u0435\u043d\u044c", month: "\u041c\u0435\u0441\u044f\u0446", year: "\u0413\u043e\u0434",
months: ["\u044f\u043d\u0432\u0430\u0440\u044c", "\u0444\u0435\u0432\u0440\u0430\u043b\u044c", "\u043c\u0430\u0440\u0442", "\u0430\u043f\u0440\u0435\u043b\u044c", "\u043c\u0430\u0439", "\u0438\u044e\u043d\u044c", "\u0438\u044e\u043b\u044c", "\u0430\u0432\u0433\u0443\u0441\u0442", "\u0441\u0435\u043d\u0442\u044f\u0431\u0440\u044c", "\u043e\u043a\u0442\u044f\u0431\u0440\u044c", "\u043d\u043e\u044f\u0431\u0440\u044c", "\u0434\u0435\u043a\u0430\u0431\u0440\u044c"],
phone: "\u0422\u0435\u043b\u0435\u0444\u043e\u043d *", email: "E-mail", address: "\u0410\u0434\u0440\u0435\u0441", occupation: "\u041f\u0440\u043e\u0444\u0435\u0441\u0441\u0438\u044f",
guardian: "\u0420\u043e\u0434\u0438\u0442\u0435\u043b\u044c \u0438\u043b\u0438 \u043e\u043f\u0435\u043a\u0443\u043d", guardianHint: "\u041f\u0430\u0446\u0438\u0435\u043d\u0442\u0443 \u043c\u0435\u043d\u044c\u0448\u0435 18 \u043b\u0435\u0442.",
medical: "\u041c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u0438\u0435 \u0434\u0430\u043d\u043d\u044b\u0435",
al: "\u0410\u043b\u043b\u0435\u0440\u0433\u0438\u0438", addAllergy: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0430\u043b\u043b\u0435\u0440\u0433\u0438\u044e", di: "\u0417\u0430\u0431\u043e\u043b\u0435\u0432\u0430\u043d\u0438\u044f", addDisease: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u0437\u0430\u0431\u043e\u043b\u0435\u0432\u0430\u043d\u0438\u0435", rx: "\u041b\u0435\u043a\u0430\u0440\u0441\u0442\u0432\u0430", addMedication: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043b\u0435\u043a\u0430\u0440\u0441\u0442\u0432\u043e",
remove: "\u0423\u0434\u0430\u043b\u0438\u0442\u044c", add: "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c",
underTreatment: "\u0421\u0435\u0439\u0447\u0430\u0441 \u043f\u0440\u043e\u0445\u043e\u0436\u0443 \u043b\u0435\u0447\u0435\u043d\u0438\u0435", treatmentWhich: "\u041a\u0430\u043a\u043e\u0435 \u043b\u0435\u0447\u0435\u043d\u0438\u0435", pregnant: "\u0411\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u043e\u0441\u0442\u044c",
doctor: "\u0412\u0430\u0448 \u0432\u0440\u0430\u0447 *", chooseDoctor: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0440\u0430\u0447\u0430", needDoctor: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0440\u0430\u0447\u0430.",
heard: "\u041a\u0430\u043a \u0432\u044b \u043e \u043d\u0430\u0441 \u0443\u0437\u043d\u0430\u043b\u0438?", choose: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435", heardOther: "\u041d\u0430\u043f\u0438\u0448\u0438\u0442\u0435, \u043a\u0430\u043a",
heardOptions: { friend: "\u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u044f \u0434\u0440\u0443\u0437\u0435\u0439 \u0438\u043b\u0438 \u0440\u043e\u0434\u043d\u044b\u0445", internet: "\u041f\u043e\u0438\u0441\u043a \u0432 \u0438\u043d\u0442\u0435\u0440\u043d\u0435\u0442\u0435 (Google)", social: "\u0421\u043e\u0446\u0438\u0430\u043b\u044c\u043d\u044b\u0435 \u0441\u0435\u0442\u0438", doctor: "\u0414\u0440\u0443\u0433\u043e\u0439 \u0432\u0440\u0430\u0447", nearby: "\u041f\u0440\u043e\u0445\u043e\u0434\u0438\u043b(-\u0430) \u043c\u0438\u043c\u043e \u043a\u043b\u0438\u043d\u0438\u043a\u0438", other: "\u0414\u0440\u0443\u0433\u043e\u0435" },
remind: "\u0425\u043e\u0442\u0438\u0442\u0435, \u0447\u0442\u043e\u0431\u044b \u043c\u044b \u043d\u0430\u043f\u043e\u043c\u0438\u043d\u0430\u043b\u0438 \u0432\u0430\u043c \u043e \u0431\u0443\u0434\u0443\u0449\u0438\u0445 \u043f\u0440\u0438\u0451\u043c\u0430\u0445?", remindVia: "\u041a\u0430\u043a \u0432\u0430\u043c \u043d\u0430\u043f\u043e\u043c\u043d\u0438\u0442\u044c? *", needRemindVia: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435, \u043a\u0430\u043a \u0432\u0430\u043c \u043d\u0430\u043f\u043e\u043c\u043d\u0438\u0442\u044c.",
remindOptions: { Call: "\u0417\u0432\u043e\u043d\u043e\u043a", Sms: "SMS", Email: "E-mail", Viber: "Viber" },
referred: "\u041c\u0435\u043d\u044f \u043d\u0430\u043f\u0440\u0430\u0432\u0438\u043b \u0434\u0440\u0443\u0433\u043e\u0439 \u0432\u0440\u0430\u0447", referredBy: "\u0418\u043c\u044f \u0432\u0440\u0430\u0447\u0430, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0432\u0430\u0441 \u043d\u0430\u043f\u0440\u0430\u0432\u0438\u043b *", needReferrer: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043c\u044f \u0432\u0440\u0430\u0447\u0430, \u043a\u043e\u0442\u043e\u0440\u044b\u0439 \u0432\u0430\u0441 \u043d\u0430\u043f\u0440\u0430\u0432\u0438\u043b.",
pregnancyMonth: "\u041c\u0435\u0441\u044f\u0446 \u0431\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u043e\u0441\u0442\u0438 *", needMonth: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u043c\u0435\u0441\u044f\u0446 \u0431\u0435\u0440\u0435\u043c\u0435\u043d\u043d\u043e\u0441\u0442\u0438.",
consent: "\u042f \u0441\u043e\u0433\u043b\u0430\u0441\u0435\u043d(-\u043d\u0430) \u043d\u0430 \u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435 \u0438 \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0443 \u044d\u0442\u0438\u0445 \u0434\u0430\u043d\u043d\u044b\u0445 \u043a\u043b\u0438\u043d\u0438\u043a\u043e\u0439/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u043e\u043c \u0434\u043b\u044f \u043c\u043e\u0435\u0433\u043e \u043b\u0435\u0447\u0435\u043d\u0438\u044f. *",
prepare: "\u041f\u043e\u0434\u0433\u043e\u0442\u043e\u0432\u0438\u0442\u044c \u043a \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0435",
needName: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043c\u044f \u0438 \u0444\u0430\u043c\u0438\u043b\u0438\u044e.", needBirth: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0430\u0442\u0443 \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044f (\u0434\u0435\u043d\u044c, \u043c\u0435\u0441\u044f\u0446 \u0438 \u0433\u043e\u0434).", needPhone: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043d\u043e\u043c\u0435\u0440 \u0442\u0435\u043b\u0435\u0444\u043e\u043d\u0430.", needEmail: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u044b\u0439 e-mail.", needConsent: "\u041d\u0435\u043e\u0431\u0445\u043e\u0434\u0438\u043c\u043e \u0432\u0430\u0448\u0435 \u0441\u043e\u0433\u043b\u0430\u0441\u0438\u0435.",
noCrypto: "\u042d\u0442\u043e\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442 \u0437\u0430\u0448\u0438\u0444\u0440\u043e\u0432\u0430\u0442\u044c \u0434\u0430\u043d\u043d\u044b\u0435. \u041e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u0432 Chrome \u0438\u043b\u0438 Safari.",
sentTitle: "\u041e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u043e \u2713", sentBody: "\u0412\u0430\u0448\u0430 \u0440\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0430 \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0435/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443. \u042d\u0442\u0443 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044c.", sendAuto: "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0432 \u043a\u043b\u0438\u043d\u0438\u043a\u0443/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443", sending: "\u041e\u0442\u043f\u0440\u0430\u0432\u043a\u0430\u2026",
doneTitle: "\u0413\u043e\u0442\u043e\u0432\u043e \u2713", doneBody: "\u041e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u044d\u0442\u043e\u0442 \u043a\u043e\u0434 \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0435/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443 \u043d\u0430 \u0442\u043e\u0442 \u0436\u0435 \u043d\u043e\u043c\u0435\u0440 \u0438\u043b\u0438 e-mail, \u0441 \u043a\u043e\u0442\u043e\u0440\u043e\u0433\u043e \u043f\u0440\u0438\u0448\u043b\u0430 \u0441\u0441\u044b\u043b\u043a\u0430. \u041d\u0435 \u0438\u0437\u043c\u0435\u043d\u044f\u0439\u0442\u0435 \u0442\u0435\u043a\u0441\u0442 \u0441\u043e\u043e\u0431\u0449\u0435\u043d\u0438\u044f.",
send: "\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0432 \u043a\u043b\u0438\u043d\u0438\u043a\u0443/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443", orCopy: "\u0418\u043b\u0438 \u0441\u043a\u043e\u043f\u0438\u0440\u0443\u0439\u0442\u0435 \u043a\u043e\u0434 \u0438 \u043e\u0442\u043f\u0440\u0430\u0432\u044c\u0442\u0435 \u0435\u0433\u043e \u0441\u0430\u043c\u0438:", copy: "\u041a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u0442\u044c", copied: "\u0421\u043a\u043e\u043f\u0438\u0440\u043e\u0432\u0430\u043d\u043e \u2713",
sms: "SMS", mail: "E-mail", edit: "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u0434\u0430\u043d\u043d\u044b\u0435", message: "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u043f\u0430\u0446\u0438\u0435\u043d\u0442\u0430 (Dental Ghost):",
suggest: {
al: ["\u041f\u0435\u043d\u0438\u0446\u0438\u043b\u043b\u0438\u043d", "\u041c\u0435\u0441\u0442\u043d\u044b\u0435 \u0430\u043d\u0435\u0441\u0442\u0435\u0442\u0438\u043a\u0438", "\u041b\u0430\u0442\u0435\u043a\u0441", "\u0410\u0441\u043f\u0438\u0440\u0438\u043d / \u043e\u0431\u0435\u0437\u0431\u043e\u043b\u0438\u0432\u0430\u044e\u0449\u0438\u0435", "\u0419\u043e\u0434"],
di: ["\u0414\u0438\u0430\u0431\u0435\u0442", "\u041f\u043e\u0432\u044b\u0448\u0435\u043d\u043d\u043e\u0435 \u0434\u0430\u0432\u043b\u0435\u043d\u0438\u0435", "\u0411\u043e\u043b\u0435\u0437\u043d\u0438 \u0441\u0435\u0440\u0434\u0446\u0430", "\u0410\u0441\u0442\u043c\u0430", "\u042d\u043f\u0438\u043b\u0435\u043f\u0441\u0438\u044f", "\u041d\u0430\u0440\u0443\u0448\u0435\u043d\u0438\u0435 \u0441\u0432\u0451\u0440\u0442\u044b\u0432\u0430\u0435\u043c\u043e\u0441\u0442\u0438 \u043a\u0440\u043e\u0432\u0438", "\u0413\u0435\u043f\u0430\u0442\u0438\u0442", "\u0412\u0418\u0427", "\u0417\u0430\u0431\u043e\u043b\u0435\u0432\u0430\u043d\u0438\u044f \u0449\u0438\u0442\u043e\u0432\u0438\u0434\u043d\u043e\u0439 \u0436\u0435\u043b\u0435\u0437\u044b", "\u041e\u0441\u0442\u0435\u043e\u043f\u043e\u0440\u043e\u0437"],
rx: [],
},
},
});
window.DGT=window.DGT||{};Object.assign(window.DGT,{
en: {
title: "New patient registration",
startTitle: "New patient registration", startIntro: "Welcome. Before your first visit, please fill in a short form about yourself and your health. It takes a few minutes.",
begin: "Start new patient registration", privacyLink: "Privacy policy", termsLink: "Terms of use", back: "Back",
again: "New registration", restartSoon: "In a few seconds this page goes back to the start for the next patient.", yourClinic: "your dental clinic/dentist", map: "Show on map", days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], pricesLink: "Prices", from: "from", pricesNote: "Prices are a guide. The exact price is agreed at your visit.",
privacyDoc: ["Privacy policy", [
["Who handles your data", "The data controller is {clinic}. For any question about your data, contact the clinic directly."],
["What data", "Your name, date of birth, contact details, address and occupation, the health details you enter (allergies, illnesses, medications, treatment, pregnancy), the doctor you choose, who referred you, how you heard about us, whether and how you want reminders, and the visit time you pick."],
["Why", "To register you as a patient, arrange the visit you ask for and keep your treatment safe. The legal basis is your consent and the provision of health care (Serbian Personal Data Protection Act, GDPR Art. 6 and 9)."],
["How it is kept", "Your answers are encrypted on your device before they are sent, and only your clinic's app can open them. This page stores nothing. The clinic keeps them in its medical records for as long as the law requires."],
["Your rights", "You have the right to access, correct, delete (where the law allows), restrict and object, and you can withdraw your consent. You can complain to the Serbian Commissioner for Personal Data Protection or to your own data protection authority."]]],
termsDoc: ["Terms of use", [
["Purpose", "This form is for registering as a patient with: {clinic}. A visit time you pick is a request until the clinic confirms it. The form is not medical advice. In an emergency, call your local emergency number (194 in Serbia)."],
["Correct details", "Please enter correct and complete details. For anyone under 18, a parent or guardian fills in the form. The clinic will check the details with you at your first visit."],
["Responsibility", "The clinic you send your details to is responsible for them. This form is part of the Dental Ghost Manager software."]]],
intro: "Please fill in your details before your first visit. At the end you get a code to send to your dental clinic/dentist by message (Viber, SMS or email).",
privacy: "\ud83d\udd12 Your answers are locked on your device so that only your dental clinic/dentist can read them. This page stores nothing and sends nothing.",
introAuto: "Please fill in your details before your first visit. At the end, press \u201cSend to my dental clinic/dentist\u201d and your details go straight to your dental clinic/dentist.",
privacyAuto: "\ud83d\udd12 Your answers are locked on your device so that only your dental clinic/dentist can read them. This page stores nothing.",
to: "Your details go to:",
badLink: "This link is incomplete. Please ask your dental clinic/dentist to send you the registration link again.",
name: "Full name *", birth: "Date of birth *", day: "Day", month: "Month", year: "Year",
months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
phone: "Phone *", email: "Email", address: "Address", occupation: "Occupation",
guardian: "Parent or guardian", guardianHint: "The patient is under 18.",
medical: "Medical",
al: "Allergies", addAllergy: "Add allergy", di: "Illnesses", addDisease: "Add illness", rx: "Medications", addMedication: "Add medication",
remove: "Remove", add: "Add",
underTreatment: "Under medical treatment", treatmentWhich: "Which treatment", pregnant: "Pregnant",
doctor: "Your doctor *", chooseDoctor: "Choose a doctor", needDoctor: "Please choose a doctor.",
heard: "How did you hear about us?", choose: "Choose", heardOther: "Please tell us how",
heardOptions: { friend: "Friend or family", internet: "Internet search (Google)", social: "Social media", doctor: "Another doctor", nearby: "Walked past the office", other: "Other" },
remind: "Would you like reminders about your future appointments?", remindVia: "How should we remind you? *", needRemindVia: "Please choose how we should remind you.",
remindOptions: { Call: "Phone call", Sms: "SMS", Email: "Email", Viber: "Viber" },
referred: "Another doctor referred me", referredBy: "Name of the doctor who referred you *", needReferrer: "Please enter the name of the doctor who referred you.",
pregnancyMonth: "Month of pregnancy *", needMonth: "Please choose the month of pregnancy.",
consent: "I agree that the dental clinic/dentist keeps and processes this data for my treatment. *",
prepare: "Prepare to send",
needName: "Please enter your full name.", needBirth: "Please choose the date of birth (day, month and year).", needPhone: "Please enter a phone number.", needEmail: "Please enter a valid email.", needConsent: "Your consent is needed.",
noCrypto: "This browser cannot lock the data. Please open the link in Chrome or Safari.",
sentTitle: "Sent \u2713", sentBody: "Your registration has reached your dental clinic/dentist. You can close this page.", sendAuto: "Send to my dental clinic/dentist", sending: "Sending\u2026",
doneTitle: "Ready \u2713", doneBody: "Send this code to your dental clinic/dentist, to the same number or email the link came from. Please don't change the message.",
send: "Send to my dental clinic/dentist", orCopy: "Or copy the code and send it yourself:", copy: "Copy", copied: "Copied \u2713",
sms: "SMS", mail: "Email", edit: "Change my answers", message: "Patient registration (Dental Ghost):",
suggest: {
al: ["Penicillin", "Local anesthetic", "Latex", "Aspirin / painkillers", "Iodine"],
di: ["Diabetes", "High blood pressure", "Heart disease", "Asthma", "Epilepsy", "Bleeding disorder", "Hepatitis", "HIV", "Thyroid disease", "Osteoporosis"],
rx: [],
},
},
});
// Online booking (2026-12-16): picking a free time, and the short form for returning patients.
Object.entries({
sr: { pickTitle: "Termin prvog pregleda", pickTitleBk: "Termin pregleda *", pickHint: "Izaberite dan i slobodno vreme. Ordinacija \u0107e potvrditi termin.", pickLater: "Mo\u017eete i bez termina. Ordinacija \u0107e vas kontaktirati.", needTime: "Izaberite dan i vreme.",
bookBegin: "Ve\u0107 ste pacijent? Zaka\u017eite pregled", bookTitle: "Zakazivanje pregleda", bookIntro: "Upi\u0161ite ime, datum ro\u0111enja i telefon kako bi vas ordinacija prona\u0161la, pa izaberite termin.",
bookConsent: "Saglasan/saglasna sam da ordinacija koristi ove podatke za zakazivanje mog pregleda. *", sentBodyBk: "Va\u0161 zahtev je stigao va\u0161oj ordinaciji/stomatologu. Mo\u017eete da zatvorite ovu stranicu.", sentTime: "Ordinacija \u0107e vam potvrditi izabrani termin." },
ru: { pickTitle: "\u0412\u0440\u0435\u043c\u044f \u043f\u0435\u0440\u0432\u043e\u0433\u043e \u043f\u0440\u0438\u0451\u043c\u0430", pickTitleBk: "\u0412\u0440\u0435\u043c\u044f \u043f\u0440\u0438\u0451\u043c\u0430 *", pickHint: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u043d\u044c \u0438 \u0441\u0432\u043e\u0431\u043e\u0434\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f. \u041a\u043b\u0438\u043d\u0438\u043a\u0430 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442 \u0437\u0430\u043f\u0438\u0441\u044c.", pickLater: "\u041c\u043e\u0436\u043d\u043e \u0438 \u0431\u0435\u0437 \u0432\u0440\u0435\u043c\u0435\u043d\u0438. \u041a\u043b\u0438\u043d\u0438\u043a\u0430 \u0441\u0432\u044f\u0436\u0435\u0442\u0441\u044f \u0441 \u0432\u0430\u043c\u0438.", needTime: "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0435\u043d\u044c \u0438 \u0432\u0440\u0435\u043c\u044f.",
bookBegin: "\u0423\u0436\u0435 \u043d\u0430\u0448 \u043f\u0430\u0446\u0438\u0435\u043d\u0442? \u0417\u0430\u043f\u0438\u0448\u0438\u0442\u0435\u0441\u044c \u043d\u0430 \u043f\u0440\u0438\u0451\u043c", bookTitle: "\u0417\u0430\u043f\u0438\u0441\u044c \u043d\u0430 \u043f\u0440\u0438\u0451\u043c", bookIntro: "\u0423\u043a\u0430\u0436\u0438\u0442\u0435 \u0438\u043c\u044f, \u0434\u0430\u0442\u0443 \u0440\u043e\u0436\u0434\u0435\u043d\u0438\u044f \u0438 \u0442\u0435\u043b\u0435\u0444\u043e\u043d, \u0447\u0442\u043e\u0431\u044b \u043a\u043b\u0438\u043d\u0438\u043a\u0430 \u0432\u0430\u0441 \u043d\u0430\u0448\u043b\u0430, \u0438 \u0432\u044b\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0440\u0435\u043c\u044f.",
bookConsent: "\u042f \u0441\u043e\u0433\u043b\u0430\u0441\u0435\u043d(-\u043d\u0430) \u043d\u0430 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u0435 \u044d\u0442\u0438\u0445 \u0434\u0430\u043d\u043d\u044b\u0445 \u043a\u043b\u0438\u043d\u0438\u043a\u043e\u0439 \u0434\u043b\u044f \u0437\u0430\u043f\u0438\u0441\u0438 \u043d\u0430 \u043f\u0440\u0438\u0451\u043c. *", sentBodyBk: "\u0412\u0430\u0448 \u0437\u0430\u043f\u0440\u043e\u0441 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d \u0432\u0430\u0448\u0435\u0439 \u043a\u043b\u0438\u043d\u0438\u043a\u0435/\u0441\u0442\u043e\u043c\u0430\u0442\u043e\u043b\u043e\u0433\u0443. \u042d\u0442\u0443 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0443 \u043c\u043e\u0436\u043d\u043e \u0437\u0430\u043a\u0440\u044b\u0442\u044c.", sentTime: "\u041a\u043b\u0438\u043d\u0438\u043a\u0430 \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442 \u0432\u044b\u0431\u0440\u0430\u043d\u043d\u043e\u0435 \u0432\u0440\u0435\u043c\u044f." },
en: { pickTitle: "Time of your first visit", pickTitleBk: "Visit time *", pickHint: "Choose a day and a free time. The clinic will confirm the time.", pickLater: "You can skip this. The clinic will contact you.", needTime: "Please choose a day and time.",
bookBegin: "Already a patient? Book a visit", bookTitle: "Book a visit", bookIntro: "Enter your name, date of birth and phone so the clinic can find your file, then pick a time.",
bookConsent: "I agree that the clinic may use these details to book my visit. *", sentBodyBk: "Your request has reached your dental clinic/dentist. You can close this page.", sentTime: "The clinic will confirm the time you picked." },
}).forEach(([l, t]) => Object.assign(window.DGT[l], t));
(() => {
"use strict";
function b64urlDecode(s) {
const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
function b64urlEncode(bytes) {
let bin = "";
bytes.forEach((b) => { bin += String.fromCharCode(b); });
return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
window.DGL = async function lock(key, plain) {
const s = crypto.subtle;
const dentist = await s.importKey("raw", b64urlDecode(key), { name: "ECDH", namedCurve: "P-256" }, false, []);
const mine = await s.generateKey({ name: "ECDH", namedCurve: "P-256" }, true, ["deriveBits"]);
const shared = await s.deriveBits({ name: "ECDH", public: dentist }, mine.privateKey, 256);
const myPublic = new Uint8Array(await s.exportKey("raw", mine.publicKey));
const hkdf = await s.importKey("raw", shared, "HKDF", false, ["deriveKey"]);
const aes = await s.deriveKey(
{ name: "HKDF", hash: "SHA-256", salt: myPublic, info: new TextEncoder().encode("dental-ghost-registration-v1") },
hkdf, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const iv = crypto.getRandomValues(new Uint8Array(12));
const sealed = new Uint8Array(await s.encrypt({ name: "AES-GCM", iv }, aes, new TextEncoder().encode(plain)));
const out = new Uint8Array(1 + myPublic.length + iv.length + sealed.length);
out[0] = 1;
out.set(myPublic, 1);
out.set(iv, 1 + myPublic.length);
out.set(sealed, 1 + myPublic.length + iv.length);
return "DG1." + b64urlEncode(out);
}
})();
(async () => {
"use strict";
const T = window.DGT;
// The link's settings. A short link (?i=<inbox> alone) never changes: the settings come from the dentist's inbox,
// where the app keeps them up to date. A long link carries them itself.
async function linkSettings() {
const own = new URLSearchParams(location.search);
const id = own.get("i") || "";
if (own.get("k") || !/^[A-Za-z0-9_-]{30,120}$/.test(id)) return own;
try {
const kept = new URLSearchParams((await (await fetch("https://script.google.com/macros/s/" + id + "/exec?cfg=1")).text()).trim());
kept.set("i", id);
if (own.get("lang")) kept.set("lang", own.get("lang"));
return kept;
} catch (e) {
return own;
}
}
const q = await linkSettings();
const $ = (id) => document.getElementById("dg-" + id);
const root = document.getElementById("dgf");
const key = q.get("k") || new URLSearchParams(location.hash.slice(1)).get("k");
// &i=<id>: the dentist's own Google inbox (composeResources/files/inbox.gs). The form then sends the locked code there by itself.
const inboxId = q.get("i");
const inboxUrl = inboxId && /^[A-Za-z0-9_-]{30,120}$/.test(inboxId) ? "https://script.google.com/macros/s/" + inboxId + "/exec" : null;
// &d=<name>: the clinic or doctor the details go to, shown at the top (as text, never as HTML).
const recipient = (q.get("d") || "").trim().slice(0, 100);
const toLine = document.createElement("p");
toLine.style.cssText = "font-weight:600;margin:0 0 12px";
toLine.hidden = !recipient;
root.querySelector(".dg-body").prepend(toLine);
toLine.hidden = true; // shown once the form opens (the first page shows the clinic itself)
// &lg=<Drive file id>: the clinic logo on the first page (PracticeLogo); hidden if it doesn't load.
const logoId = q.get("lg");
if (logoId && /^[A-Za-z0-9_-]{10,100}$/.test(logoId)) {
$("logo").src = "https://drive.google.com/thumbnail?id=" + encodeURIComponent(logoId) + "&sz=w440";
$("logo").addEventListener("load", () => { $("logo").hidden = false; });
}
// The clinic's contact (&ca address, &cp phone, &ch hours, &cm=1 map link) and prices (&px=name|price, &pf=1 "from").
const contact = { address: (q.get("ca") || "").slice(0, 200), phone: (q.get("cp") || "").slice(0, 50), hours: (q.get("ch") || "").slice(0, 200), map: q.get("cm") === "1" };
const prices = q.getAll("px").slice(0, 30).map((p) => [p.slice(0, p.lastIndexOf("|")), p.slice(p.lastIndexOf("|") + 1)]).filter(([n, v]) => n && v);
const fromPrices = q.get("pf") === "1";
// &fs=<date> <time> <time>...: the free visit times the app keeps in the inbox (only dates and times, never names).
// Offered only with the inbox, which delivers the request; the chosen time travels inside the locked answers.
const slots = inboxUrl ? q.getAll("fs").slice(0, 31).map((d) => d.split(" ")).filter(([d]) => /^\d{4}-\d{2}-\d{2}$/.test(d))
.map(([d, ...t]) => [d, t.filter((x) => /^([01]\d|2[0-3]):[0-5]\d$/.test(x)).slice(0, 96)]).filter(([, t]) => t.length) : [];
let returning = false; // the short form: a returning patient books a visit
let picked = { day: slots.length ? slots[0][0] : "", time: "" };
// &wh=1=780-1200;2=600-1020: the app's working hours (ISO day = minutes from-to); days with the same hours go together.
const week = (q.get("wh") || "").split(";").map((p) => p.match(/^([1-7])=(\d{1,4})-(\d{1,4})$/)).filter(Boolean)
.map((m) => [Number(m[1]), Number(m[2]), Number(m[3])]).filter(([, a, b]) => a < b && b <= 1440);
const hhmm = (m) => Math.floor(m / 60) + (m % 60 ? ":" + String(m % 60).padStart(2, "0") : "");
function hoursText() {
const groups = [];
for (const [d, a, b] of week) {
const g = groups.find((x) => x.a === a && x.b === b);
if (g) g.days.push(d); else groups.push({ a, b, days: [d] });
}
return groups.map((g) => g.days.map((d) => T[lang].days[d - 1]).join(", ") + " " + hhmm(g.a) + "\u2013" + hhmm(g.b)).join(" \u00b7 ");
}
$("pricesLink").hidden = !prices.length;
function fillContact() {
const t = T[lang];
const lines = [];
if (contact.address) lines.push(el("p", {}, "\ud83d\udccd " + contact.address, ...(contact.map ? [" \u00b7 ", el("a", { href: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(contact.address), target: "_blank", rel: "noopener", textContent: t.map })] : [])));
if (contact.phone) lines.push(el("p", {}, "\ud83d\udcde ", el("a", { href: "tel:" + contact.phone.replace(/[^0-9+]/g, ""), textContent: contact.phone })));
if (week.length) lines.push(el("p", { textContent: "\ud83d\udd52 " + hoursText() }));
else if (contact.hours) lines.push(el("p", { textContent: "\ud83d\udd52 " + contact.hours })); // links sent before 2026-12-02
$("contact").replaceChildren(...lines);
$("contact").hidden = !lines.length;
}
let doc = null; // the policy or price list shown, if any
function showDoc(name) {
doc = name;
const [title, parts] = name === "prices" ? [T[lang].pricesLink, []] : T[lang][name];
const clinic = recipient || T[lang].yourClinic;
$("docTitle").textContent = title;
$("docBody").replaceChildren(...(name === "prices"
? [...prices.map(([n, v]) => el("div", { className: "dg-price" }, el("span", { textContent: n }), el("span", { textContent: (fromPrices ? T[lang].from + " " : "") + v }))), el("p", { className: "dg-hint", textContent: T[lang].pricesNote })]
: parts.flatMap(([h, p]) => [el("h3", { textContent: h }), el("p", { textContent: p.replace("{clinic}", clinic) })])));
$("start").hidden = true;
$("doc").hidden = false;
root.scrollIntoView();
}
root.querySelectorAll("[data-doc]").forEach((b) => b.addEventListener("click", () => showDoc(b.dataset.doc)));
$("pricesLink").addEventListener("click", () => showDoc("prices"));
// Kiosk: 1 minute (Sava 2026-12-13) without a touch or key away from the first page, and the page starts over (nothing is kept).
// Only while the page is on screen, and never on the last page, whose code the patient still has to send.
let idle = Date.now();
["pointerdown", "keydown", "input", "scroll", "visibilitychange"].forEach((ev) => document.addEventListener(ev, () => { idle = Date.now(); }, { passive: true }));
setInterval(() => {
  if (document.visibilityState !== "visible") { idle = Date.now(); return; }
  if ($("start").hidden && $("done").hidden && Date.now() - idle > 60000) location.reload();
}, 5000);
$("docBack").addEventListener("click", () => { doc = null; $("doc").hidden = true; $("start").hidden = false; });
function openForm(asReturning) {
returning = asReturning;
root.classList.toggle("dg-bk", returning);
applyLanguage();
$("start").hidden = true; $("form").hidden = false; toLine.hidden = !recipient; root.scrollIntoView();
}
$("begin").addEventListener("click", () => openForm(false));
$("book").hidden = !slots.length;
$("book").addEventListener("click", () => openForm(true));
// A new registration on the same device (e.g. a tablet at reception): the page starts over, with nothing kept.
root.querySelectorAll(".dg-again").forEach((b) => b.addEventListener("click", () => location.reload()));
// &dr=<id> <name (specialty)>, once per doctor: a clinic's link; the patient must pick their doctor (first, above the name).
const doctors = q.getAll("dr")
.map((d) => ({ id: d.split(" ")[0], title: d.slice(d.indexOf(" ") + 1).trim().slice(0, 100) }))
.filter((d) => /^[0-9A-Za-z_-]{8,64}$/.test(d.id) && d.title).slice(0, 50);
if (doctors.length) {
const label = el("label", { className: "dg-label", htmlFor: "dg-dr" });
label.dataset.t = "doctor";
label.style.marginTop = "0";
root.querySelector(".dg-card").prepend(label, el("select", { id: "dg-dr" }));
}
function fillDoctors() {
const pick = $("dr");
if (!pick) return;
const chosen = pick.value;
pick.replaceChildren(el("option", { value: "", textContent: "\u2014 " + T[lang].chooseDoctor + " \u2014" }),
...doctors.map((d) => el("option", { value: d.id, textContent: d.title })));
pick.value = chosen;
}
// "Referred by another doctor" switch under occupation; the name box shows only when it is on.
$("o").after(
Object.assign(document.createElement("label"), { className: "dg-switch", innerHTML: '<span data-t="referred"></span><input id="dg-rf" type="checkbox"><span class="dg-track"></span>' }),
Object.assign(document.createElement("div"), { id: "dg-rbBox", hidden: true, innerHTML: '<label class="dg-label" for="dg-rb" data-t="referredBy"></label><input id="dg-rb" type="text" autocapitalize="words" maxlength="200">' }),
// "How did you hear about us?" (optional); "Other" opens a box for the patient's own words.
Object.assign(document.createElement("div"), { innerHTML: '<label class="dg-label" for="dg-hs" data-t="heard"></label><select id="dg-hs"></select><div id="dg-htBox" hidden><label class="dg-label" for="dg-ht" data-t="heardOther"></label><input id="dg-ht" type="text" maxlength="200"></div>' }),
);
// Reminders (between phone and email): the switch, then how. Email becomes required when chosen.
$("p").after(
Object.assign(document.createElement("label"), { className: "dg-switch", id: "dg-rmRow", innerHTML: '<span data-t="remind"></span><input id="dg-rm" type="checkbox"><span class="dg-track"></span>' }),
Object.assign(document.createElement("div"), { id: "dg-rvBox", hidden: true, innerHTML: '<label class="dg-label" for="dg-rv" data-t="remindVia"></label><select id="dg-rv"></select>' }),
);
const emailNeeded = () => $("rm").checked && $("rv").value === "Email";
function fillRemind() {
const pick = $("rv");
const chosen = pick.value;
const o = T[lang].remindOptions;
pick.replaceChildren(el("option", { value: "", textContent: "\u2014 " + T[lang].choose + " \u2014" }),
...Object.keys(o).map((k) => el("option", { value: k, textContent: o[k] })));
pick.value = chosen;
root.querySelector('[for="dg-e"]').textContent = T[lang].email + (emailNeeded() ? " *" : "");
}
// Month of pregnancy (1-9), under the "Pregnant" switch, shown only when it is on.
$("pr").closest("label").after(Object.assign(document.createElement("div"), { id: "dg-pmBox", hidden: true, innerHTML: '<label class="dg-label" for="dg-pm" data-t="pregnancyMonth"></label><select id="dg-pm"></select>' }));
$("apBox").hidden = !slots.length;
[$("gBox"), $("e"), $("a"), $("o"), $("rmRow"), $("rvBox"), $("rf").closest("label"), $("rbBox"), $("hs").parentNode, $("mt").closest(".dg-card"),
...["e", "a", "o"].map((id) => root.querySelector('[for="dg-' + id + '"]'))].forEach((e) => e.classList.add("dg-new"));
function dayLabel(iso) {
const d = new Date(iso + "T12:00:00Z");
const t = T[lang];
const date = lang === "en" ? d.getUTCDate() + " " + t.months[d.getUTCMonth()].slice(0, 3) : d.getUTCDate() + "." + (d.getUTCMonth() + 1) + ".";
return t.days[(d.getUTCDay() + 6) % 7] + " " + date;
}
function fillSlots() {
if (!slots.length) return;
const t = T[lang];
$("apTitle").textContent = returning ? t.pickTitleBk : t.pickTitle;
$("apLater").hidden = returning;
$("apDay").replaceChildren(...slots.map(([d]) => el("option", { value: d, textContent: dayLabel(d) })));
$("apDay").value = picked.day;
const times = (slots.find(([d]) => d === picked.day) || [, []])[1];
$("apTimes").replaceChildren(...times.map((x) => {
const on = picked.time === x;
return el("button", { type: "button", textContent: x, className: on ? "on" : "", ariaPressed: String(on), onclick: () => { picked.time = on ? "" : x; $("formError").hidden = true; fillSlots(); } });
}));
}
$("apDay").addEventListener("change", () => { picked = { day: $("apDay").value, time: "" }; fillSlots(); });
$("pm").append(el("option", { value: "", textContent: "\u2014" }), ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => el("option", { value: String(m), textContent: String(m) })));
function fillHeard() {
const pick = $("hs");
const chosen = pick.value;
const o = T[lang].heardOptions;
pick.replaceChildren(el("option", { value: "", textContent: "\u2014 " + T[lang].choose + " \u2014" }),
...Object.keys(o).map((k) => el("option", { value: k, textContent: o[k] })));
pick.value = chosen;
}
const phoneLang = (navigator.language || "").toLowerCase().slice(0, 2);
// &lang=: the dentist's app language; otherwise the phone's. The patient can still switch.
const linkLang = q.get("lang");
let lang = ["sr", "ru", "en"].includes(linkLang) ? linkLang : phoneLang === "ru" || phoneLang === "en" ? phoneLang : "sr";
let message = "";
const items = { al: [], di: [], rx: [] };
const drafts = {};
function el(tag, props, ...children) {
const e = Object.assign(document.createElement(tag), props);
e.append(...children);
return e;
}
function renderList(box) {
const t = T[lang];
const name = box.dataset.list;
const draft = drafts[name] || el("input", { type: "text", maxLength: 200 });
drafts[name] = draft;
draft.placeholder = t[box.dataset.ph];
const add = () => {
const v = draft.value.trim();
if (v && !items[name].includes(v) && items[name].length < 30) items[name].push(v);
draft.value = "";
renderList(box);
draft.focus();
};
draft.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } };
const chips = el("div", { className: "dg-chips" }, ...items[name].map((v, i) =>
el("span", { className: "dg-chip" + (name === "al" ? " allergy" : "") }, v,
el("button", { type: "button", title: t.remove, ariaLabel: t.remove, textContent: "\u00d7",
onclick: () => { items[name].splice(i, 1); renderList(box); } }))));
const suggest = el("div", { className: "dg-suggest" }, ...t.suggest[name].filter((v) => !items[name].includes(v)).map((v) =>
el("button", { type: "button", textContent: "+ " + v, onclick: () => { items[name].push(v); renderList(box); } })));
box.replaceChildren(
el("span", { className: "dg-label", textContent: t[name] }),
chips,
el("div", { className: "dg-add" }, draft, el("button", { type: "button", textContent: "+", title: t.add, ariaLabel: t.add, onclick: add })),
suggest,
);
}
function fillDate() {
const t = T[lang];
const keep = (sel) => sel.value;
const [d, m, y] = [keep($("bd")), keep($("bm")), keep($("by"))];
const opts = (sel, list, value) => {
sel.replaceChildren(el("option", { value: "", textContent: "\u2014" }), ...list.map(([v, label]) => el("option", { value: v, textContent: label })));
sel.value = value;
};
const thisYear = new Date().getFullYear();
opts($("bd"), Array.from({ length: 31 }, (_, i) => [String(i + 1), String(i + 1)]), d);
opts($("bm"), t.months.map((label, i) => [String(i + 1), label]), m);
opts($("by"), Array.from({ length: 111 }, (_, i) => [String(thisYear - i), String(thisYear - i)]), y);
}
/** The parent or guardian box shows only for a patient under 18. */
function showGuardian() {
const b = birthDate();
const now = new Date();
let age = b ? now.getFullYear() - +b.slice(0, 4) : 99;
if (b && (now.getMonth() + 1) * 100 + now.getDate() < +b.slice(5, 7) * 100 + +b.slice(8, 10)) age--;
$("gBox").hidden = age >= 18;
}
["bd", "bm", "by"].forEach((id) => $(id).addEventListener("change", showGuardian));
function birthDate() {
const [d, m, y] = [$("bd").value, $("bm").value, $("by").value];
if (!d || !m || !y) return "";
const date = new Date(Date.UTC(+y, +m - 1, +d));
if (date.getUTCDate() !== +d) return ""; // e.g. 31 April
return date.toISOString().slice(0, 10);
}
function applyLanguage() {
const t = T[lang];
root.lang = lang;
root.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t[e.dataset.t]; });
root.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
root.querySelectorAll("[data-list]").forEach(renderList);
fillDate();
fillDoctors();
fillHeard();
fillRemind();
fillSlots();
if (inboxUrl) {
$("prepare").textContent = t.sendAuto;
root.querySelector('[data-t="intro"]').textContent = t.introAuto;
root.querySelector('[data-t="privacy"]').textContent = t.privacyAuto;
}
if (returning) {
root.querySelector('[data-t="title"]').textContent = t.bookTitle;
root.querySelector('[data-t="intro"]').textContent = t.bookIntro;
root.querySelector('[data-t="consent"]').textContent = t.bookConsent;
}
$("sentBody").textContent = returning ? t.sentBodyBk : t.sentBody;
toLine.textContent = t.to + " " + recipient;
$("clinic").textContent = recipient || t.startTitle;
fillContact();
if (doc) showDoc(doc);
}
root.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; applyLanguage(); }));
$("mt").addEventListener("change", () => { $("mdBox").hidden = !$("mt").checked; });
$("rf").addEventListener("change", () => { $("rbBox").hidden = !$("rf").checked; });
$("pr").addEventListener("change", () => { $("pmBox").hidden = !$("pr").checked; });
$("rm").addEventListener("change", () => { $("rvBox").hidden = !$("rm").checked; fillRemind(); });
$("rv").addEventListener("change", fillRemind);
$("hs").addEventListener("change", () => { $("htBox").hidden = $("hs").value !== "other"; });
const lock = (plain) => window.DGL(key, plain);
function list(name) {
const typed = drafts[name] ? drafts[name].value.trim() : "";
return [...items[name], ...(typed ? [typed] : [])].join("\n");
}
$("prepare").addEventListener("click", async () => {
const t = T[lang];
const error = (text) => { $("formError").textContent = text; $("formError").hidden = !text; };
const name = $("n").value.trim();
if ($("dr") && !$("dr").value) { error(t.needDoctor); $("dr").focus(); return; }
if (!name) { error(t.needName); $("n").focus(); return; }
if (!birthDate()) { error(t.needBirth); $("bd").focus(); return; }
if (!$("p").value.trim()) { error(t.needPhone); $("p").focus(); return; }
if ($("rm").checked && !$("rv").value) { error(t.needRemindVia); $("rv").focus(); return; }
if ((emailNeeded() || $("e").value.trim()) && !($("e").value.trim() && $("e").checkValidity())) { error(t.needEmail); $("e").focus(); return; }
if ($("rf").checked && !$("rb").value.trim()) { error(t.needReferrer); $("rb").focus(); return; }
if ($("pr").checked && !$("pm").value) { error(t.needMonth); $("pm").focus(); return; }
if (returning && !picked.time) { error(t.needTime); $("apDay").focus(); return; }
if (!$("c").checked) { error(t.needConsent); return; }
if (!window.crypto || !crypto.subtle) { error(t.noCrypto); return; }
error("");
const ap = picked.time ? picked.day + "T" + picked.time : "";
const answers = returning ? new URLSearchParams({ n: name, b: birthDate(), p: $("p").value.trim(), c: "1", dr: $("dr") ? $("dr").value : "", ap, bk: "1" }) : new URLSearchParams({
n: name, b: birthDate(), ap,
p: $("p").value.trim(), e: $("e").value.trim(), a: $("a").value.trim(), o: $("o").value.trim(), g: $("gBox").hidden ? "" : $("g").value.trim(),
al: list("al"), di: list("di"), rx: list("rx"),
mt: $("mt").checked ? "1" : "0", md: $("mt").checked ? $("md").value.trim() : "",
pr: $("pr").checked ? "1" : "0", pm: $("pr").checked ? $("pm").value : "", c: "1",
dr: $("dr") ? $("dr").value : "",
hs: $("hs").value, ht: $("hs").value === "other" ? $("ht").value.trim() : "",
rm: $("rm").checked ? "1" : "0", rv: $("rm").checked ? $("rv").value : "", rl: $("rm").checked ? lang : "",
rf: $("rf").checked ? "1" : "0", rb: $("rf").checked ? $("rb").value.trim() : "",
});
try {
const code = await lock(answers.toString());
if (inboxUrl) {
$("prepare").disabled = true;
$("prepare").textContent = t.sending;
let sent = false;
try { sent = (await (await fetch(inboxUrl, { method: "POST", body: code })).text()).trim() === "ok"; } catch (e) { /* offline or blocked: send the code by message instead */ }
$("prepare").disabled = false;
$("prepare").textContent = t.sendAuto;
if (sent) { $("sentTime").hidden = !ap; $("form").hidden = true; $("sent").hidden = false; root.scrollIntoView(); setTimeout(() => location.reload(), 15000); return; }
}
message = t.message + "\n" + code;
$("code").textContent = code;
$("sms").href = "sms:?body=" + encodeURIComponent(message);
$("mail").href = "mailto:?subject=" + encodeURIComponent(t.title) + "&body=" + encodeURIComponent(message);
$("share").hidden = !navigator.share;
$("form").hidden = true;
$("done").hidden = false;
root.scrollIntoView();
} catch (e) {
error(t.badLink);
}
});
$("share").addEventListener("click", () => { navigator.share({ text: message }).catch(() => {}); });
$("copy").addEventListener("click", async () => {
try { await navigator.clipboard.writeText(message); $("copy").textContent = T[lang].copied; } catch (e) { /* the code is shown below */ }
});
$("edit").addEventListener("click", () => { $("done").hidden = true; $("form").hidden = false; $("copy").textContent = T[lang].copy; });
applyLanguage();
if (!key || key.length < 80) { $("badlink").hidden = false; $("form").hidden = true; $("start").hidden = true; }
})();
