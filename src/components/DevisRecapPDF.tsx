// Imported ONLY via dynamic import() inside event handlers — never at module level.

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { EXTERNAL_COSTS_NOTE, MAINTENANCE_ADDITIONAL, MAINTENANCE_BACKUPS, MAINTENANCE_COMPATIBILITY, MAINTENANCE_CRITICAL_SUPPORT, MAINTENANCE_HOSTING, MAINTENANCE_INCLUDED, MAINTENANCE_RESPONSE } from "@/lib/maintenance";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface DevisRecapProps {
  quoteNumber: string;
  emissionDate: string;
  name: string;
  email: string;
  address: string;
  packId: string;
  packLabel: string;
  packPrice: string;
  timeline: string;
  withMaintenance: boolean;
}

// ─── Static provider data ─────────────────────────────────────────────────────

const MAINTENANCE_TERMS = "L’abonnement Maintenance Sérénité est facturé 59 € par mois, mensuellement à l’avance. Il commence à la livraison effective du projet, sans durée minimale. Il peut être résilié à tout moment par e-mail, sans frais. La résiliation prend effet à la fin de la période déjà payée ; aucune nouvelle période n’est facturée après cette date.";

const PROVIDER = {
  name: "Grégoire Pelizzardi",
  brand: "GregoDev",
  status: "Entrepreneur Individuel",
  address: "108 B Cours Saint Louis, Bâtiment G1",
  city: "33000 Bordeaux",
  siret: "989 527 809 00010",
  email: "contact@gregodev.com",
  web: "gregodev.com",
};

// ─── Pack service catalogue ───────────────────────────────────────────────────

const PACK_DATA: Record<string, {
  title: string;
  features: string[];
  price: number | null;
  display: string;
  unit: string;
  delay: string;
}> = {
  starter: {
    title: "Développement site vitrine — Pack Starter",
    features: [
      "Site vitrine de 1 à 3 pages (landing page possible dans cette limite)",
      "Design responsive",
      "SEO de base",
      "Formulaire de contact",
      "Mise en ligne",
    ],
    price: 490,
    display: "490,00",
    unit: "€",
    delay: "Délai indicatif : 7 jours ouvrés.",
  },
  "vitrine-pro": {
    title: "Développement site vitrine — Pack Vitrine Pro",
    features: [
      "Site vitrine de 5 à 8 pages",
      "Design responsive et animations",
      "SEO avancé",
      "Formulaire de contact avancé",
      "Google Analytics",
      "Blog et articles (nombre, rédaction et intégration définis dans le périmètre du projet)",
      "Mise en ligne",
    ],
    price: 1500,
    display: "1 500,00",
    unit: "€",
    delay: "Délai indicatif : 2 à 3 semaines.",
  },
  "sur-mesure": {
    title: "Création ou refonte de site web sur mesure",
    features: [
      "Création ou refonte d’un site web avec un périmètre défini ensemble",
      "Design responsive",
      "Optimisation technique et référencement adaptés au projet",
      "Fonctionnalités précisées dans le devis accepté",
    ],
    price: null,
    display: "À partir de 2 000,00",
    unit: "€",
    delay: "Délai indicatif : généralement 4 à 8 semaines.",
  },
  "application-web": {
    title: "Projet d’application web ou SaaS",
    features: [
      "À partir de 2 500 €",
      "Tarif définitif selon les fonctionnalités, la complexité, les intégrations et le périmètre",
      "Périmètre défini après étude ; les projets plus importants font l’objet d’un devis personnalisé",
    ],
    price: null,
    display: "À partir de 2 500,00",
    unit: "€",
    delay: "",
  },
  automation: {
    title: "Projet d’automatisation ou d’intégration IA",
    features: [
      "À partir de 900 €",
      "Automatisation des tâches répétitives et du traitement de formulaires ou de données",
      "Workflows entre outils professionnels et connexion de services ou d’API",
      "Intégration de fonctionnalités IA dans les processus métier",
      "Tarif final selon la complexité, le nombre d’intégrations et le périmètre défini après étude",
    ],
    price: null,
    display: "À partir de 900,00",
    unit: "€",
    delay: "",
  },
  maintenance: {
    title: 'Abonnement maintenance "Sérénité"',
    features: [
      MAINTENANCE_HOSTING,
      "Mises à jour de sécurité mensuelles",
      MAINTENANCE_INCLUDED,
      MAINTENANCE_ADDITIONAL,
      MAINTENANCE_RESPONSE,
      MAINTENANCE_CRITICAL_SUPPORT,
      MAINTENANCE_BACKUPS,
      MAINTENANCE_COMPATIBILITY,
      "Rapport mensuel d'activité",
    ],
    price: 59,
    display: "59",
    unit: "€/mois",
    delay: "Abonnement mensuel — sans délai de livraison, sans engagement",
  },
};

const MAINTENANCE_ADDON = {
  title: 'Abonnement maintenance "Sérénité" (mensuel)',
  features: [
      MAINTENANCE_HOSTING,
    "Mises à jour de sécurité mensuelles",
    MAINTENANCE_INCLUDED,
    MAINTENANCE_ADDITIONAL,
    MAINTENANCE_RESPONSE,
    MAINTENANCE_CRITICAL_SUPPORT,
    MAINTENANCE_BACKUPS,
    MAINTENANCE_COMPATIBILITY,
    "Rapport mensuel d'activité",
  ],
  price: 59,
  display: "59",
  unit: "€/mois",
};

// ─── Colors ───────────────────────────────────────────────────────────────────

const C = {
  // Brand accent — used in the "Dev" wordmark and estimated amount
  accent: "#00D2FF",
  // Dark background used for the estimated amount row
  totalBg: "#0F0F1A",
  // Black/white document palette
  ink: "#111111",
  inkMid: "#444444",
  inkLight: "#777777",
  border: "#CCCCCC",
  white: "#FFFFFF",
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  page: {
    backgroundColor: C.white,
    fontFamily: "Helvetica",
    paddingBottom: 62,
    fontSize: 9,
  },

  // ── Structure
  topBar: { height: 4, backgroundColor: C.ink },

  header: {
    flexDirection: "row",
    paddingHorizontal: 36,
    paddingTop: 22,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    gap: 20,
  },
  headerHalf: { flex: 1 },

  // Provider block
  providerBrand: { fontSize: 18, fontFamily: "Helvetica-Bold", color: C.ink },
  providerLine: { fontSize: 8, color: C.inkMid, marginTop: 2 },
  providerBold: { fontFamily: "Helvetica-Bold", color: C.ink },

  // Client block
  clientLabel: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: C.inkMid,
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  clientName: { fontSize: 10, fontFamily: "Helvetica-Bold", color: C.ink, marginBottom: 2 },
  clientLine: { fontSize: 8, color: C.inkMid, marginBottom: 1 },

  // ── Quote metadata bar
  metaBar: {
    flexDirection: "row",
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingHorizontal: 36,
    paddingVertical: 9,
    gap: 32,
  },
  metaItem: {},
  metaKey: { fontSize: 7, fontFamily: "Helvetica-Bold", color: C.inkMid, letterSpacing: 1.2, marginBottom: 2 },
  metaVal: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.ink },

  // ── Body
  body: { paddingHorizontal: 36, paddingTop: 18 },

  // ── Table
  tableHeader: {
    flexDirection: "row",
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
    borderBottomWidth: 2,
    borderBottomColor: C.ink,
    paddingVertical: 7,
    paddingHorizontal: 10,
    marginBottom: 2,
  },
  tableHeaderDesig: { flex: 1, fontSize: 7, fontFamily: "Helvetica-Bold", color: C.ink, letterSpacing: 1 },
  tableHeaderPrice: { width: 90, textAlign: "right", fontSize: 7, fontFamily: "Helvetica-Bold", color: C.ink, letterSpacing: 1 },

  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  tableRowAlt: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    paddingVertical: 9,
    paddingHorizontal: 10,
  },
  tableDesig: { flex: 1 },
  tableTitle: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.ink, marginBottom: 4 },
  tableFeature: { fontSize: 7.5, color: C.inkMid, marginBottom: 2, paddingLeft: 8 },
  tablePrice: {
    width: 90,
    textAlign: "right",
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: C.ink,
    paddingTop: 1,
  },
  tablePriceUnit: { fontSize: 7, color: C.inkMid, marginTop: 3, textAlign: "right" },

  // ── Totals
  totals: {
    marginTop: 10,
    borderWidth: 1,
    borderColor: C.border,
    overflow: "hidden",
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  totalRowLast: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  totalKey: { fontSize: 8.5, color: C.inkMid },
  totalVal: { fontSize: 8.5, fontFamily: "Helvetica-Bold", color: C.ink },
  tvaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  tvaKey: { fontSize: 8, color: C.inkMid, fontFamily: "Helvetica-Oblique" },
  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: C.totalBg,
  },
  grandTotalKey: { fontSize: 9, fontFamily: "Helvetica-Bold", color: C.white },
  grandTotalVal: { fontSize: 14, fontFamily: "Helvetica-Bold", color: C.accent },

  // ── Conditions
  conditions: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10,
  },
  conditionBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: C.border,
    padding: 10,
  },
  conditionTitle: {
    fontSize: 7,
    fontFamily: "Helvetica-Bold",
    color: C.inkMid,
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  conditionText: { fontSize: 8, color: C.ink, lineHeight: 1.5 },

  // ── Footer
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: C.border,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: C.white,
  },
  footerLeft: { fontSize: 7, color: C.inkLight },
  footerRight: { fontSize: 7, fontFamily: "Helvetica-Bold", color: C.inkMid },
});

// ─── Component ────────────────────────────────────────────────────────────────

export function DevisRecapPDF({
  quoteNumber,
  emissionDate,
  name,
  email,
  address,
  packId,
  withMaintenance,
  timeline,
}: DevisRecapProps) {
  const pack = PACK_DATA[packId] ?? PACK_DATA["sur-mesure"];
  const isMaintenance = packId === "maintenance";
  const isCustomProject = packId === "application-web" || packId === "automation";
  const hasAddon = withMaintenance && !isMaintenance;

  let totalAmount = "";
  if (isCustomProject) {
    totalAmount = `${pack.display} ${pack.unit}`.trim();
  } else if (packId === "sur-mesure") {
    totalAmount = "À partir de 2 000,00 €";
  } else if (!isMaintenance) {
    const base = pack.price ?? 0;
    const baseDisplay = base.toLocaleString("fr-FR", { minimumFractionDigits: 2 });
    totalAmount = `${baseDisplay} €`;
  }

  const paymentConditions = isMaintenance
    ? MAINTENANCE_TERMS
    : "Acompte de 30 % à la commande.\nSolde de 70 % après vérification en préproduction et correction des anomalies signalées relevant du périmètre convenu, avant remise des livrables finaux et mise en ligne.\nPaiement par Stripe ou virement bancaire.";

  return (
    <Document
      title={name ? `${quoteNumber} — Estimation GregoDev pour ${name}` : `${quoteNumber} — Récapitulatif de devis GregoDev`}
      author={PROVIDER.name}
      subject="Estimation indicative non contractuelle de prestations informatiques"
    >
      <Page size="A4" style={s.page}>

        {/* ── Top bar */}
        <View style={s.topBar} />

        {/* ── Header: prestataire + client */}
        <View style={s.header}>
          {/* Prestataire */}
          <View style={s.headerHalf}>
            <Text style={{ fontSize: 18, fontFamily: "Helvetica-Bold", color: C.ink, marginBottom: 8 }}>
              GregoDev
            </Text>
            <Text style={s.providerLine}><Text style={s.providerBold}>{PROVIDER.name}</Text> — {PROVIDER.status}</Text>
            <Text style={s.providerLine}>{PROVIDER.address}</Text>
            <Text style={s.providerLine}>{PROVIDER.city}</Text>
            <Text style={[s.providerLine, { marginTop: 5 }]}>SIRET : <Text style={s.providerBold}>{PROVIDER.siret}</Text></Text>
            <Text style={[s.providerLine, { marginTop: 5 }]}>{PROVIDER.email} · {PROVIDER.web}</Text>
          </View>

          {/* Recipient details or generic simulation recap */}
          <View style={s.headerHalf}>
            {name || email || address ? (
              <>
                <Text style={s.clientLabel}>ESTIMATION PRÉPARÉE POUR</Text>
                {name ? <Text style={s.clientName}>{name}</Text> : null}
                {email ? <Text style={s.clientLine}>{email}</Text> : null}
                {address ? <Text style={[s.clientLine, { marginTop: 4 }]}>{address}</Text> : null}
              </>
            ) : (
              <>
                <Text style={s.clientLabel}>RÉCAPITULATIF DU PROJET</Text>
                <Text style={s.clientName}>Simulation GregoDev</Text>
                <Text style={s.clientLine}>Document sans données personnelles</Text>
              </>
            )}
          </View>
        </View>

        {/* ── Metadata bar */}
        <View style={s.metaBar}>
          <View style={s.metaItem}>
            <Text style={s.metaKey}>RÉFÉRENCE ESTIMATION</Text>
            <Text style={s.metaVal}>{quoteNumber}</Text>
          </View>
          <View style={s.metaItem}>
            <Text style={s.metaKey}>DATE D&apos;ÉMISSION</Text>
            <Text style={s.metaVal}>{emissionDate}</Text>
          </View>
          <View style={s.metaItem}>
            <Text style={s.metaKey}>ESTIMATION</Text>
            <Text style={s.metaVal}>Non contractuelle</Text>
          </View>
          {timeline ? (
            <View style={s.metaItem}>
              <Text style={s.metaKey}>PRÉFÉRENCE DE PLANNING</Text>
              <Text style={s.metaVal}>{timeline}</Text>
            </View>
          ) : null}
        </View>

        {/* ── Body */}
        <View style={s.body}>

          {/* Table */}
          <View style={s.tableHeader}>
            <Text style={s.tableHeaderDesig}>DÉSIGNATION DE LA PRESTATION</Text>
            <Text style={s.tableHeaderPrice}>MONTANT</Text>
          </View>

          {/* Main pack row */}
          <View style={s.tableRow}>
            <View style={s.tableDesig}>
              <Text style={s.tableTitle}>{pack.title}</Text>
              {pack.features.map((f, i) => (
                <Text key={i} style={s.tableFeature}>• {f}</Text>
              ))}
            </View>
            <View>
              <Text style={s.tablePrice}>{pack.display}</Text>
              {pack.unit ? <Text style={s.tablePriceUnit}>{pack.unit}</Text> : null}
            </View>
          </View>

          {/* Maintenance addon row */}
          {hasAddon && (
            <View style={s.tableRowAlt}>
              <View style={s.tableDesig}>
                <Text style={s.tableTitle}>{MAINTENANCE_ADDON.title}</Text>
                {MAINTENANCE_ADDON.features.map((f, i) => (
                  <Text key={i} style={s.tableFeature}>• {f}</Text>
                ))}
                <Text style={[s.tableFeature, { marginTop: 3, fontFamily: "Helvetica-Oblique" }]}>
                  {MAINTENANCE_TERMS}
                </Text>

              </View>
              <View>
                <Text style={s.tablePrice}>{MAINTENANCE_ADDON.display}</Text>
                <Text style={s.tablePriceUnit}>{MAINTENANCE_ADDON.unit}</Text>
              </View>
            </View>
          )}

          {/* Totals */}
          <View style={s.totals}>
            {isMaintenance ? (
              <View style={s.totalRow}>
                <Text style={s.totalKey}>Tarif mensuel</Text>
                <Text style={s.totalVal}>59 €/mois</Text>
              </View>
            ) : (
              <View style={s.grandTotalRow}>
                <Text style={s.grandTotalKey}>{isCustomProject ? "ESTIMATION INDICATIVE" : hasAddon ? "MONTANT ESTIMÉ (HORS MAINTENANCE)" : "MONTANT ESTIMÉ"}</Text>
                <Text style={s.grandTotalVal}>{totalAmount}</Text>
              </View>
            )}
            <View style={s.tvaRow}>
              <Text style={s.tvaKey}>TVA non applicable, article 293 B du CGI, sous réserve de l’éligibilité effective de l’activité.</Text>
            </View>
          </View>

          {/* Conditions */}
          <View style={s.conditions}>
            <View style={s.conditionBox}>
              <Text style={s.conditionTitle}>CONDITIONS DE PAIEMENT</Text>
              <Text style={s.conditionText}>{paymentConditions}</Text>
            </View>
            <View style={s.conditionBox}>
              <Text style={s.conditionTitle}>DÉLAI DE RÉALISATION ESTIMÉ</Text>
              <Text style={s.conditionText}>{pack.delay || "Calendrier défini après étude du projet."}</Text>
              {!isMaintenance ? (
                <Text style={[s.conditionText, { marginTop: 4, fontFamily: "Helvetica-Oblique", color: C.inkLight }]}>
                  Le délai définitif sera confirmé dans le devis après cadrage du projet et réception des éléments nécessaires.
                </Text>
              ) : null}
            </View>
          </View>

          <View style={{ marginTop: 12, padding: 10, borderWidth: 1, borderColor: C.border }}>
            <Text style={[s.conditionText, { fontFamily: "Helvetica-Bold" }]}>ESTIMATION INDICATIVE NON CONTRACTUELLE</Text>
            <Text style={[s.conditionText, { marginTop: 4 }]}>Le devis personnalisé précisant le périmètre du projet est gratuit et sans engagement.</Text>
            <Text style={[s.conditionText, { marginTop: 4 }]}>{EXTERNAL_COSTS_NOTE}</Text>
          </View>

        </View>

        {/* ── Footer */}
        <View style={s.footer} fixed>
          <Text style={s.footerLeft}>
            {PROVIDER.name} — {PROVIDER.status} — SIRET {PROVIDER.siret} — Estimation indicative non contractuelle
          </Text>
          <Text style={s.footerRight}>{PROVIDER.web}</Text>
        </View>

      </Page>
    </Document>
  );
}
