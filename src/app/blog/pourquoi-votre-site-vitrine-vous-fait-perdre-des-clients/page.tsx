import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ChevronLeft } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";

export const metadata: Metadata = {
  title: "Site vitrine : 5 points à vérifier pour guider vos visiteurs",
  description:
    "Une checklist de cinq points à vérifier sur un site vitrine, du message à la preuve de confiance, pour repérer des améliorations possibles.",
  keywords: [
    "site vitrine Bordeaux",
    "erreurs site web",
    "conversion site vitrine",
    "audit site web Bordeaux",
    "développeur freelance Bordeaux",
    "optimisation site vitrine",
  ],
  alternates: {
    canonical:
      "https://www.gregodev.com/blog/pourquoi-votre-site-vitrine-vous-fait-perdre-des-clients",
  },
  openGraph: {
    title: "Site vitrine : 5 points à vérifier pour guider vos visiteurs",
    description:
      "Une checklist de cinq points à vérifier sur un site vitrine, du message à la preuve de confiance, pour repérer des améliorations possibles.",
    url: "https://www.gregodev.com/blog/pourquoi-votre-site-vitrine-vous-fait-perdre-des-clients",
    type: "article",
    siteName: "GregoDev",
    images: [{ url: "https://www.gregodev.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Site vitrine : 5 points à vérifier pour guider vos visiteurs",
    description:
      "Une checklist de cinq points à vérifier sur un site vitrine, du message à la preuve de confiance, pour repérer des améliorations possibles.",
    images: ["https://www.gregodev.com/og-image.png"],
  },
};

const tags = ["Conseil", "Web", "Conversion"];

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-foreground/80 leading-[1.85] text-base mb-5">{children}</p>;
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl md:text-2xl font-bold text-foreground mt-10 mb-4 pb-2 border-b border-black/10 dark:border-white/10">
      {children}
    </h2>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-accent/5 border-l-4 border-accent rounded-r-xl px-5 py-4 my-6">
      <p className="text-foreground/90 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

function NumberedPoint({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-10">
      <div className="flex items-start gap-4">
        <span className="shrink-0 w-9 h-9 rounded-full bg-accent/10 text-accent font-bold text-sm flex items-center justify-center mt-0.5">
          {number}
        </span>
        <div className="flex-1">
          <h2 className="text-lg md:text-xl font-bold text-foreground mb-3">{title}</h2>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Article1() {
  return (
    <article className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-muted hover:text-foreground text-sm mb-10 transition-colors group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Blog
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">
          Site vitrine : 5 points à vérifier pour guider vos visiteurs
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted mb-10 pb-8 border-b border-black/10 dark:border-white/10">
          <span>Grégoire · GregoDev</span>
          <span className="hidden sm:inline">·</span>
          <span>20 mai 2026</span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            5 min de lecture
          </span>
        </div>

        {/* Body */}
        <P>
          Un site vitrine aide à présenter une activité et à orienter les visiteurs vers une action.
          Si l&apos;offre ou la prochaine étape manque de clarté, certains éléments du parcours
          méritent d&apos;être vérifiés.
        </P>
        <P>
          Voici cinq points à examiner, du message d&apos;accueil à la consultation sur mobile.
          Cette checklist sert à repérer des pistes d&apos;amélioration ; elle ne remplace pas
          l&apos;analyse des données propres à chaque site.
        </P>

        <NumberedPoint number={1} title="Clarifier le message proposé au visiteur">
          <P>
            &ldquo;Bienvenue sur notre site.&rdquo; &ldquo;Nous sommes spécialisés dans&hellip;&rdquo; Stop.
          </P>
          <P>
            Votre visiteur veut savoir ce que vous pouvez faire <strong>pour lui</strong>. Dès la
            première ligne, répondez à sa vraie question : <em>&ldquo;Est-ce que ce prestataire peut
            résoudre mon problème ?&rdquo;</em>
          </P>
          <Tip>
            <strong>Ce qu&apos;il faut faire :</strong> votre accroche doit parler du bénéfice client.
            Par exemple, précisez votre activité et la prochaine étape plutôt que de promettre un
            résultat : &ldquo;Je conçois des sites web et vous accompagne dans la prise de
            contact.&rdquo;
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={2} title="Vérifier le temps de chargement">
          <P>
            Un chargement lent peut décourager les visiteurs. Testez votre site sur{" "}
            <a
              href="https://pagespeed.web.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
            >
              PageSpeed Insights
            </a>{" "}
            et examinez les métriques et recommandations, qui varient selon les conditions de test.
          </P>
          <Tip>
            <strong>Ce qu&apos;il faut faire :</strong> choisissez un hébergement adapté, optimisez vos images
            et configurez le rendu et la mise en cache en fonction des besoins de votre projet.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={3} title="Vérifier si l’action attendue est claire">
          <P>
            Si la prochaine étape n’est pas claire, certains visiteurs peuvent hésiter ou quitter
            la page. Un appel à l’action visible et explicite peut les aider à poursuivre.
          </P>
          <Tip>
            <strong>Ce qu&apos;il faut faire :</strong> un seul CTA principal, visible, répété à chaque
            section. &ldquo;Demander un devis gratuit&rdquo;, &ldquo;Prendre rendez-vous&rdquo;, &ldquo;Appeler maintenant&rdquo; —
            choisissez-en un et assumez-le. Pas quatre boutons différents qui se diluent mutuellement.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={4} title="Vérifier l’usage sur mobile">
          <P>
            Une partie de vos visiteurs consulte votre site sur smartphone. Une interface difficile
            à lire ou à utiliser sur mobile peut les décourager avant même qu&apos;ils découvrent votre offre.
          </P>
          <Tip>
            <strong>Ce qu&apos;il faut faire :</strong> vérifiez la page sur plusieurs tailles d’écran
            et, si possible, sur un smartphone. Le texte doit rester lisible et les actions
            principales faciles à utiliser.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={5} title="Rendre les preuves de confiance visibles">
          <P>
            Pourquoi un inconnu vous ferait confiance ? Vous êtes peut-être excellent dans votre
            domaine, mais il n&apos;a aucun moyen de le savoir sans preuve.
          </P>
          <Tip>
            <strong>Ce qu&apos;il faut faire :</strong> présentez des témoignages authentiques avec
            l’accord de leurs auteurs, ainsi que des projets réalisés. N’indiquez des résultats ou
            des chiffres que s’ils sont vérifiables et peuvent être partagés.
          </Tip>
        </NumberedPoint>

        <H2>Pour résumer</H2>
        <P>
          Un bon site vitrine n&apos;est pas un catalogue de vos compétences. C&apos;est un argumentaire de
          vente silencieux qui répond aux objections de votre client, lui montre que vous comprenez
          son problème, et lui dit clairement quoi faire ensuite.
        </P>
        <P>
          Ces cinq points peuvent se traiter par étapes. Commencez par celui qui gêne le plus la
          compréhension de l’offre ou la prise de contact, puis vérifiez l’effet du changement.
          Pour travailler plus précisément le parcours de contact, consultez aussi notre guide sur{" "}
          <Link
            href="/blog/comment-un-site-web-peut-doubler-vos-demandes-de-contact"
            className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
          >
            les leviers de conversion d’un site web
          </Link>.
        </P>

        <ShareButtons title="Site vitrine : 5 points à vérifier pour guider vos visiteurs" />

        {/* CTA */}
        <div className="mt-14 p-8 rounded-2xl bg-accent/5 border border-accent/20 text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">
            Vous souhaitez faire évoluer votre site ?
          </h2>
          <p className="text-muted mb-6 max-w-md mx-auto">
            Décrivez votre besoin pour obtenir une proposition adaptée au périmètre de votre projet.
          </p>
          <a
            href="/devis?type=website"
            className="inline-flex items-center gap-2 bg-accent text-white font-semibold px-6 py-3 rounded-xl shadow-glow hover:bg-accent/90 transition-all duration-200"
          >
            Devis gratuit et sans engagement
          </a>
        </div>
      </div>
    </article>
  );
}
