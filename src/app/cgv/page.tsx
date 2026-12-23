import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ChevronLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Conditions Générales de Vente",
  description:
    "Conditions Générales de Vente de GregoDev pour les prestations de création, développement et maintenance de sites internet et d’applications web.",
  alternates: { canonical: "https://www.gregodev.com/cgv" },
  openGraph: {
    title: "Conditions Générales de Vente · GregoDev",
    description:
      "Conditions Générales de Vente de GregoDev pour les prestations de création, développement et maintenance de sites internet et d’applications web.",
    url: "https://www.gregodev.com/cgv",
    siteName: "GregoDev",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Conditions Générales de Vente · GregoDev",
    description:
      "Conditions Générales de Vente de GregoDev pour les prestations de création, développement et maintenance de sites internet et d’applications web.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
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
          <p className="mb-8 text-sm text-muted">GregoDev — Grégoire Pelizzardi, entrepreneur individuel</p>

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
            Sous réserve de l’éligibilité effective de l’activité, la TVA n’est pas applicable
            conformément à l’article 293 B du Code général des impôts. Cette mention est reprise sur
            les devis et factures tant que les conditions légales demeurent réunies.
          </P>

          <H2>3. Prestations, tarifs et frais externes</H2>
          <ul className="mb-4 ml-1 space-y-2">
            <Li><strong>Starter — 490 € :</strong> site vitrine de 1 à 3 pages, design responsive, SEO de base, formulaire de contact et mise en ligne.</Li>
            <Li><strong>Vitrine Pro — 1 500 € :</strong> site vitrine de 5 à 8 pages, design responsive et animations, SEO avancé, formulaire de contact avancé, Google Analytics, blog et articles dont le nombre, la rédaction et l’intégration sont fixés au devis, et mise en ligne.</Li>
            <Li><strong>Site web sur mesure — à partir de 2 000 € :</strong> création ou refonte d’un site web selon le périmètre défini au devis accepté.</Li>
            <Li><strong>Application web et SaaS — à partir de 2 500 € :</strong> le tarif définitif dépend des fonctionnalités, de la complexité, des intégrations et du périmètre du projet. Les projets plus importants sont précisés dans un devis personnalisé.</Li>
            <Li><strong>Automatisation et intégration IA — à partir de 900 € :</strong> le tarif dépend du nombre d’automatisations, des outils à connecter et de la complexité du besoin. Les projets plus importants sont précisés dans un devis personnalisé.</Li>
            <Li><strong>Maintenance Sérénité — 59 €/mois :</strong> prestations et limites décrites à l’article 11.</Li>
          </ul>
          <P>
            Les montants présentés comme des prix de départ sont indicatifs : le prix définitif est
            établi selon le périmètre de la prestation et précisé dans le devis accepté. Les tarifs
            des offres de sites web sont ceux indiqués ci-dessus. Sous réserve de l’éligibilité
            effective de l’activité, la TVA n’est pas applicable conformément à l’article 293 B du
            Code général des impôts; cette mention figure sur le devis et la facture tant que les
            conditions légales demeurent réunies.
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
            acceptation de prestations. L’établissement d’un devis est gratuit et sans engagement.
          </P>
          <P>
            Après échange et cadrage, le Prestataire adresse un devis personnalisé décrivant le
            périmètre, les livrables, le prix, le calendrier, les modalités de paiement et, le cas
            échéant, les frais externes. Le devis est valable 30 jours calendaires à compter de sa date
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
            loi s’appliquent; aucune somme non légalement due n’est réclamée.
          </P>
          <P>
            Les règles ci-dessus s’appliquent également aux professionnels uniquement dans les cas
            où la loi leur ouvre ce droit. L’exception de l’article L.221-3 du Code de la consommation
            vise notamment, sous ses conditions cumulatives, certains contrats conclus hors
            établissement, dont l’objet n’entre pas dans l’activité principale du professionnel et
            lorsque celui-ci emploie au plus cinq salariés.
          </P>

          <H2>6. Prix, acompte et paiement</H2>
          <P>
            Pour les prestations ponctuelles, le Client verse un acompte de 30 % à la commande. Le
            solde de 70 % est demandé après la vérification en préproduction et la correction des
            anomalies signalées qui relèvent du périmètre convenu. Le paiement intégral des sommes
            dues au titre du projet est requis avant la mise à disposition des livrables finaux et
            avant la mise en ligne. Un échéancier spécifique peut être prévu pour un projet
            Sur-mesure; il doit figurer au devis accepté et être réglé intégralement avant la remise
            finale des livrables et la mise en ligne.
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
            Les délais de réalisation communiqués par le Prestataire sont donnés à titre indicatif :
          </P>
          <ul className="mb-4 ml-1 space-y-2">
            <Li>Starter : environ 7 jours ouvrés;</Li>
            <Li>Vitrine Pro : environ 2 à 3 semaines;</Li>
            <Li>Sur-mesure : environ 4 à 8 semaines.</Li>
          </ul>
          <P>
            Le calendrier applicable à chaque projet est précisé dans le devis accepté par le Client,
            après définition du périmètre de la prestation et réception des contenus, informations,
            accès et éléments nécessaires à sa réalisation.
          </P>
          <P>
            Le délai de réalisation commence à courir à compter de la réunion de ces conditions,
            notamment après acceptation du devis, réception de l’acompte prévu et transmission des
            éléments nécessaires au démarrage du projet.
          </P>
          <P>
            Le Client s’engage à transmettre des éléments dont il détient les droits, à fournir les
            accès convenus et à répondre aux demandes de validation.
          </P>
          <P>
            Tout retard imputable au Client, notamment en cas de transmission tardive des contenus,
            d’informations ou d’accès nécessaires, ou de retard dans ses validations, peut entraîner
            un décalage du calendrier initial. Le Prestataire en informe le Client et lui précise,
            dans la mesure du possible, les conséquences sur le délai de livraison.
          </P>
          <P>Les corrections correspondant au périmètre initial sont incluses.</P>
          <P>
            Toute demande de modification ou d’ajout de fonctionnalités dépassant le périmètre initial
            du devis peut entraîner une révision du calendrier et faire l’objet d’un devis
            complémentaire ou d’un avenant accepté par les deux parties. Aucune évolution hors
            périmètre n’est engagée sans accord du Client sur son prix et son calendrier.
          </P>
          <P>
            Le Prestataire informe le Client de toute difficulté susceptible d’affecter sensiblement
            le calendrier convenu.
          </P>

          <H2>8. Préproduction, vérification et livraison finale</H2>
          <P>
            Le Prestataire présente, lorsque la nature de la prestation le permet, le projet en
            préproduction ou dans un environnement de démonstration afin que le Client puisse vérifier
            les livrables au regard du périmètre convenu. Cette présentation constitue une étape de
            vérification et non la livraison finale. Le Client dispose d’un délai indicatif de 7 jours
            ouvrés à compter de cette présentation pour signaler par écrit les anomalies ou
            non-conformités constatées.
            Le Prestataire corrige, avant l’appel du solde, les anomalies signalées qui relèvent du
            périmètre convenu.
          </P>
          <P>
            À défaut de réponse à l’issue du délai initial, le Prestataire adresse au Client une
            relance écrite lui accordant un délai supplémentaire de 5 jours ouvrés. Sans réponse à
            l’issue de ce délai, le Prestataire peut suspendre temporairement le projet et en
            informe le Client par écrit. Le calendrier sera réactualisé lors de la reprise du projet.
            Le silence du Client ou l’expiration de l’un de ces délais ne vaut jamais acceptation
            automatique des livrables ni renonciation à ses droits.
          </P>
          <P>
            Après la vérification et, le cas échéant, la correction des anomalies signalées, le
            Prestataire demande le règlement du solde conformément à l’article 6. Après encaissement
            intégral des sommes dues au titre du projet, il met les livrables finaux prévus au devis à
            la disposition du Client et lui adresse un courriel de livraison finale le jour même. La
            date de livraison finale est celle à laquelle l’ensemble des livrables prévus au devis
            est effectivement accessible. Si l’accès à un ou plusieurs livrables est ouvert
            ultérieurement, la date de mise à disposition effective de l’ensemble des livrables est
            retenue.
          </P>
          <P>
            La mise en ligne effective est distincte de la livraison finale. Elle intervient après
            paiement intégral, à la même date ou ultérieurement si des opérations ou accès distincts
            sont nécessaires. La mise en ligne ne modifie pas la date de livraison finale ni le point
            de départ prévu à l’article 9.
          </P>

          <H2>9. Garantie commerciale et support technique</H2>
          <P>
            Toutes les prestations bénéficient d’une garantie commerciale de 30 jours calendaires à
            compter de la date de livraison finale constatée conformément à l’article 8. Elle couvre
            les bugs imputables au développement initial et relevant du périmètre effectivement livré.
            Le Client les signale par e-mail en décrivant le comportement observé et, si possible, les
            étapes permettant de le reproduire. Cette garantie ne couvre pas les nouvelles
            fonctionnalités, évolutions ou modifications hors périmètre, les interventions ou
            modifications de tiers ou du Client, la mauvaise utilisation du projet ou le non-respect
            des consignes communiquées, les défaillances de services tiers ni les incidents dus à un
            environnement non conforme au périmètre convenu.
          </P>
          <P>
            Pour le Sur-mesure, un support technique de trois mois commence à la même date de
            livraison finale que la garantie commerciale. Les deux périodes courent simultanément et
            non successivement. Le support porte sur l’utilisation et l’assistance des fonctionnalités
            livrées. Il n’inclut pas les nouvelles fonctionnalités, évolutions, modifications hors
            périmètre ni demandes supplémentaires, qui nécessitent un devis accepté avant leur
            réalisation.
          </P>
          <P>
            Les garanties légales auxquelles le Client peut prétendre, notamment celles applicables
            aux consommateurs pour les contenus ou services numériques, demeurent intégralement
            applicables et ne sont pas limitées par la garantie commerciale ou le support ci-dessus.
          </P>

          <H2>10. Propriété intellectuelle et éléments tiers</H2>
          <P>
            Sous réserve des droits de tiers et des éléments préexistants, les droits patrimoniaux
            sur les créations spécifiques réalisées pour le Client au titre du projet concerné sont
            transférés après paiement intégral des sommes dues pour ce projet. Le devis ou un écrit
            qui y est annexé identifie les livrables concernés et décrit séparément les droits
              transférés, leur destination, leur territoire, leur durée et les modes d’exploitation
              autorisés, conformément au Code de la propriété intellectuelle. Les modalités de cette
              cession ainsi que sa rémunération sont précisées dans le devis ou dans une annexe écrite
              acceptée par les deux parties. Les droits moraux restent régis par la loi.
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

          <H2>12. Réversibilité et restitution des éléments</H2>
          <P>
            À la fin de la prestation, quelle qu’en soit la cause, le Client peut demander au
            Prestataire la restitution des éléments lui appartenant ou nécessaires à la continuité
            d’exploitation du projet, dans la mesure où ils sont détenus par le Prestataire et peuvent
            être transmis légalement et techniquement.
          </P>
          <P>Cette restitution peut notamment comprendre, selon la nature du projet et les éléments prévus dans le devis :</P>
          <ul className="mb-4 ml-1 space-y-2">
            <Li>
              Les fichiers et livrables réalisés spécifiquement pour le Client et dont les droits lui
              ont été cédés ou dont l’utilisation lui a été accordée;
            </Li>
            <Li>
              Les codes sources et fichiers techniques nécessaires à l’exploitation du projet, dans
              la limite des droits détenus par le Prestataire;
            </Li>
            <Li>Les documents techniques et informations utiles à la compréhension et à la reprise du projet;</Li>
            <Li>
              Les accès et identifiants relatifs aux services appartenant au Client ou souscrits en
              son nom, dans la mesure où leur transmission est autorisée.
            </Li>
          </ul>
          <P>
            Le Prestataire ne restitue pas ses outils internes, méthodes, bibliothèques, composants
            génériques ou éléments préexistants, qui demeurent sa propriété conformément à l’article
            10 des présentes CGV.
          </P>
          <P>
            Les composants et services appartenant à des tiers restent soumis à leurs licences et
            conditions d’utilisation. Leur transfert ou leur réutilisation dépend des droits et
            autorisations accordés par leurs titulaires.
          </P>
          <P>
            La restitution des éléments détenus par le Prestataire est effectuée sur demande du
            Client, dans un délai raisonnable et selon des modalités convenues entre les parties. Les
            identifiants sont transmis par un moyen adapté et ne sont pas reproduits dans des documents
            publics.
          </P>
          <P>
            Les prestations supplémentaires de migration, de transfert vers un autre hébergeur,
            d’adaptation technique ou d’accompagnement à la reprise peuvent faire l’objet d’un devis
            complémentaire accepté préalablement par le Client.
          </P>
          <P>
            La restitution ne peut être refusée pour les seuls éléments appartenant au Client en raison
            d’un différend portant sur des sommes contestées. Les sommes certaines, liquides et
            exigibles éventuellement dues demeurent recouvrables conformément à la réglementation
            applicable.
          </P>
          <P>
            Les données personnelles sont traitées et, le cas échéant, restituées ou supprimées
            conformément aux obligations légales et aux dispositions relatives à la protection des
            données personnelles.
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
