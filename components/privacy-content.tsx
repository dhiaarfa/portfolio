"use client"

import { useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site-config"

/**
 * Legal notice + privacy policy (Oct 2026). Describes what the code actually
 * does -- keep it in sync when that changes:
 * - /api/contact (contact form, newsletter, freebie requests) emails the
 *   submission to Dhia's inbox through Resend and sends the visitor a
 *   confirmation; nothing is written to a database.
 * - /api/chat sends chat messages to Anthropic's Claude API to generate a reply.
 * - Vercel hosts the site; Vercel Web Analytics / Speed Insights are
 *   cookie-free and aggregate.
 * - localStorage only holds language, theme and unlocked freebies.
 */

type Lang = "en" | "fr" | "ar"
type Section = { h: string; p: string[] }

const UPDATED = { en: "Last updated: 17 December 2026", fr: "Dernière mise à jour : 17 décembre 2026", ar: "آخر تحديث: 17 ديسمبر 2026" }

const TITLE = { en: "Legal notice & privacy", fr: "Mentions légales & confidentialité", ar: "الإشعار القانوني والخصوصية" }

const INTRO = {
  en: "This site is a personal portfolio. It collects as little as possible: only what you choose to send, and anonymous visit statistics.",
  fr: "Ce site est un portfolio personnel. Il collecte le moins possible : uniquement ce que vous choisissez d'envoyer, et des statistiques de visite anonymes.",
  ar: "هذا الموقع ملف أعمال شخصي. يجمع أقل قدر ممكن من البيانات: فقط ما تختار إرساله، وإحصائيات زيارة مجهولة الهوية.",
}

const SECTIONS = (email: string): Record<Lang, Section[]> => ({
  en: [
    { h: "Who runs this site", p: [`Mohamed Dhia Arfa, independent designer, trainer and web developer based in Tunisia. Publication director and data controller: Mohamed Dhia Arfa. Contact: ${email}.`] },
    { h: "Hosting", p: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States (vercel.com)."] },
    { h: "What is collected, and why", p: [
      "Contact form: your name, email, the service you pick and your message, used only to answer you.",
      "Free resources: your email (and name if given), used to send you the file. A download does not sign you up for anything.",
      "Newsletter: your email, only if you subscribe or tick the box, used to send about one email a month. You can stop it at any time by replying to any email or writing to me.",
      "Chat assistant: the messages you type are sent to Anthropic's Claude to write a reply. The site does not save them: the conversation disappears when you close the page. Anthropic may keep them for a limited time under its own policy. Do not share sensitive personal information in the chat.",
      "Visit statistics: anonymous, aggregate page views and performance measures (Vercel Web Analytics and Speed Insights). No advertising or tracking cookies are used.",
    ] },
    { h: "Legal basis", p: [
      "Contact form and calls: steps taken at your request before a possible contract, and my legitimate interest in answering you.",
      "Free resources: carrying out your request. Newsletter: your consent, which you can withdraw at any time.",
      "Chat assistant: carrying out your request. Anonymous statistics and protection against abuse (your IP address is held in memory for a short time to limit repeated requests): my legitimate interest in keeping the site working and safe.",
    ] },
    { h: "Who processes the data", p: [
      "Resend (email delivery) sends form submissions to my inbox and confirmations to you. Anthropic (Claude) receives chat messages to generate the reply. Vercel hosts the site and produces the anonymous statistics. Booking a call happens on Cal.com, under Cal.com's own privacy policy.",
      "Nothing is sold or shared for advertising.",
    ] },
    { h: "Transfers outside your country", p: ["Vercel, Resend and Anthropic are companies in the United States, so what you send is processed there. They rely on the safeguards described in their own data processing terms, such as the European Commission's standard contractual clauses."] },
    { h: "Videos and embedded content", p: ["On the free templates page, YouTube videos load only after you click play, from YouTube's privacy-enhanced address (youtube-nocookie.com). From then on Google's privacy policy applies. Before that, your browser only fetches a preview image from Google's servers. The film list page shows a Google Sheet, loaded from Google when you open it."] },
    { h: "How long it is kept", p: ["Messages stay in my email inbox for as long as needed to follow up with you, and are deleted on request. Newsletter addresses are kept until you unsubscribe. The site itself keeps no database of submissions."] },
    { h: "Stored on your device", p: ["Your browser's local storage remembers your language, light or dark theme, and which free resources you unlocked. You can clear it at any time in your browser settings."] },
    { h: "Your rights", p: [`You can ask to access, correct or delete your data, or object to its use, by writing to ${email}. These rights apply under Tunisian Organic Law No. 2004-63 on personal data protection and, for visitors in the European Union, under the GDPR. You can also complain to your data protection authority (INPDP in Tunisia, CNIL in France).`] },
    { h: "Content", p: ["Texts, designs and photos on this site belong to Mohamed Dhia Arfa or to the clients credited with them, and may not be reused without permission. Client names and logos are shown as references for work carried out."] },
  ],
  fr: [
    { h: "Éditeur du site", p: [`Mohamed Dhia Arfa, designer, formateur et développeur web indépendant basé en Tunisie. Directeur de la publication et responsable du traitement : Mohamed Dhia Arfa. Contact : ${email}.`] },
    { h: "Hébergement", p: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (vercel.com)."] },
    { h: "Données collectées et finalités", p: [
      "Formulaire de contact : votre nom, votre email, le service choisi et votre message, utilisés uniquement pour vous répondre.",
      "Ressources gratuites : votre email (et votre nom s'il est indiqué), pour vous envoyer le fichier. Un téléchargement ne vous inscrit à rien.",
      "Newsletter : votre email, uniquement si vous vous abonnez ou cochez la case, pour environ un email par mois. Vous pouvez l'arrêter à tout moment en répondant à un email ou en m'écrivant.",
      "Assistant de discussion : les messages que vous écrivez sont envoyés à Claude, d'Anthropic, pour rédiger une réponse. Le site ne les enregistre pas : la conversation disparaît quand vous fermez la page. Anthropic peut les conserver pour une durée limitée selon sa propre politique. N'y partagez pas d'informations personnelles sensibles.",
      "Statistiques de visite : pages vues et mesures de performance anonymes et agrégées (Vercel Web Analytics et Speed Insights). Aucun cookie publicitaire ou de suivi n'est utilisé.",
    ] },
    { h: "Bases légales", p: [
      "Formulaire de contact et appels : mesures prises à votre demande avant un éventuel contrat, et mon intérêt légitime à vous répondre.",
      "Ressources gratuites : exécution de votre demande. Newsletter : votre consentement, que vous pouvez retirer à tout moment.",
      "Assistant de discussion : exécution de votre demande. Statistiques anonymes et protection contre les abus (votre adresse IP est gardée en mémoire peu de temps pour limiter les requêtes répétées) : mon intérêt légitime à garder un site fonctionnel et sûr.",
    ] },
    { h: "Sous-traitants", p: [
      "Resend (envoi d'emails) transmet les formulaires à ma boîte mail et vous envoie les confirmations. Anthropic (Claude) reçoit les messages du chat pour générer la réponse. Vercel héberge le site et produit les statistiques anonymes. La prise de rendez-vous se fait sur Cal.com, selon sa propre politique de confidentialité.",
      "Aucune donnée n'est vendue ni partagée à des fins publicitaires.",
    ] },
    { h: "Transferts hors de votre pays", p: ["Vercel, Resend et Anthropic sont des entreprises américaines : ce que vous envoyez est donc traité aux États-Unis. Elles s'appuient sur les garanties décrites dans leurs propres conditions de traitement des données, comme les clauses contractuelles types de la Commission européenne."] },
    { h: "Vidéos et contenus intégrés", p: ["Sur la page des modèles gratuits, les vidéos YouTube ne se chargent qu'après un clic, depuis l'adresse à confidentialité renforcée de YouTube (youtube-nocookie.com). La politique de confidentialité de Google s'applique alors. Avant cela, votre navigateur récupère seulement une image d'aperçu sur les serveurs de Google. La page de ma liste de films affiche un tableau Google Sheets, chargé depuis Google à l'ouverture."] },
    { h: "Durée de conservation", p: ["Les messages restent dans ma boîte mail le temps nécessaire au suivi de votre demande et sont supprimés sur simple demande. Les adresses de la newsletter sont conservées jusqu'au désabonnement. Le site ne conserve aucune base de données des envois."] },
    { h: "Stockage sur votre appareil", p: ["Le stockage local de votre navigateur mémorise votre langue, le thème clair ou sombre et les ressources gratuites débloquées. Vous pouvez l'effacer à tout moment dans les réglages du navigateur."] },
    { h: "Vos droits", p: [`Vous pouvez demander l'accès, la rectification ou la suppression de vos données, ou vous opposer à leur utilisation, en écrivant à ${email}. Ces droits s'appliquent au titre de la loi organique tunisienne n° 2004-63 sur la protection des données personnelles et, pour les visiteurs de l'Union européenne, du RGPD. Vous pouvez aussi saisir votre autorité de protection des données (INPDP en Tunisie, CNIL en France).`] },
    { h: "Propriété du contenu", p: ["Les textes, créations et photos de ce site appartiennent à Mohamed Dhia Arfa ou aux clients crédités, et ne peuvent être réutilisés sans autorisation. Les noms et logos de clients figurent à titre de références de travaux réalisés."] },
  ],
  ar: [
    { h: "ناشر الموقع", p: [`محمد ضياء عرفة، مصمم ومدرّب ومطوّر ويب مستقل مقيم في تونس. مدير النشر والمسؤول عن معالجة البيانات: محمد ضياء عرفة. للتواصل: ${email}.`] },
    { h: "الاستضافة", p: ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723، الولايات المتحدة (vercel.com)."] },
    { h: "البيانات التي تُجمع ولماذا", p: [
      "نموذج التواصل: اسمك وبريدك الإلكتروني والخدمة التي تختارها ورسالتك، وتُستعمل فقط للرد عليك.",
      "الموارد المجانية: بريدك الإلكتروني (واسمك إن أدخلته) لإرسال الملف إليك. التحميل لا يسجّلك في أي شيء.",
      "النشرة البريدية: بريدك الإلكتروني، فقط إذا اشتركت أو وضعت علامة في المربع، لإرسال رسالة واحدة تقريباً في الشهر. يمكنك إيقافها في أي وقت بالرد على أي رسالة أو بمراسلتي.",
      "مساعد المحادثة: تُرسل الرسائل التي تكتبها إلى Claude من Anthropic لكتابة الرد. لا يحفظها الموقع: تختفي المحادثة عند إغلاق الصفحة. قد تحتفظ بها Anthropic لمدة محدودة وفق سياستها الخاصة. لا تشارك فيه معلومات شخصية حساسة.",
      "إحصائيات الزيارة: عدد مشاهدات الصفحات وقياسات الأداء بشكل مجهول ومجمّع (Vercel Web Analytics وSpeed Insights). لا تُستعمل أي ملفات تعريف ارتباط إعلانية أو للتتبّع.",
    ] },
    { h: "الأساس القانوني", p: [
      "نموذج التواصل والمكالمات: إجراءات تتم بطلب منك قبل عقد محتمل، ومصلحتي المشروعة في الرد عليك.",
      "الموارد المجانية: تنفيذ طلبك. النشرة البريدية: موافقتك، ويمكنك سحبها في أي وقت.",
      "مساعد المحادثة: تنفيذ طلبك. الإحصائيات المجهولة والحماية من الإساءة (يُحفظ عنوان IP في الذاكرة لفترة قصيرة للحد من الطلبات المتكررة): مصلحتي المشروعة في موقع يعمل بأمان.",
    ] },
    { h: "من يعالج البيانات", p: [
      "Resend (إرسال البريد) ينقل النماذج إلى بريدي ويرسل لك التأكيدات. Anthropic (Claude) تستقبل رسائل المحادثة لتوليد الرد. Vercel يستضيف الموقع وينتج الإحصائيات المجهولة. حجز المكالمات يتم على Cal.com وفق سياسة الخصوصية الخاصة به.",
      "لا تُباع أي بيانات ولا تُشارك لأغراض إعلانية.",
    ] },
    { h: "النقل خارج بلدك", p: ["شركات Vercel وResend وAnthropic أمريكية، لذلك تُعالَج البيانات التي ترسلها في الولايات المتحدة. وهي تعتمد على الضمانات المذكورة في شروط معالجة البيانات الخاصة بها، مثل البنود التعاقدية النموذجية للمفوضية الأوروبية."] },
    { h: "الفيديوهات والمحتوى المضمّن", p: ["في صفحة القوالب المجانية لا تُحمَّل فيديوهات YouTube إلا بعد النقر، ومن عنوان YouTube ذي الخصوصية المعززة (youtube-nocookie.com)، وعندها تنطبق سياسة خصوصية Google. قبل ذلك يجلب متصفحك صورة معاينة فقط من خوادم Google. وتعرض صفحة قائمة الأفلام جدول Google Sheets يُحمَّل من Google عند فتحها."] },
    { h: "مدة الاحتفاظ", p: ["تبقى الرسائل في بريدي الإلكتروني للمدة اللازمة لمتابعة طلبك، وتُحذف عند الطلب. تُحفظ عناوين النشرة البريدية حتى إلغاء الاشتراك. الموقع نفسه لا يحتفظ بأي قاعدة بيانات للإرسالات."] },
    { h: "ما يُخزَّن على جهازك", p: ["يحفظ التخزين المحلي في متصفحك اللغة، والمظهر الفاتح أو الداكن، والموارد المجانية التي فتحتها. يمكنك مسحه في أي وقت من إعدادات المتصفح."] },
    { h: "حقوقك", p: [`يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها، أو الاعتراض على استعمالها، بالكتابة إلى ${email}. تُطبَّق هذه الحقوق بموجب القانون الأساسي التونسي عدد 63 لسنة 2004 المتعلق بحماية المعطيات الشخصية، وبالنسبة لزوار الاتحاد الأوروبي بموجب اللائحة العامة لحماية البيانات (GDPR). يمكنك أيضاً تقديم شكوى إلى هيئة حماية البيانات (الهيئة الوطنية لحماية المعطيات الشخصية في تونس، أو CNIL في فرنسا).`] },
    { h: "ملكية المحتوى", p: ["النصوص والتصاميم والصور في هذا الموقع ملك لمحمد ضياء عرفة أو للعملاء المذكورين معها، ولا يجوز إعادة استعمالها دون إذن. تُعرض أسماء العملاء وشعاراتهم كمراجع لأعمال منجزة."] },
  ],
})

export default function PrivacyContent() {
  const { language } = useLanguage()
  const lang: Lang = language === "fr" ? "fr" : language === "ar" ? "ar" : "en"
  const sections = SECTIONS(siteConfig.email)[lang]

  return (
    <article className="wrap page-top pb-[clamp(72px,9.5vw,144px)]">
      <h1 className="max-w-[16em]">{TITLE[lang]}</h1>
      <p className="lead mt-5 max-w-[36em] text-muted-foreground">{INTRO[lang]}</p>
      <p className="meta mb-12 mt-3">{UPDATED[lang]}</p>
      <div className="rows">
        {sections.map((s) => (
          <section key={s.h} className="grid12 !gap-y-2 py-7">
            <h2 className="!text-[1.1875rem] !leading-[1.4] !tracking-normal lg:col-span-4">{s.h}</h2>
            <div className="max-w-[66ch] space-y-3 lg:col-span-8">
              {s.p.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  )
}
