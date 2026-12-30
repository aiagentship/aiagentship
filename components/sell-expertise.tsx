const DATA_PARTNERSHIP_URL = 'https://company.micro1.ai/register/?referralCode=a856d39e-4349-4502-be9a-5c82c3d755fe&utm_source=referral&utm_medium=share&utm_campaign=job_referral'
const EXPERTS_REFERRAL_URL = 'https://refer.micro1.ai/referral/jobs?referralCode=a856d39e-4349-4502-be9a-5c82c3d755fe&utm_source=referral&utm_medium=share&utm_campaign=job_referral'
const AFFILIATE_URL = 'https://refer.micro1.ai/register/?affiliateCode=a856d39e-4349-4502-be9a-5c82c3d755fe&utm_source=referral&utm_medium=share&utm_campaign=job_referral'

const CARDS = [
  {
    label: 'SECONDARY MONETIZATION · DATA',
    title: 'License your data via micro1',
    body: 'Have large proprietary or historical datasets? Turn them into AI lab data partnerships through micro1’s Company Data Partnership Program. Licensing is separate from your Service App - it monetizes the evidence you already hold.',
    points: ['Proprietary or historical datasets', 'AI lab data partnerships', 'Reviewed and licensed, not scraped'],
    cta: 'Explore micro1 Data Partnerships →',
    href: DATA_PARTNERSHIP_URL,
  },
  {
    label: 'SECONDARY MONETIZATION · TALENT',
    title: 'Refer experts to micro1',
    body: 'Know strong subject-matter experts? Refer them to micro1’s expert network and earn a referral when they are placed. It pairs well with a firm that already knows its specialists.',
    points: ['Refer domain experts', 'Track your referrals', 'No delivery obligation'],
    cta: 'See the micro1 Experts Referral →',
    href: EXPERTS_REFERRAL_URL,
  },
  {
    label: 'SECONDARY MONETIZATION · AFFILIATE',
    title: 'Become a micro1 affiliate',
    body: 'Earn by referring companies and experts into micro1’s network. Register as an affiliate, share your link, and get credited when your referrals join.',
    points: ['Open to anyone', 'Company and expert referrals', 'Register in minutes'],
    cta: 'Register as a micro1 affiliate →',
    href: AFFILIATE_URL,
  },
]

export function SellExpertise() {
  return (
    <section id="data-partnerships" className="py-20 px-6 scroll-mt-24" aria-labelledby="sell-expertise-h">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <span className="section-eyebrow font-tech">[ SELL YOUR EXPERTISE // MORE THAN SERVICE APPS ]</span>
          <h2 id="sell-expertise-h" className="mt-3">Three ways expertise becomes revenue.</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
            Service Apps are the core. The same proprietary knowledge can also power a Whop storefront and AI lab data partnerships. We mention them because firms often hold more monetizable assets than they bill for.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {CARDS.map((card) => (
            <article key={card.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <p className="font-tech text-[10px] uppercase tracking-wide text-[#0D4A36]">{card.label}</p>
              <h3 className="mt-2 text-xl font-semibold">{card.title}</h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-muted-foreground">{card.body}</p>
              <ul className="mt-4 space-y-1.5">
                {card.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-[13px] text-slate-600">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#0D4A36]" />
                    {point}
                  </li>
                ))}
              </ul>
              <a href={card.href} target="_blank" rel="noopener noreferrer" className="glass-button mt-5 w-full text-center">
                {card.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-slate-500">Referral links: we may earn a referral fee from micro1. Data partnerships and expert referrals are separate from your Service App engagement.</p>
      </div>
    </section>
  )
}