"use client";

import {
  ArrowRight,
  Bot,
  Building2,
  CalendarCheck,
  Gauge,
  Languages,
  LayoutDashboard,
  MapPin,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type { ComponentType } from "react";
import Link from "next/link";
import { useI18n } from "@/i18n/client";
import { Badge, Card, Eyebrow, H2, L, PageHero, Section, btn } from "@/components/ui";

type T = { en: string; ar: string };
type Icon = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

const steps: { href: string; Icon: Icon; title: T; look: T }[] = [
  {
    href: "/",
    Icon: Sparkles,
    title: { en: "Homepage and search", ar: "الصفحة الرئيسية والبحث" },
    look: {
      en: "A cinematic first impression, with the booking search above the fold: city, branch, dates and driver age in one bar.",
      ar: "انطباع أول سينمائي، مع شريط بحث الحجز في أعلى الصفحة: المدينة والفرع والتواريخ وعمر السائق في مكان واحد.",
    },
  },
  {
    href: "/find-a-car",
    Icon: SearchCheck,
    title: { en: "Find a car", ar: "ابحث عن سيارة" },
    look: {
      en: "Filters by category, seats, bags, fuel and price. Trip totals update instantly and the filters live in the URL, so results can be shared.",
      ar: "تصفية حسب الفئة والمقاعد والحقائب والوقود والسعر. يتحدّث إجمالي الرحلة فورًا، والفلاتر محفوظة في الرابط لمشاركة النتائج.",
    },
  },
  {
    href: "/vehicles/toyota-rav4",
    Icon: CalendarCheck,
    title: { en: "Vehicle details and booking", ar: "تفاصيل السيارة والحجز" },
    look: {
      en: "Extras, cover and child seats with a live price summary including 15% VAT, ending in a confirmation reference. No real payment is taken.",
      ar: "الإضافات والتغطية ومقاعد الأطفال مع ملخص سعر مباشر يشمل ضريبة القيمة المضافة ١٥٪، وينتهي برقم تأكيد. لا يتم أي دفع حقيقي.",
    },
  },
  {
    href: "/my-bookings",
    Icon: CalendarCheck,
    title: { en: "My bookings (self-service)", ar: "حجوزاتي (خدمة ذاتية)" },
    look: {
      en: "Modify, cancel, download an invoice and save favourite cars without calling the contact centre.",
      ar: "تعديل الحجز أو إلغاؤه وتنزيل الفاتورة وحفظ السيارات المفضلة دون الاتصال بمركز الاتصال.",
    },
  },
  {
    href: "/corporate",
    Icon: Building2,
    title: { en: "Corporate leasing and fleet dashboard", ar: "التأجير للشركات ولوحة الأسطول" },
    look: {
      en: "A lease estimator, an enquiry form that produces a proposal, and a dashboard a fleet manager could log in to.",
      ar: "حاسبة تقديرية للتأجير، ونموذج استفسار يُنتج عرضًا، ولوحة يمكن لمدير الأسطول الدخول إليها.",
    },
  },
  {
    href: "/locations",
    Icon: MapPin,
    title: { en: "Branch locator", ar: "دليل الفروع" },
    look: {
      en: "A map of Saudi Arabia with city filters and search, switchable between map and list.",
      ar: "خريطة المملكة مع تصفية المدن والبحث، والتبديل بين عرض الخريطة والقائمة.",
    },
  },
  {
    href: "/concierge",
    Icon: Bot,
    title: { en: "Concierge assistant", ar: "المساعد الذكي" },
    look: {
      en: "Ask in English or Arabic, such as “a 7-seater for Jeddah this weekend”, and get matching cars.",
      ar: "اسأل بالعربية أو الإنجليزية، مثل «سيارة ٧ مقاعد لجدة نهاية الأسبوع»، واحصل على سيارات مطابقة.",
    },
  },
];

const benefits: { Icon: Icon; title: T; body: T }[] = [
  {
    Icon: TrendingUp,
    title: { en: "More bookings from the same traffic", ar: "حجوزات أكثر من نفس الزيارات" },
    body: {
      en: "Fewer steps from search to confirmation, prices shown up front and a clear summary at checkout are the changes that most reduce booking abandonment.",
      ar: "خطوات أقل من البحث إلى التأكيد، وأسعار واضحة من البداية، وملخص واضح عند الدفع، هي أكثر ما يقلّل التخلي عن الحجز.",
    },
  },
  {
    Icon: Smartphone,
    title: { en: "Built for the phone first", ar: "مصمَّم للجوال أولًا" },
    body: {
      en: "Every page is designed for a phone screen, where most travel and rental searches now begin.",
      ar: "كل صفحة مصممة لشاشة الجوال، حيث تبدأ اليوم معظم عمليات البحث عن السفر والتأجير.",
    },
  },
  {
    Icon: Languages,
    title: { en: "Truly bilingual", ar: "ثنائي اللغة فعلًا" },
    body: {
      en: "Arabic is a first-class, right-to-left experience with its own typography, not a translated copy of the English site.",
      ar: "العربية تجربة أصيلة من اليمين إلى اليسار بخطوطها الخاصة، وليست نسخة مترجمة من الموقع الإنجليزي.",
    },
  },
  {
    Icon: Gauge,
    title: { en: "Fast pages, better search ranking", ar: "صفحات سريعة وظهور أفضل في البحث" },
    body: {
      en: "Pages are pre-built and served as static files, which keeps load times low. Speed and clean page structure both help ranking on Google.",
      ar: "الصفحات مبنية مسبقًا وتُقدَّم كملفات ثابتة، مما يقلّل زمن التحميل. السرعة وبنية الصفحة الواضحة تساعدان على الظهور في Google.",
    },
  },
  {
    Icon: LayoutDashboard,
    title: { en: "Self-service and B2B in one place", ar: "الخدمة الذاتية والشركات في مكان واحد" },
    body: {
      en: "Customers manage their own bookings and corporate clients get a fleet dashboard, which can take routine requests off the contact centre.",
      ar: "يدير العملاء حجوزاتهم بأنفسهم، وتحصل الشركات على لوحة لأسطولها، مما يخفّف الطلبات الروتينية عن مركز الاتصال.",
    },
  },
  {
    Icon: ShieldCheck,
    title: { en: "Modern, secure foundation", ar: "أساس حديث وآمن" },
    body: {
      en: "Next.js and TypeScript with automated tests, plus a written security and privacy plan aligned with Saudi data-protection requirements.",
      ar: "مبني بـ Next.js وTypeScript مع اختبارات آلية، وخطة مكتوبة للأمن والخصوصية متوافقة مع متطلبات حماية البيانات في المملكة.",
    },
  },
];

const phases: { title: T; body: T }[] = [
  {
    title: { en: "1 · Validate", ar: "١ · التحقق" },
    body: {
      en: "Review the concept with marketing, digital and operations. Agree on priorities, brand guidelines and the success measures.",
      ar: "مراجعة التصوّر مع فرق التسويق والرقمنة والعمليات، والاتفاق على الأولويات وهوية العلامة ومؤشرات النجاح.",
    },
  },
  {
    title: { en: "2 · Connect", ar: "٢ · الربط" },
    body: {
      en: "Connect search and booking to the live reservation system, payments and customer accounts. Replace illustrations with official photography.",
      ar: "ربط البحث والحجز بنظام الحجوزات الفعلي والدفع وحسابات العملاء، واستبدال الرسومات بالصور الرسمية.",
    },
  },
  {
    title: { en: "3 · Pilot and launch", ar: "٣ · التجربة والإطلاق" },
    body: {
      en: "Release to a share of visitors, compare bookings against the current site, then roll out fully.",
      ar: "إطلاق تجريبي لنسبة من الزوار، ومقارنة الحجوزات بالموقع الحالي، ثم الإطلاق الكامل.",
    },
  },
];

export function TourView() {
  const { tx, locale } = useI18n();
  const other = locale === "ar" ? "en" : "ar";

  return (
    <>
      <PageHero
        eyebrow={tx({ en: "For reviewers", ar: "للمراجعين" })}
        title={tx({ en: "See the concept in five minutes.", ar: "شاهد التصوّر في خمس دقائق." })}
        lead={tx({
          en: "A guided path through the prototype, the business case behind it, and what it would take to go live.",
          ar: "مسار موجّه عبر النموذج، والمبررات التجارية وراءه، وما يلزم لإطلاقه.",
        })}
      >
        <L href="/" className={btn.primary} data-testid="tour-start">
          {tx({ en: "Start the tour", ar: "ابدأ الجولة" })} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
        </L>
        <Link href={`/${other}/tour`} className={btn.glass} lang={other}>
          {locale === "ar" ? "View in English" : "اعرض بالعربية"}
        </Link>
      </PageHero>

      <Section tone="white">
        <Eyebrow>{tx({ en: "The demo path", ar: "مسار العرض" })}</Eyebrow>
        <H2>{tx({ en: "Seven stops, in order", ar: "سبع محطات بالترتيب" })}</H2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.href}>
              <L href={s.href} className="group flex h-full gap-4 rounded-3xl border border-ink/8 bg-white p-6 shadow-soft transition hover:border-ember/50">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-white">{(i + 1).toLocaleString(locale === "ar" ? "ar-SA" : "en")}</span>
                <span>
                  <span className="flex items-center gap-2 text-lg font-semibold">
                    <s.Icon className="size-5 text-ember" aria-hidden /> {tx(s.title)}
                  </span>
                  <span className="mt-1 block text-sm text-slate">{tx(s.look)}</span>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-ember-ink group-hover:underline">
                    {tx({ en: "Open", ar: "افتح" })} <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
                  </span>
                </span>
              </L>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <Eyebrow light>{tx({ en: "Why it matters", ar: "لماذا يهم" })}</Eyebrow>
        <H2>{tx({ en: "What a new site would do for the business", ar: "ما الذي سيقدمه الموقع الجديد للأعمال" })}</H2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title.en} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <b.Icon className="size-7 text-ember-2" aria-hidden />
              <h3 className="mt-4 text-lg font-semibold">{tx(b.title)}</h3>
              <p className="mt-2 text-sm text-white/70">{tx(b.body)}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="light">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <Card>
            <Eyebrow>{tx({ en: "Honest status", ar: "الحالة بوضوح" })}</Eyebrow>
            <h2 className="text-2xl font-semibold">{tx({ en: "What is real, and what is simulated", ar: "ما هو حقيقي وما هو محاكاة" })}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex flex-wrap items-center gap-2">
                <Badge kind="verified" />
                {tx({ en: "Company facts, history and branches, each linked to its public source.", ar: "معلومات الشركة وتاريخها وفروعها، مع رابط مصدرها العام." })}
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <Badge kind="simulated" />
                {tx({ en: "Prices, availability, bookings, accounts and dashboards.", ar: "الأسعار والتوفر والحجوزات والحسابات ولوحات التحكم." })}
              </li>
              <li className="flex flex-wrap items-center gap-2">
                <Badge kind="proposed" />
                {tx({ en: "Slogans, page structure and new services, offered as suggestions.", ar: "الشعارات وبنية الصفحات والخدمات الجديدة، كمقترحات." })}
              </li>
            </ul>
            <L href="/platform" className={`${btn.link} mt-5`}>
              {tx({ en: "Architecture and security plan", ar: "البنية وخطة الأمان" })} <ArrowRight className="size-3.5 rtl:rotate-180" aria-hidden />
            </L>
          </Card>
          <Card className="!bg-ink text-white">
            <Rocket className="size-7 text-ember-2" aria-hidden />
            <h2 className="mt-4 text-2xl font-semibold">{tx({ en: "From concept to launch", ar: "من التصوّر إلى الإطلاق" })}</h2>
            <p className="mt-1 text-sm text-white/60">{tx({ en: "A proposed approach, to be agreed with the company.", ar: "منهج مقترح يُتفق عليه مع الشركة." })}</p>
            <ol className="mt-6 space-y-5">
              {phases.map((p) => (
                <li key={p.title.en}>
                  <h3 className="font-semibold text-ember-2">{tx(p.title)}</h3>
                  <p className="mt-1 text-sm text-white/75">{tx(p.body)}</p>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </Section>
    </>
  );
}
