# Suivi de la mémorisation du Coran (v1.27)

Application web gratuite (PWA) pour suivre la mémorisation et la révision du Coran des enfants, sourate par sourate, en riwaya Warsh ou Hafs. Elle s'installe sur l'écran d'accueil du téléphone. Interface en arabe.

*(النسخة العربية أسفل هذه الصفحة · Arabic version below)*

## Contenu du dépôt
- `www/` : l'application, à publier telle quelle sur Cloudflare Pages (avec `_worker.js` et `_routes.json`, qui font fonctionner le téléchargement audio).
- `firestore.rules` : règles de la base Firebase, à copier dans l'onglet *Rules*. Elles donnent à l'application ses droits habituels et au propriétaire (page `www/admin.html`) la gestion des familles.
- `LICENSE` : licence PolyForm Noncommercial 1.0.0 (usage non commercial : personnel, familial, associatif, caritatif).

## Ce qu'il faut
Un compte Google (pour Firebase et Cloudflare), un ordinateur ou un téléphone, et environ 20 à 30 minutes. **Chaque famille ou hébergeur crée son propre Firebase et son propre Cloudflare** : aucune donnée n'est partagée avec l'auteur.

## Installation en bref
1. Télécharger le dernier zip dans l'onglet **Releases**, puis le décompresser.
2. Créer un projet **Firebase**, activer **Firestore** (mode production), copier le contenu de `firestore.rules` dans l'onglet *Rules*, puis *Publish*.
3. Dans les paramètres du projet, enregistrer une application Web et noter le **Project ID** et la **Web API Key**.
4. Dans Firebase > **Authentication**, activer le fournisseur **Google**.
5. Créer un compte **Cloudflare**, puis *Workers & Pages > Create > Pages > Upload assets*, nommer le projet, glisser le **dossier `www`** lui-même (pas un zip) et cliquer *Deploy*. Ne pas le lier à GitHub.
6. Dans Firebase > Authentication > *Settings* > **Domaines autorisés**, ajouter votre adresse `VOTRE-SITE.pages.dev`.
7. Ouvrir `https://VOTRE-SITE.pages.dev/admin.html#pid=PROJECT_ID&key=API_KEY` et se connecter avec Google.
   **Important : le premier compte Google qui se connecte à `admin.html` devient propriétaire du projet. Faites-le vous-même tout de suite, avant de partager l'adresse du site.**
8. Dans la page admin, **créer une famille** : le code secret est généré automatiquement. Envoyer aux parents le lien ou le QR code affiché ; ils l'ouvrent puis installent l'application sur l'écran d'accueil.

Les identifiants Firebase ne sont jamais dans le code : ils sont dans le lien de la famille et restent dans le navigateur de chaque utilisateur. Le code famille est la clé d'accès : ne le partagez qu'avec la famille concernée.

## Mise à jour
Télécharger la nouvelle version, puis dans Cloudflare : projet > *Deployments > Create deployment*, déposer de nouveau le dossier `www`.

## Écoute et mushaf
- Audio : `cdn.islamic.network` et `everyayah.com` (choix dans les réglages). Les huitièmes viennent toujours de `everyayah.com`.
- Écoute en direct ou depuis l'appareil après téléchargement (hors ligne).
- Bouton 📖 : page du mushaf (Warsh ou Hafs) avec la sourate ou le huitième coloré et suivi du verset pendant l'écoute. Les pages viennent de `cdn.quran.ws` (tracé du Complexe du Roi Fahd, positions des versets de quran.ws sous CC BY 4.0), avec repli sur `raw.githubusercontent.com`. Elles ne passent pas par votre site.

## Rester dans les offres gratuites
- **Firebase** (gratuit : 50 000 lectures, 20 000 écritures, 20 000 suppressions par jour) : synchronisation adaptative de 20 à 300 s, regroupement des modifications, un document par enfant. Un compte Firebase suffit pour plus de 50 familles.
- **Cloudflare Pages** (fichiers illimités, fonctions 100 000 requêtes par jour) : seul le téléchargement complet depuis `cdn.islamic.network` passe par votre site (`_worker.js`). Activez le champ `canDownload` (boolean = true) dans le document d'un nombre limité de familles.

Les quotas et prix peuvent changer : vérifiez les pages officielles.

## Remarques
- Les données de chaque famille sont dans le projet Firebase de son hébergeur, qui peut les consulter dans la console.
- Sécurité : l'accès repose sur le code famille secret ; gardez-le long, aléatoire et privé.
- Les pages du mushaf s'affichent dans l'application (bouton 📖), mais elles ne sont pas stockées dans ce dépôt : elles sont chargées à l'ouverture depuis `cdn.quran.ws` (tracé du Complexe du Roi Fahd, CC BY 4.0), avec repli sur `raw.githubusercontent.com`, puis gardées en cache sur l'appareil (60 dernières pages, ou le mushaf complet si `canDownload`). Les récitations viennent aussi de services externes. Les deux sont soumis aux conditions de leurs fournisseurs.
- Polices Amiri et Cairo : licence SIL OFL (voir `www/fonts/`).

---

# برنامج متابعة حفظ القرآن الكريم (الإصدار 1.27)

برنامج مجاني لمتابعة حفظ الأبناء ومراجعتهم سورةً سورة، برواية ورش أو حفص، يعمل على الهاتف كتطبيق (PWA).

## محتوى الحزمة
- `www/` : ملفات البرنامج، وهو المجلد الذي تنشره على Cloudflare Pages. انشره كاملاً بكل ملفاته (ومنها `_worker.js` و`_routes.json` اللذان يشغّلان تنزيل التلاوات).
- `firestore.rules` : قواعد قاعدة البيانات التي تنسخها إلى Firebase. تعطي البرنامج صلاحياته المعتادة، وتعطي المالك (صفحة `www/admin.html`) إدارة الأسر.
- `LICENSE` : الترخيص.

## ما تحتاجه
حساب Google واحد للدخول إلى Firebase وإلى Cloudflare، وحاسوب أو هاتف، ونحو 20 إلى 30 دقيقة.

## ملخص التثبيت
1. نزّل آخر ملف مضغوط من تبويب **Releases** وفُكّ ضغطه.
2. أنشئ مشروعاً في Firebase وفعّل Firestore (وضع الإنتاج)، وانسخ محتوى `firestore.rules` في تبويب Rules ثم Publish.
3. من إعدادات المشروع سجّل تطبيق ويب وانسخ **Project ID** و**Web API Key**.
4. في Firebase ← **Authentication** فعّل الدخول بحساب **Google**.
5. أنشئ حساباً في Cloudflare، ثم: Workers & Pages ← Create ← Pages ← Upload assets، وسمِّ المشروع، ثم اسحب المجلد `www` نفسه (لا الملف المضغوط) واضغط Deploy. لا تربطه بـ GitHub.
6. في Firebase ← Authentication ← Settings ← **النطاقات المصرّح بها** أضف عنوان موقعك `موقعك.pages.dev`.
7. افتح `https://موقعك.pages.dev/admin.html#pid=PROJECT_ID&key=API_KEY` وادخل بحساب Google.
   **تنبيه: أول حساب Google يدخل إلى `admin.html` يصبح مالك المشروع، فادخل بنفسك فوراً وقبل مشاركة عنوان الموقع.**
8. من صفحة الإدارة **أنشئ أسرة**: يُولَّد رمزها السري تلقائياً. أرسل إلى الوالدين الرابط أو رمز QR المعروض، فيفتحونه ثم يثبّتون البرنامج على الشاشة الرئيسية.

## الاستماع
- الصوت من خادمين تختار بينهما من الإعدادات: `cdn.islamic.network` و`everyayah.com`.
- تختار القارئ لكل رواية ولكل خادم.
- الأثمان تُجلب دائماً من `everyayah.com`.
- طريقتان: استماع مباشر عبر الإنترنت، أو استماع من الجهاز بعد التنزيل (دون اتصال).
- تُعرض التلاوات المحمّلة وتُحذف من الإعدادات.

## المصحف 📖
- زر 📖 في كل سورة وفي كل ثمن يفتح صفحة المصحف برواية الطفل (ورش أو حفص)، مع تلوين السورة أو الثمن، وتتبّع الآية أثناء الاستماع وتقليب الصفحات تلقائياً.
- الصفحات من `cdn.quran.ws` (رسم مجمع الملك فهد لطباعة المصحف الشريف، ومواضع الآيات من quran.ws بترخيص CC BY 4.0)، واحتياطياً من `raw.githubusercontent.com`.
- تُحفظ على الجهاز آخر 60 صفحة مفتوحة. تحميل المصحف كاملاً (نحو 100 ميجابايت) متاح لمن عنده `canDownload`.
- من الإعدادات ⚙ «صفحات المصحف»: عدد الصفحات المحفوظة وحجمها لكل رواية ولكل حزب، وحذفها (حزب أو رواية أو الكل)، وتحميل المصحف كاملاً.
- إذا لم يستجب `cdn.quran.ws` خلال 6 ثوانٍ تُجلب الصفحة من `raw.githubusercontent.com`.
- الصفحات لا تمر عبر موقعك.

## المظهر
- من الإعدادات ⚙ «المظهر»: نهاري أو ليلي أو تلقائي (يتبع إعداد الهاتف). يُحفظ على هذا الجهاز فقط.

## ليبقى ضمن الباقات المجانية

**Firebase** (الباقة المجانية: 50 ألف قراءة و20 ألف كتابة و20 ألف حذف يومياً): صُمّم التطبيق لتقليص العمليات إلى أدنى حد: المزامنة متكيّفة من 20 إلى 300 ثانية، وتبقى كل 300 ثانية والصفحة مخفية، وتجميع التعديلات في كتابة واحدة بعد ثانية واحدة، وقراءة واحدة لكل دورة مزامنة خاملة، ووثيقة واحدة لكل طفل (الأهداف والإعدادات داخلها). وبحسب تقديراتنا للاستعمال المعتاد يتّسع حساب Firebase واحد لأكثر من 50 أسرة.

**Cloudflare Pages** (الباقة المجانية: ملفات الموقع بلا حدّ للنطاق الترددي، والوظائف 100 ألف طلب يومياً):
- تنزيل ملفات السور كاملة من `cdn.islamic.network` يمر عبر موقعك (الملف `_worker.js`) فيحسب طلباً واحداً لكل ملف، ولا يخصم من رصيد بالنقاط.
- الاستماع المباشر، والتنزيل من `everyayah.com`، يأتيان من خادم الصوت دون المرور بموقعك، فلا يستهلكان منه.
- لذلك فعّل الحقل `canDownload` (boolean = true) في وثيقة عدد محدود من الأسر فقط. وتستطيع بقية الأسر الاستماع مباشرة أو التنزيل من `everyayah.com`.

الحصص والأسعار قابلة للتغيير من مزوّديها، فراجع صفحاتهم الرسمية.

## ملاحظات
- بيانات كل أسرة تُحفظ في مشروع Firebase الخاص بصاحب الاستضافة، وهو قادر على الاطلاع عليها من لوحة Firebase.
- المقاطع الصوتية تُجلب من خادمين خارجيين (`cdn.islamic.network` و`everyayah.com`) ولا تخصّنا، وتخضع لشروط مزوّديها.
- صفحات المصحف تُعرض داخل البرنامج (زر 📖)، لكنها غير محفوظة في هذا المستودع: تُجلب عند فتحها من `cdn.quran.ws` (رسم مجمع الملك فهد، CC BY 4.0) واحتياطياً من `raw.githubusercontent.com`، ثم تُحفظ على الجهاز (آخر 60 صفحة، أو المصحف كاملاً لمن عنده `canDownload`). والتلاوات كذلك من خوادم خارجية، وكلاهما يخضع لشروط مزوّديه.
