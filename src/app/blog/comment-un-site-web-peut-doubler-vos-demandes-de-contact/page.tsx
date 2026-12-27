import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ChevronLeft } from "lucide-react";
import ShareButtons from "@/components/ShareButtons";

export const metadata: Metadata = {
  title: "Comment un site web peut augmenter vos demandes de contact",
  description:
    "Visibilité locale, clarté du message, CTA, formulaire et rapidité : cinq leviers à examiner pour faciliter la prise de contact.",
  keywords: [
    "augmenter demandes de contact site web",
    "conversion site vitrine TPE",
    "SEO local Bordeaux",
    "optimisation formulaire contact",
    "call to action site web",
    "vitesse site web conversion",
    "développeur freelance Bordeaux",
  ],
  alternates: {
    canonical:
      "https://www.gregodev.com/blog/comment-un-site-web-peut-doubler-vos-demandes-de-contact",
  },
  openGraph: {
    title: "Comment un site web peut augmenter vos demandes de contact",
    description:
      "Visibilité locale, clarté du message, CTA, formulaire et rapidité : cinq leviers à examiner pour faciliter la prise de contact.",
    url: "https://www.gregodev.com/blog/comment-un-site-web-peut-doubler-vos-demandes-de-contact",
    type: "article",
    siteName: "GregoDev",
    images: [{ url: "https://www.gregodev.com/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comment un site web peut augmenter vos demandes de contact",
    description:
      "Visibilité locale, clarté du message, CTA, formulaire et rapidité : cinq leviers à examiner pour faciliter la prise de contact.",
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

export default function ArticleDoublerDemandes() {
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
          Comment un site web peut augmenter vos demandes de contact
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted mb-10 pb-8 border-b border-black/10 dark:border-white/10">
          <span>Grégoire · GregoDev</span>
          <span className="hidden sm:inline">·</span>
          <span>22 mai 2026</span>
          <span className="hidden sm:inline">·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={13} />
            6 min de lecture
          </span>
        </div>

        {/* Body */}
        <P>
          Avoir un site web ne suffit pas, à lui seul, à générer des demandes de contact. La
          visibilité, la clarté de l&apos;offre et le parcours proposé au visiteur peuvent tous
          compter selon l&apos;activité et le public visé.
        </P>
        <P>
          Un site accessible en ligne peut présenter une offre à toute heure. Sa capacité à attirer
          les bons visiteurs, à les renseigner et à les orienter dépend notamment de son contenu et
          de son contexte. Voici cinq leviers à examiner pour faciliter la prise de contact.
        </P>
        <P>
          Pour commencer par un état des lieux du site, consultez aussi notre checklist des{" "}
          <Link
            href="/blog/pourquoi-votre-site-vitrine-vous-fait-perdre-des-clients"
            className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
          >
            points à vérifier sur un site vitrine
          </Link>.
        </P>

        <NumberedPoint number={1} title="Le référencement local : faciliter la découverte">
          <P>
            Pour une activité liée à une zone géographique, des informations cohérentes sur le
            site et les fiches professionnelles peuvent aider les clients à comprendre où vous
            intervenez et à découvrir votre offre. La visibilité dépend aussi de la concurrence,
            de la recherche et de nombreux autres facteurs.
          </P>
          <P>
            Les bases sont accessibles à tous : une balise title qui contient votre métier et votre
            ville, une meta description qui donne envie de cliquer, des titres de page structurés
            (H1, H2), et un contenu qui répond aux vraies questions de vos clients — pas à celles
            que vous imaginez qu&apos;ils posent.
          </P>
          <Tip>
            <strong>Action immédiate :</strong> vérifiez votre fiche Google Business Profile. Une
            fiche bien renseignée — photos, horaires, description, avis — peut aider les clients
            à découvrir votre activité localement, sans garantir un résultat précis.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={2} title="Le design : soigner la première impression">
          <P>
            La première impression compte. Un message clair, une présentation cohérente et une
            typographie lisible aident le visiteur à comprendre votre offre et à poursuivre sa lecture.
          </P>
          <P>
            Un design professionnel ne veut pas dire clinquant ou compliqué. Cela veut dire :
            cohérent, aéré, avec une hiérarchie visuelle claire. Votre visiteur doit comprendre en
            un coup d&apos;œil qui vous êtes, ce que vous faites, et pour qui.
          </P>
          <Tip>
            <strong>Test rapide :</strong> montrez votre page d&apos;accueil à quelqu&apos;un qui ne
            connaît pas votre activité. Après 5 secondes, demandez-lui ce que vous faites. Si la
            réponse est floue, votre design ne fait pas son travail.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={3} title="Les call-to-action : dire exactement quoi faire">
          <P>
            Un visiteur intéressé mais sans indication claire peut hésiter sur la suite. Le rôle
            du call-to-action (CTA) est de rendre l’étape suivante compréhensible : appel, email,
            formulaire ou autre action adaptée à votre activité.
          </P>
          <P>
            Plusieurs appels à l&apos;action concurrents peuvent rendre le parcours moins lisible.
            Définissez l&apos;action principale attendue et présentez-la clairement, en gardant les
            autres options utiles sans les faire rivaliser avec elle.
          </P>
          <Tip>
            <strong>La règle d&apos;or :</strong> un CTA principal par page, formulé avec un verbe
            d&apos;action et un bénéfice clair. Un libellé précis comme &ldquo;Obtenir un devis
            personnalisé&rdquo; peut être plus explicite que &ldquo;Nous contacter&rdquo;. Testez
            les formulations adaptées à votre public.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={4} title="Le formulaire de contact : zéro friction">
          <P>
            Le formulaire de contact est une étape importante du parcours. Un formulaire long,
            une confirmation peu claire ou une erreur technique peuvent décourager certains
            visiteurs ; observez le parcours et les retours reçus pour identifier les points à
            améliorer.
          </P>
          <P>
            La règle : demandez le minimum nécessaire. Nom, email, message — c&apos;est souvent
            suffisant pour démarrer une conversation. Vous obtiendrez les détails lors de
            l&apos;échange. Ajoutez un message de confirmation indiquant que la demande a bien été
            reçue. Si vous annoncez un délai de réponse, veillez à ce qu’il corresponde à votre
            organisation.
          </P>
          <Tip>
            <strong>Bonus :</strong> proposez une alternative au formulaire — un numéro de téléphone
            ou un lien de réservation Calendly. Certains clients préfèrent appeler directement.
            Leur retirer cette option, c&apos;est perdre des contacts sans même le savoir.
          </Tip>
        </NumberedPoint>

        <NumberedPoint number={5} title="La vitesse : votre argument silencieux">
          <P>
            Un chargement lent peut frustrer les visiteurs et les inciter à partir. La vitesse
            contribue à l&apos;expérience de page, que Google prend en compte parmi de nombreux
            facteurs ; l&apos;améliorer ne garantit toutefois pas un meilleur classement.
          </P>
          <P>
            Les gains les plus rapides : compresser vos images (passez au format WebP), choisir un
            hébergement adapté, et éviter de charger des scripts ou fonctionnalités dont votre site
            n&apos;a pas besoin.
          </P>
          <Tip>
            <strong>Mesurez maintenant :</strong> testez votre site sur{" "}
            <a
              href="https://pagespeed.web.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
            >
              PageSpeed Insights
            </a>
            . Examinez les métriques et les recommandations : le score varie selon les conditions
            de test et ne garantit pas un classement dans les résultats de recherche.
          </Tip>
        </NumberedPoint>

        <H2>Ce que ça change concrètement</H2>
        <P>
          Ces cinq leviers sont des pistes de travail, à adapter au site, à l&apos;activité et aux
          attentes des visiteurs. Ils ne garantissent pas un volume précis de demandes : leur
          pertinence se vérifie au regard des objectifs et des données disponibles.
        </P>
        <P>
          Le bon côté : vous n&apos;avez pas à tout faire en même temps. Commencez par le SEO local
          et le formulaire de contact, puis travaillez le design et les CTA. Les priorités et les
          gains possibles dépendent de votre site : mesurez les résultats pour guider vos choix.
        </P>
        <P>
          Un site qui convertit bien, c&apos;est un site qui a été pensé pour son visiteur — pas
          pour impressionner son propriétaire.
        </P>

        <ShareButtons title="Comment un site web peut augmenter vos demandes de contact" />

        {/* CTA */}
        <div className="mt-14 p-8 rounded-2xl bg-accent/5 border border-accent/20 text-center">
          <h2 className="text-xl font-bold text-foreground mb-3">
            Votre site est prêt à générer plus de contacts ?
          </h2>
          <p className="text-muted mb-6 max-w-md mx-auto">
            Je conçois des sites vitrine adaptés à vos objectifs, avec un référencement travaillé,
            un design professionnel et un formulaire de contact. Décrivez votre besoin pour obtenir
            une proposition selon le périmètre du projet.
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
