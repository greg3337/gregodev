import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et protection des données personnelles de gregodev.com — Grégoire Pelizzardi, développeur freelance à Bordeaux.",
  alternates: { canonical: "https://www.gregodev.com/confidentialite" },
  openGraph: {
    title: "Politique de confidentialité · GregoDev",
    description: "Politique de confidentialité et protection des données personnelles de gregodev.com — Grégoire Pelizzardi, développeur freelance à Bordeaux.",
    url: "https://www.gregodev.com/confidentialite",
    siteName: "GregoDev",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Politique de confidentialité · GregoDev",
    description: "Politique de confidentialité et protection des données personnelles de gregodev.com — Grégoire Pelizzardi, développeur freelance à Bordeaux.",
    images: ["/og-image.png"],
  },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl font-bold text-foreground mt-10 mb-3 pb-2 border-b border-black/10 dark:border-white/10">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-foreground/80 leading-relaxed text-sm mb-3">{children}</p>;
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-foreground/80 text-sm leading-relaxed flex gap-2">
      <span className="text-accent mt-0.5 shrink-0">→</span>
      <span>{children}</span>
    </li>
  );
}

export default function Confidentialite() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-muted hover:text-foreground text-sm mb-10 transition-colors group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Accueil
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Politique de confidentialité
          </h1>
          <p className="text-muted text-sm mb-10">Dernière mise à jour : 21 décembre 2026</p>

          <H2>Responsable du traitement</H2>
          <P>
            <strong>Grégoire Pelizzardi</strong> — Entrepreneur Individuel<br />
            Bordeaux, France<br />
            E-mail : <a href="mailto:contact@gregodev.com" className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors">contact@gregodev.com</a>
          </P>

          <H2>Données collectées</H2>
          <P>
            Selon votre demande, les formulaires peuvent recueillir votre nom, votre adresse e-mail, un sujet, votre message, le type de projet et le budget indicatif que vous indiquez. Les informations sur l&rsquo;offre choisie, les options et le délai souhaité peuvent également figurer dans le message de demande de devis.
          </P>
          <P>
            Le PDF du simulateur est généré dans votre navigateur à partir du nom, de l&rsquo;adresse e-mail, de l&rsquo;adresse postale, de l&rsquo;offre, du montant estimé, du délai et de l&rsquo;option de maintenance saisis ou choisis. La génération et le téléchargement du PDF ne transmettent pas ces données à l&rsquo;API. Si vous envoyez ensuite le formulaire, votre nom, votre e-mail et le message récapitulatif (qui peut contenir vos choix de projet) sont transmis à Brevo pour les e-mails décrits ci-dessous ; l&rsquo;adresse postale n&rsquo;est pas incluse dans cet envoi.
          </P>
          <P>
            Lors de l&rsquo;envoi d&rsquo;un formulaire, l&rsquo;API utilise l&rsquo;adresse IP reçue par l&rsquo;intermédiaire de l&rsquo;hébergement afin de limiter les requêtes abusives à cinq par fenêtre de 15 minutes. Elle en calcule une empreinte salée et conserve en mémoire un compteur associé pendant au plus 15 minutes. Cette adresse n&rsquo;est pas incluse dans les e-mails envoyés par l&rsquo;application ; les éventuels journaux de l&rsquo;hébergeur relèvent de ses propres paramètres.
          </P>
          <P>
            <strong>Google Analytics, uniquement après acceptation</strong> : si un identifiant de mesure valide est configuré, le site charge la balise GA4 après votre acceptation et transmet à Google les données de mesure prévues par cette configuration. Le code demande l&rsquo;anonymisation de l&rsquo;adresse IP. Il configure la mesure de la vue initiale ; les navigations internes ne font pas l&rsquo;objet d&rsquo;un envoi explicite d&rsquo;événement de vue de page.
          </P>

          <H2>Finalités du traitement</H2>
          <ul className="space-y-2 mb-5 ml-1">
            <Li>Répondre aux demandes de contact et de devis, et assurer leur suivi</Li>
            <Li>Envoyer un récapitulatif à GregoDev et, lorsque l&rsquo;envoi principal est accepté, une confirmation à l&rsquo;adresse e-mail indiquée</Li>
            <Li>Limiter les envois abusifs au moyen d&rsquo;un compteur temporaire associé à une empreinte de l&rsquo;adresse IP</Li>
            <Li>Mesurer l&rsquo;audience du site au moyen de Google Analytics, uniquement après acceptation des cookies Analytics</Li>
          </ul>

          <H2>Base légale</H2>
          <P>
            Pour une demande de devis ou de projet, les données nécessaires sont traitées afin de prendre, à votre demande, des mesures précontractuelles (article 6, paragraphe 1, point b du RGPD). Pour les autres demandes, elles sont utilisées afin d&rsquo;y répondre dans le cadre de l&rsquo;intérêt légitime de GregoDev (article 6, paragraphe 1, point f), sous réserve de la vérification de cette base pour les usages effectivement réalisés.
          </P>
          <P>
            La case du formulaire confirme uniquement que vous avez pris connaissance de la présente politique ; elle n&rsquo;est pas présentée comme un consentement au traitement des données du formulaire. Google Analytics n&rsquo;est activé qu&rsquo;après votre choix d&rsquo;acceptation dans le bandeau de préférences.
          </P>

          <H2>Durée de conservation</H2>
          <ul className="space-y-2 mb-5 ml-1">
            <Li>
              Les demandes de contact et les e-mails associés sont conservés dans les boîtes de messagerie utilisées pour les traiter et les suivre. L&rsquo;application ne fixe pas de durée et ne met pas en œuvre de suppression automatique ; la durée effective dépend des règles de conservation appliquées à ces boîtes et doit être confirmée par GregoDev.
            </Li>
            <Li>
              Les données confiées à Brevo sont soumises aux paramètres de conservation du compte et aux conditions du prestataire ; leur durée effective doit être vérifiée dans le compte Brevo et les documents contractuels.
            </Li>
            <Li>
              La durée de conservation des données Analytics dépend du réglage de la propriété Google Analytics. Elle n&rsquo;est pas définie par le code du site et doit être vérifiée dans le compte GA4 avant qu&rsquo;une durée précise soit annoncée.
            </Li>
          </ul>

          <H2>Destinataires des données</H2>
          <P>
            Les données ne sont pas vendues. Elles sont communiquées aux prestataires nécessaires au fonctionnement des services suivants :
          </P>
          <ul className="space-y-2 mb-5 ml-1">
            <Li>
              <strong>Brevo</strong> — l&rsquo;API lui transmet les informations du formulaire nécessaires à l&rsquo;envoi du récapitulatif à GregoDev. Elle lui transmet aussi le nom, l&rsquo;adresse e-mail et le contenu du message nécessaires à l&rsquo;envoi d&rsquo;une confirmation à la personne qui a écrit.
            </Li>
            <Li>
              <strong>Google</strong> — reçoit les données de mesure lorsque l&rsquo;identifiant GA4 est configuré et que vous avez accepté les cookies Analytics.
            </Li>
            <Li>
              <strong>Vercel</strong> — héberge le site et son API ; les paramètres de journaux et de région de traitement doivent être vérifiés dans le compte et les documents du prestataire.
            </Li>
          </ul>
          <P>
            Selon la configuration des services, certaines données peuvent être traitées en dehors de l&rsquo;Espace économique européen. Les pays concernés et les garanties applicables (par exemple une décision d&rsquo;adéquation ou des clauses contractuelles types) dépendent des paramètres et documents contractuels de chaque prestataire ; ils doivent être vérifiés avant d&rsquo;indiquer un mécanisme précis.
          </P>

          <H2>Cookies et préférences</H2>
          <P>
            Google Analytics peut déposer des cookies de mesure uniquement si un identifiant valide est configuré et après votre acceptation. En cas de refus avant le chargement, la balise Analytics n&rsquo;est pas chargée. Si vous retirez ensuite votre accord ou refusez les cookies, le site désactive la mesure, transmet un état de consentement refusé si la balise est déjà présente et tente de supprimer les cookies Google Analytics accessibles depuis le navigateur. Une requête déjà envoyée ne peut pas être annulée.
          </P>
          <P>
            Votre choix est mémorisé dans le stockage local de votre navigateur (<code>localStorage</code>), sous une valeur de préférence ; ce stockage n&rsquo;est pas un cookie. Vous pouvez modifier ou retirer votre choix à tout moment avec le bouton « Préférences cookies » du site. Le choix enregistré reste propre à ce navigateur et peut aussi être effacé en supprimant ses données locales.
          </P>

          <H2>Hébergement et transferts hors UE</H2>
          <P>
            Le site et son API sont hébergés par Vercel. La région effective de traitement et les éventuels transferts hors de l&rsquo;Espace économique européen dépendent de la configuration du déploiement et des conditions applicables au compte. Ces éléments, ainsi que les garanties de transfert correspondantes, doivent être confirmés dans les paramètres et documents contractuels de Vercel avant d&rsquo;indiquer un pays ou un mécanisme juridique précis.
          </P>

          <H2>Vos droits</H2>
          <P>
            Conformément au RGPD (Règlement UE 2016/679), vous disposez des droits suivants sur vos données personnelles :
          </P>
          <ul className="space-y-2 mb-5 ml-1">
            <Li>Droit d&apos;accès à vos données</Li>
            <Li>Droit de rectification en cas d&apos;inexactitude</Li>
            <Li>Droit à l&apos;effacement (« droit à l&apos;oubli »)</Li>
            <Li>Droit à la limitation du traitement</Li>
            <Li>Droit à la portabilité de vos données</Li>
            <Li>Droit d&apos;opposition au traitement</Li>
            <Li>Droit de retirer votre consentement lorsqu&rsquo;un traitement est effectivement fondé sur celui-ci</Li>
          </ul>
          <P>
            Pour exercer ces droits, contactez-nous à{" "}
            <a href="mailto:contact@gregodev.com" className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors">
              contact@gregodev.com
            </a>
            . Vous disposez également du droit d&apos;introduire une réclamation auprès de la{" "}
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors"
            >
              CNIL
            </a>.
          </P>

          <H2>Contact</H2>
          <P>
            Pour toute question relative à cette politique ou à vos données personnelles :<br />
            <a href="mailto:contact@gregodev.com" className="text-accent hover:text-accent-light underline underline-offset-2 transition-colors">
              contact@gregodev.com
            </a>
          </P>
        </div>
      </main>
      <Footer />
    </>
  );
}
