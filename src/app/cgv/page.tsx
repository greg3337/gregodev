import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Projet de CGV — GregoDev",
  description:
    "Projet de Conditions Générales de Vente de GregoDev, proposé à la relecture avant validation et publication.",
  alternates: { canonical: "https://www.gregodev.com/cgv" },
  openGraph: {
    title: "Projet de CGV · GregoDev",
    description:
      "Projet de Conditions Générales de Vente de GregoDev, proposé à la relecture avant validation et publication.",
    url: "https://www.gregodev.com/cgv",
    siteName: "GregoDev",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projet de CGV · GregoDev",
    description:
      "Projet de Conditions Générales de Vente de GregoDev, proposé à la relecture avant validation et publication.",
    images: ["/og-image.png"],
  },
  robots: { index: false, follow: false },
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-10 mb-3 border-b border-black/10 pb-2 text-xl font-bold text-foreground dark:border-white/10">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 text-sm leading-relaxed text-foreground/80">{children}</p>;
}

function Li({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2 text-sm leading-relaxed text-foreground/80">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-accent">•</span>
      <span>{children}</span>
    </li>
  );
}

function DraftNotice() {
  return (
    <aside
      aria-label="Statut du document"
      className="mb-8 rounded-xl border border-accent/30 bg-accent/5 p-4"
    >
      <p className="font-semibold text-foreground">Projet de rédaction — à valider avant publication</p>
      <p className="mt-1 text-sm leading-relaxed text-foreground/80">
        Ce document est une proposition de travail, pas un avis juridique. Les points de validation
        indiqués à la fin, notamment le médiateur de la consommation et certaines précisions
        d’identité, doivent être confirmés avant toute publication ou acceptation d’un devis.
      </p>
    </aside>
  );
}

export default function CGV() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 pb-20 pt-24">
        <article className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="group mb-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ChevronLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
            Accueil
          </Link>

          <h1 className="mb-1 text-3xl font-bold text-foreground md:text-4xl">
            Conditions Générales de Vente
          </h1>
          <p className="mb-1 text-sm text-muted">GregoDev — Grégoire Pelizzardi, entrepreneur individuel</p>
          <p className="mb-8 text-sm text-muted">Version de travail du 20 décembre 2026</p>

          <DraftNotice />

          <H2>1. Objet et champ d’application</H2>
          <P>
            Les présentes Conditions Générales de Vente (CGV) encadrent les prestations de création,
            de développement et de maintenance de sites internet, d’applications web, de SaaS et
            d’outils numériques proposées par GregoDev, nom commercial de Grégoire Pelizzardi,
            entrepreneur individuel (le « Prestataire »). Elles s’appliquent aux clients
            consommateurs et professionnels (le « Client »), sous réserve des dispositions
            impératives propres à chaque catégorie.
          </P>
          <P>
            Les caractéristiques, livrables, prix et délais propres à chaque commande sont précisés
            dans le devis personnalisé accepté. En cas de contradiction, les stipulations
            particulières du devis prévalent pour le projet concerné. Pour un consommateur, les
            informations précontractuelles et droits prévus par la loi demeurent applicables.
          </P>

          <H2>2. Identification du Prestataire</H2>
          <address className="mb-4 not-italic text-sm leading-relaxed text-foreground/80">
            <strong>Grégoire Pelizzardi — entrepreneur individuel (EI)</strong><br />
            Nom commercial : GregoDev<br />
            SIREN : 989 527 809<br />
            SIRET : 989 527 809 00010<br />
            Adresse professionnelle : 108 B Cours Saint Louis, Bâtiment G1, 33000 Bordeaux, France<br />
            E-mail :{" "}
            <a
              href="mailto:contact@gregodev.com"
              className="text-accent underline underline-offset-2 hover:text-accent-light"
            >
              contact@gregodev.com
            </a>
          </address>
          <P>
            Si le Prestataire bénéficie toujours de la franchise en base de TVA, la mention
            « TVA non applicable, article 293 B du CGI » figure sur les documents commerciaux et
            comptables concernés.
          </P>

          <H2>3. Prestations, tarifs et frais externes</H2>
          <ul className="mb-4 ml-1 space-y-2">
            <Li><strong>Starter — 490 € :</strong> site vitrine de 1 à 3 pages, design responsive, SEO de base, formulaire de contact et mise en ligne.</Li>
            <Li><strong>Vitrine Pro — 1 500 € :</strong> site vitrine de 5 à 8 pages, design responsive et animations, SEO avancé, formulaire de contact avancé, Google Analytics, blog et articles dont le nombre, la rédaction et l’intégration sont fixés au devis, et mise en ligne.</Li>
            <Li><strong>Sur-mesure — à partir de 2 000 € :</strong> application web, SaaS ou outil interne. Les fonctionnalités, dont celles éventuellement relatives à l’authentification, aux données, aux API, au paiement, aux intégrations ou à un tableau de bord, sont définies au devis accepté.</Li>
            <Li><strong>Maintenance Sérénité — 59 €/mois :</strong> prestations et limites décrites à l’article 11.</Li>
          </ul>
          <P>
            Ces montants sont les montants annoncés au Client et effectivement dus au titre des
            offres décrites, sous réserve du périmètre définitif indiqué dans le devis. La TVA n’est
            pas ajoutée lorsque la franchise en base est applicable. Toute évolution du régime de
            TVA sera reflétée sur les devis et factures conformément à la loi.
          </P>
          <P>
            L’hébergement, le nom de domaine, les licences et les services de tiers ne sont pas
            compris sauf indication expresse dans le devis. Ils ne sont engagés ou refacturés qu’après
            information et accord du Client. Les offres ne comprennent pas de fonctionnalité ou de
            prestation qui n’est pas expressément indiquée dans le devis accepté.
          </P>

          <H2>4. Simulateur, devis et commande</H2>
          <P>
            Le simulateur du site fournit uniquement une estimation indicative et non contractuelle.
            Une demande transmise par son intermédiaire ne constitue ni une commande ni une
            acceptation de prestations.
          </P>
          <P>
            Après échange et cadrage, le Prestataire adresse un devis personnalisé décrivant le
            périmètre, les livrables, le prix, le calendrier, les modalités de paiement et, le cas
            échéant, les frais externes. Le devis est valable 30 jours à compter de sa date
            d’émission, sauf durée différente indiquée sur le devis.
          </P>
          <P>
            La commande est formée lorsque le Client accepte le devis par voie électronique ou
            retourne le devis signé par e-mail. Le Prestataire conserve une preuve de la version
            acceptée et de la date d’acceptation. Le versement de l’acompte prévu au devis déclenche
            le démarrage, sous réserve du droit de rétractation lorsqu’il s’applique et des
            conditions relatives à une demande de commencement anticipé.
          </P>

          <H2>5. Droit de rétractation et commencement anticipé</H2>
          <P>
            Lorsqu’un Client consommateur conclut un contrat à distance ou hors établissement, il
            dispose, lorsque les conditions légales sont réunies, d’un délai de 14 jours pour se
            rétracter à compter de la conclusion du contrat de prestation de services. Il exerce ce
            droit avant l’expiration du délai par une déclaration dénuée d’ambiguïté adressée à
            l’adresse e-mail du Prestataire ci-dessus, ou au moyen du formulaire légal de
            rétractation communiqué avec le devis accepté. Il n’a pas à motiver sa décision.
          </P>
          <P>
            Si le Client souhaite que la prestation commence avant la fin de ce délai, sa demande
            expresse est recueillie séparément sur un support durable. Il reconnaît que, si la
            prestation est pleinement exécutée avant la fin du délai, son droit de rétractation ne
            peut prendre fin que dans les conditions légales, notamment après son accord préalable
            exprès et la reconnaissance de cette perte. S’il se rétracte après le commencement
            demandé mais avant l’exécution complète, il peut être redevable du montant
            proportionnel au service fourni jusqu’à la communication de sa décision, selon la loi.
          </P>
          <P>
            Lorsqu’aucune demande expresse de commencement anticipé n’a été recueillie ou que les
            informations légalement requises n’ont pas été fournies, les conséquences prévues par la
            loi s’appliquent; aucune somme non légalement due n’est réclamée.             Les règles ci-dessus s’appliquent également aux professionnels uniquement dans les cas
            où la loi leur ouvre ce droit. L’exception de l’article L.221-3 du Code de la consommation
            vise notamment, sous ses conditions cumulatives, certains contrats conclus hors
            établissement, dont l’objet n’entre pas dans l’activité principale du professionnel et
            lorsque celui-ci emploie au plus cinq salariés.
          </P>

          <H2>6. Prix, acompte et paiement</H2>
          <P>
            Pour les prestations ponctuelles, le Client verse un acompte de 30 % à la commande. Le
            solde de 70 % est exigible avant la mise en ligne du projet, après présentation en
            préproduction et correction des anomalies relevant du périmètre initial. Un échéancier
            spécifique peut être prévu pour un projet Sur-mesure; il doit figurer au devis accepté.
          </P>
          <P>
            Le paiement s’effectue par Stripe ou par virement bancaire, selon les modalités figurant
            au devis ou sur la facture. Les paiements sont effectués en euros. Les éventuels frais
            facturés par des prestataires de paiement ou des tiers sont portés à la connaissance du
            Client avant engagement.
          </P>
          <P>
            Pour un Client professionnel, les factures indiquent leur date d’échéance. Tout retard
            entraîne, de plein droit et sans rappel préalable, les pénalités de retard à compter du
            lendemain de l’échéance, au taux de refinancement de la Banque centrale européenne le
            plus récent majoré de dix points, sans pouvoir être inférieur au minimum légal. Une
            indemnité forfaitaire de 40 € pour frais de recouvrement est due uniquement dans les
            situations B2B prévues par les articles L.441-10 et D.441-5 du Code de commerce; une
            indemnisation complémentaire peut être réclamée sur justificatifs lorsque la loi le
            permet.
          </P>
          <P>
            Pour un Client consommateur, aucun frais ou indemnité forfaitaire B2B n’est appliqué. Les
            conséquences d’un retard sont celles prévues par les règles impératives applicables et
            les informations de paiement communiquées avant la commande.
          </P>

          <H2>7. Délais, coopération et changements de périmètre</H2>
          <P>
            À titre indicatif, les délais habituels sont de 7 jours ouvrés pour Starter, 2 à 3
            semaines pour Vitrine Pro et 4 à 8 semaines pour le Sur-mesure. Ils ne constituent pas
            une date ferme. Le calendrier définitif est inscrit au devis accepté après cadrage et
            réception des contenus, accès, validations et autres éléments nécessaires.
          </P>
          <P>
            Le Client s’engage à transmettre des éléments dont il détient les droits, à fournir les
            accès convenus et à répondre aux demandes de validation. Tout retard du Client
            susceptible de décaler le projet lui est signalé; le calendrier est alors ajusté en
            conséquence, sans que le silence du Client vaille renonciation à ses droits.
          </P>
          <P>
            Les corrections correspondant au périmètre initial sont incluses. Toute nouvelle
            fonctionnalité ou modification importante fait l’objet d’un devis complémentaire
            accepté avant réalisation. Aucune évolution hors périmètre n’est engagée sans accord du
            Client sur son prix et son calendrier.
          </P>

          <H2>8. Préproduction, vérification et livraison</H2>
          <P>
            Le Prestataire présente le projet en préproduction. Le Client dispose d’un délai
            indicatif de 7 jours ouvrés pour vérifier les livrables et signaler par écrit les
            anomalies qu’il constate au regard du périmètre du devis. Le Prestataire corrige avant
            le solde les anomalies relevant de ce périmètre.
          </P>
          <P>
            Ce délai facilite la recette mais ne constitue ni une acceptation automatique par
            silence, ni une renonciation aux garanties ou droits légaux. Si le Client ne répond pas,
            le Prestataire peut le relancer et proposer un calendrier actualisé. La mise en ligne
            intervient après paiement du solde, sauf échéancier distinct prévu au devis.
          </P>

          <H2>9. Garanties et support technique</H2>
          <P>
            Toutes les prestations bénéficient d’une garantie commerciale de 30 jours contre les
            bugs imputables au développement initial et relevant du périmètre livré. Le Client les
            signale par e-mail en décrivant le comportement observé et, si possible, les étapes pour
            le reproduire. Cette garantie commerciale ne couvre pas les nouvelles fonctionnalités,
            évolutions, interventions de tiers, modifications du Client, défaillances de services
            tiers ou incidents dus à un environnement non conforme au périmètre convenu.
          </P>
          <P>
            Pour le Sur-mesure, un support technique additionnel de trois mois porte sur l’utilisation
            et l’assistance des fonctionnalités livrées. Il n’inclut pas les nouvelles
            fonctionnalités ni les évolutions, qui nécessitent un devis accepté. Le point de départ
            de cette période est fixé dans le devis; à défaut, il court à compter de la livraison
            finale.
          </P>
          <P>
            Les garanties légales auxquelles le Client peut prétendre, notamment celles applicables
            aux consommateurs pour les contenus ou services numériques, demeurent intégralement
            applicables et ne sont pas limitées par la garantie commerciale ou le support ci-dessus.
          </P>

          <H2>10. Propriété intellectuelle et éléments tiers</H2>
          <P>
            Sous réserve des droits de tiers et des éléments préexistants, les droits patrimoniaux
            sur les créations spécifiques réalisées pour le Client sont transférés après paiement
            intégral des sommes dues. Le devis ou un écrit qui y est annexé identifie les livrables
            concernés et décrit séparément les droits transférés, leur destination, leur territoire,
            leur durée et les modes d’exploitation autorisés, conformément au Code de la propriété
            intellectuelle. Les droits moraux restent régis par la loi.
          </P>
          <P>
            GregoDev conserve la propriété de ses outils, méthodes, savoir-faire, bibliothèques et
            composants préexistants ou réutilisables. Lorsque leur présence est nécessaire à
            l’utilisation des livrables, le Client bénéficie d’un droit d’utilisation non exclusif
            dans la mesure nécessaire à cette utilisation, sous réserve des licences applicables.
            Les logiciels, polices, services et composants de tiers restent soumis à leurs propres
            licences et conditions, dont le Client est informé lorsqu’elles concernent son projet.
          </P>
          <P>
            Le Client garantit disposer des droits nécessaires sur les textes, images, marques,
            données et autres éléments qu’il remet au Prestataire et demeure responsable de leur
            contenu et de leur utilisation, sous réserve des obligations légales propres au
            Prestataire.
          </P>

          <H2>11. Maintenance Sérénité</H2>
          <P>
            L’abonnement Maintenance Sérénité est facturé 59 € par mois, mensuellement à l’avance,
            sans engagement de durée minimale. Il comprend jusqu’à une heure de petites modifications
            par mois; le temps non utilisé n’est pas reporté. Toute intervention supplémentaire ou
            évolution hors de ce volume fait l’objet d’un devis accepté avant intervention.
          </P>
          <P>
            L’offre comprend les mises à jour de sécurité mensuelles dans la mesure de leur
            compatibilité technique avec le projet, un rapport mensuel d’activité, ainsi qu’une
            première prise en charge sous 48 heures ouvrées. Les incidents critiques sont traités en
            priorité pendant les jours ouvrés, sans garantie de disponibilité ni d’intervention
            24 h/24. Ce délai est un délai de première réponse, non une garantie de résolution.
          </P>
          <P>
            Les sauvegardes ne sont pas incluses. L’hébergement, le nom de domaine, les licences et
            services tiers sont facturés séparément uniquement après information et accord du
            Client. Toute mise à jour ou intervention dépendant d’un service tiers reste soumise à
            sa disponibilité et à sa compatibilité technique.
          </P>
          <P>
            Le Client peut résilier l’abonnement à tout moment par e-mail, sans frais. La résiliation
            prend effet à la fin de la période déjà payée; aucune nouvelle période n’est facturée
            après cette date. Les éléments de réversibilité sont remis dans les conditions de
            l’article 12.
          </P>

          <H2>12. Réversibilité</H2>
          <P>
            À la fin de la prestation ou de l’abonnement, le Prestataire remet au Client, sur demande,
            les fichiers, sources, accès et documentation technique existants qui appartiennent au
            Client ou sont nécessaires à la continuité de son projet, sous réserve des droits de
            tiers, des licences applicables et du paiement des sommes non contestées dues. Une
            migration, une adaptation à un nouvel hébergeur ou une assistance supplémentaire n’est
            pas comprise et fait l’objet d’un devis accepté. Les identifiants sont transmis par un
            moyen adapté et ne sont pas reproduits dans des documents publics.
          </P>

          <H2>13. Données personnelles</H2>
          <P>
            Chaque partie respecte les règles applicables à la protection des données personnelles.
            Les traitements effectués par GregoDev pour gérer les demandes, devis et relations
            contractuelles sont décrits dans la{" "}
            <Link
              href="/confidentialite"
              className="text-accent underline underline-offset-2 hover:text-accent-light"
            >
              Politique de confidentialité
            </Link>{" "}
            du site.
          </P>
          <P>
            Lorsque, pour réaliser un projet, le Prestataire traite des données personnelles pour le
            compte du Client, celui-ci agit en principe comme responsable du traitement et le
            Prestataire comme sous-traitant, dans la mesure où les rôles réels le justifient. Les
            parties concluent avant le traitement une annexe conforme à l’article 28 du RGPD
            précisant notamment les instructions, les données concernées, la durée, la sécurité, les
            sous-traitants ultérieurs et le sort des données en fin de prestation.
          </P>

          <H2>14. Résiliation et annulation</H2>
          <P>
            Les règles de rétractation de l’article 5 prévalent lorsqu’elles s’appliquent. En dehors
            de ce droit, toute demande d’annulation ou de résiliation est adressée par écrit. Les
            parties établissent un décompte des prestations effectivement réalisées au jour de la
            fin du contrat et des frais externes préalablement approuvés et effectivement engagés.
            Les sommes déjà versées sont imputées sur ce décompte; tout trop-perçu est restitué et
            toute somme restant due est justifiée. L’acompte n’est pas automatiquement conservé et
            ne constitue ni des arrhes ni une indemnité forfaitaire de résiliation.
          </P>
          <P>
            En cas de manquement contractuel, la partie concernée met l’autre en demeure de remédier
            au manquement dans un délai raisonnable, sauf urgence ou disposition légale contraire.
            À défaut de régularisation, le contrat peut être résilié dans les conditions prévues par
            la loi et le devis accepté, avec établissement du décompte ci-dessus.
          </P>

          <H2>15. Responsabilité</H2>
          <P>
            Chaque partie répond des dommages directs dont elle est responsable dans les conditions
            du droit applicable. Aucune stipulation des présentes CGV n’exclut ou ne limite une
            responsabilité lorsque la loi l’interdit, ni les droits impératifs du Client consommateur.
            Le Prestataire n’est pas responsable des défauts ou interruptions imputables à des
            services tiers ou à des éléments placés sous le contrôle du Client, sauf dans la mesure
            où sa propre faute est établie.
          </P>
          <P>
            Le Prestataire et le Client peuvent être libérés de leurs obligations lorsqu’un
            événement de force majeure répond aux conditions de l’article 1218 du Code civil. La
            partie qui l’invoque en informe l’autre dès que possible. Les obligations affectées sont
            suspendues pendant la durée de l’événement; si l’empêchement devient définitif ou se
            prolonge dans les conditions prévues par la loi, le contrat prend fin pour la partie
            concernée et les prestations non réalisées font l’objet d’un décompte.
          </P>

          <H2>16. Réclamations et médiation de la consommation</H2>
          <P>
            Toute réclamation peut être adressée en premier lieu à GregoDev à{" "}
            <a
              href="mailto:contact@gregodev.com"
              className="text-accent underline underline-offset-2 hover:text-accent-light"
            >
              contact@gregodev.com
            </a>
            . Le Client consommateur doit avoir tenté au préalable de résoudre le différend
            directement avec le Prestataire avant de saisir le médiateur compétent, dans les
            conditions applicables.
          </P>
          <aside className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm leading-relaxed text-foreground/80">
            <strong>À compléter avant publication :</strong> médiateur de la consommation auquel
            GregoDev a effectivement adhéré, adresse postale, site internet et modalités de saisine.
            La mention de MEDICYS présente dans l’ancienne version ne doit être conservée qu’après
            confirmation de l’adhésion et de sa compétence pour cette activité.
          </aside>
          <P>
            La plateforme européenne de règlement en ligne des litiges n’est plus disponible et
            n’est pas mentionnée dans le présent projet.
          </P>

          <H2>17. Droit applicable et règlement des litiges</H2>
          <P>
            Les présentes CGV sont régies par le droit français, sous réserve des dispositions
            impératives applicables. Pour un Client consommateur, les règles légales de compétence
            territoriale s’appliquent; aucune clause ne lui impose exclusivement les tribunaux de
            Bordeaux. Pour un Client professionnel, les juridictions compétentes sont déterminées
            par les règles de droit commun. Toute clause attributive de compétence ne peut être
            invoquée que lorsqu’elle est valable, notamment au regard de l’article 48 du Code de
            procédure civile.
          </P>

          <H2>18. Validation avant publication</H2>
          <ul className="mb-5 ml-1 space-y-2">
            <Li>Confirmer l’adresse professionnelle complète et son code postal avant de la reprendre dans les CGV et les mentions légales.</Li>
            <Li>Confirmer l’adhésion à un médiateur, puis insérer ses coordonnées exactes.</Li>
            <Li>Confirmer que la franchise en base de TVA est toujours applicable à la date de publication.</Li>
            <Li>Confirmer le point de départ du support additionnel de trois mois pour le Sur-mesure; le présent projet retient la livraison finale à défaut de stipulation contraire au devis.</Li>
            <Li>Faire relire les clauses de rétractation, propriété intellectuelle, responsabilité et résiliation par un professionnel du droit avant publication.</Li>
          </ul>

          <P>
            Pour toute question relative à ces CGV, le Client peut écrire à{" "}
            <a
              href="mailto:contact@gregodev.com"
              className="text-accent underline underline-offset-2 hover:text-accent-light"
            >
              contact@gregodev.com
            </a>
            .
          </P>
        </article>
      </main>
      <Footer />
    </>
  );
}
