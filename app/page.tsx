import QuestionnaireForm from "@/components/QuestionnaireForm";

export default function Home() {
  return (
    <main className="relative">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div
        className="relative overflow-hidden text-center pt-16 pb-24 px-4 animate-gradient"
        style={{
          background:
            "linear-gradient(135deg, #8b2008 0%, #E84118 22%, #F26522 52%, #FF8C42 72%, #E84118 100%)",
        }}
      >
        {/* Dot pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.045' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        {/* Fade to page background */}
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent to-[#0d0d1a] pointer-events-none" />

        <div className="relative z-10">
          {/* Logo */}
          <h1
            className="text-[4.5rem] md:text-[5.5rem] leading-none tracking-wider text-white drop-shadow-lg mb-1"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            EEZI<em className="not-italic opacity-90">MOVE</em>
          </h1>
          <p className="text-[0.7rem] tracking-[4px] uppercase text-white/72 mb-7">
            Furniture Removals (Pty) Ltd
          </p>

          {/* Title pill */}
          <div className="inline-flex items-center gap-2.5 bg-white/14 backdrop-blur-sm rounded-full px-6 py-2.5 border border-white/22 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
            <span className="text-white font-semibold text-[0.95rem] tracking-wide">
              Accessibility Questionnaire
            </span>
          </div>
          <p className="text-white/75 text-[0.88rem] mt-3.5 max-w-md mx-auto leading-relaxed">
            Complete all sections carefully to help us plan your removal
            accurately and avoid delays.
          </p>
        </div>
      </div>

      {/* ── Form container ────────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 pb-20 -mt-12">
        <QuestionnaireForm />
      </div>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="text-center py-8 px-4 border-t border-white/[0.06] text-white/24 text-[0.72rem] leading-[2]">
        <strong className="text-[#F26522]">EEZI MOVE</strong> Furniture
        Removals (Pty) Ltd &nbsp;·&nbsp; Reg: 2018/015088/07 &nbsp;·&nbsp; VAT:
        4180282982
        <br />
        National Call Centre:{" "}
        <strong className="text-[#F26522]">087 5500 888</strong> &nbsp;·&nbsp;
        info@eezi.co.za &nbsp;·&nbsp; www.eezi.co.za
        <br />
        PTA · JHB · DBN · CPT · GEORGE · PE
      </footer>
    </main>
  );
}
