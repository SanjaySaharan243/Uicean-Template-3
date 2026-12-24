import { PARTNER_COMPANIES } from '../data/content';

export function CompaniesBar() {
  return (
    <section
      id="companies"
      aria-label="Companies we have helped"
      className="bg-white border-y border-[#eaf1fa] py-8 sm:py-10"
    >
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <p className="text-center text-[12.5px] font-medium text-[#64748b] mb-6">
          Trusted by founding teams preparing for Pre-Seed through Series B rounds
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-y-5 gap-x-8">
          {PARTNER_COMPANIES.map((company) => {
            const styleClass =
              company.style === 'serif'
                ? 'font-serif italic text-[19px] tracking-normal font-semibold'
                : company.style === 'mono'
                  ? 'font-mono text-[13px] tracking-[0.08em] font-semibold'
                  : company.style === 'bold'
                    ? 'font-display font-extrabold text-[17px] tracking-[0.06em]'
                    : company.style === 'tight'
                      ? 'font-display font-bold text-[18px] tracking-[-0.04em]'
                      : 'font-display font-bold text-[14.5px] tracking-[0.09em]';

            return (
              <div
                key={company.name}
                className="flex items-center justify-center text-[#526580]/80 hover:text-[#0f1d33] transition-colors select-none whitespace-nowrap"
              >
                <span className={styleClass}>
                  {company.name}
                  {company.sub && (
                    <span className="ml-1 font-medium text-[#0d6efd]">
                      {company.sub}
                    </span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
