import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Send, ShieldCheck } from "lucide-react";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Question sur un exercice");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Veuillez remplir votre nom, votre adresse e-mail et votre message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#20333D]">
          Contacter l'équipe SafeStep
        </h1>
        <p className="text-lg text-[#4A5D68]">
          Une question sur l'utilisation de la plateforme ou une suggestion
          d'accessibilité ? Écrivez-nous via ce formulaire.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-[16px] border border-[#DDE7E3] shadow-[0_4px_20px_-4px_rgba(32,51,61,0.06)] p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-5 py-4">
              <div className="w-12 h-12 rounded-full bg-[#DFF3EC] text-[#239B8B] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-[#20333D]">
                Message envoyé avec succès
              </h2>
              <p className="text-base text-[#4A5D68] leading-relaxed">
                Merci pour votre message. Notre équipe support vous répondra
                dans les meilleurs délais (simulation locale, aucune donnée
                transmise).
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="min-h-[48px] px-6 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="rounded-[12px] bg-[#FEE2E2] border border-[#FECACA] px-4 py-3 text-base font-medium text-[#991B1B]"
                >
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-base font-semibold text-[#20333D]"
                >
                  Nom complet
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Claire Moreau"
                  className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-base font-semibold text-[#20333D]"
                >
                  Adresse e-mail
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@exemple.fr"
                  className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-base font-semibold text-[#20333D]"
                >
                  Sujet
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full min-h-[48px] px-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
                >
                  <option value="Question sur un exercice">
                    Question sur un exercice
                  </option>
                  <option value="Programme hebdomadaire">
                    Programme hebdomadaire
                  </option>
                  <option value="Accessibilité et confort d'utilisation">
                    Accessibilité et confort d'utilisation
                  </option>
                  <option value="Partenariat professionnel de santé">
                    Partenariat professionnel de santé
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-base font-semibold text-[#20333D]"
                >
                  Votre message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre demande..."
                  className="w-full p-4 rounded-[12px] border border-[#DDE7E3] bg-[#F8FAF9] text-base text-[#20333D] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-[12px] bg-[#239B8B] hover:bg-[#1C7F72] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Envoyer le message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-[16px] border border-[#DDE7E3] p-6 space-y-3">
            <div className="w-11 h-11 rounded-[10px] bg-[#DFF3EC] text-[#239B8B] flex items-center justify-center">
              <Mail className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-semibold text-[#20333D]">
              Support utilisateurs
            </h2>
            <p className="text-base text-[#4A5D68] leading-relaxed">
              Pour toute question technique concernant votre suivi local ou la
              lisibilité de la plateforme :{" "}
              <span className="font-semibold text-[#20333D]">
                contact@safestep-sante.exemple
              </span>
            </p>
          </div>

          <div className="rounded-[16px] bg-[#FEE2E2] border border-[#FECACA] p-6 text-[#991B1B] space-y-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Urgence ou douleur aiguë</span>
            </div>
            <p className="text-base leading-relaxed">
              Ce formulaire ne permet pas de réaliser une consultation médicale.
              En cas de chute, de douleur vertébrale aiguë ou de malaise,
              contactez immédiatement votre médecin ou les services d'urgence.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
