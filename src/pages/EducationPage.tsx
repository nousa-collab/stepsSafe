import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, BookOpen } from "lucide-react";
import { educationArticles } from "../data/educationArticles";

export function EducationPage() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4">
        <p className="text-sm font-semibold text-[#239B8B]">
          Ressources éducatives SafeStep
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#20333D]">
          Comprendre l'ostéoporose et bouger en confiance
        </h1>
        <p className="text-lg text-[#4A5D68] leading-relaxed">
          Des repères concrets sur la santé osseuse, la protection vertébrale et
          l'aménagement sécurisé de vos séances à domicile.
        </p>
      </header>

      <div className="rounded-[16px] overflow-hidden border border-[#DDE7E3] bg-[#DFF3EC] aspect-[16/7]">
        {!imgError ? (
          <img
            src="/src/assets/images/education_bone_health_1796328079290.jpg"
            alt="Professionnelle de santé expliquant une posture assise alignée à une patiente"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-8">
            <BookOpen className="w-12 h-12 text-[#239B8B]" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Articles List */}
      <div className="space-y-8">
        {educationArticles.map((article, index) => (
          <article
            key={article.id}
            className="bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2 text-sm text-[#4A5D68] font-medium">
              <span className="text-[#239B8B] font-semibold">
                0{index + 1}. {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>

            <h2 className="text-2xl font-bold text-[#20333D]">
              {article.title}
            </h2>

            <p className="text-base sm:text-lg text-[#20333D] font-medium leading-relaxed">
              {article.summary}
            </p>

            <div className="space-y-3 text-base text-[#4A5D68] leading-relaxed">
              {article.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            <div className="rounded-[12px] bg-[#F8FAF9] border border-[#DDE7E3] p-5 space-y-2.5">
              <h3 className="text-base font-semibold text-[#20333D]">
                Points essentiels à retenir
              </h3>
              <ul className="space-y-2">
                {article.keyPoints.map((kp, kpIdx) => (
                  <li
                    key={kpIdx}
                    className="flex items-start gap-2.5 text-base text-[#20333D]"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5 text-[#239B8B]"
                      aria-hidden="true"
                    />
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="bg-[#DFF3EC] border border-[#B5E2D4] rounded-[16px] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#145C52]">
            Prêt(e) à mettre ces conseils en pratique ?
          </h2>
          <p className="text-base text-[#145C52]">
            Explorez les exercices adaptés ou consultez votre planning
            hebdomadaire.
          </p>
        </div>
        <Link
          to="/exercises"
          className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center gap-2 whitespace-nowrap"
        >
          <span>Voir les exercices</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
