/**
 * js/regulations-data.js — Structured Compliance Hub Data (All 7 Hubs)
 */
const REGULATIONS_DB = {
  "iso-9001": {
    code: "ISO 9001:2015",
    sector: "Manufacturing",
    title: "ISO 9001:2015 Quality Management SOP & FMEA Generator",
    subtitle: "Generate structured 7-step Clause 8.5 operational procedures, RACI matrices, and FMEA RPN logs.",
    clauses: [
      ["Clause 7.5", "Documented Information Control & Revision History"],
      ["Clause 8.5.1", "Control of Production & Service Provision"],
      ["Clause 10.2", "Nonconformity & Corrective Action (CAPA) Protocol"]
    ],
    fmea: ["Calibration drift on critical gauge", "S:8 × O:4 × D:3 = RPN 96 (High)"],
    faqQ: "Does this SOP include ISO 9001 revision control and FMEA?",
    faqA: "Yes. Every draft follows our 7-step SOP Factory Verified template structure with revision blocks, RACI tables, FMEA RPN entries, and verification markers for review by a qualified person before use."
  },
  "fssai-haccp": {
    code: "FSSAI & HACCP",
    sector: "Food & Beverage",
    title: "FSSAI Schedule 4 & HACCP Food Safety SOP Generator",
    subtitle: "Create bilingual kitchen & plant SOPs with Critical Control Point (CCP) temperature limits and hygiene logs.",
    clauses: [
      ["Schedule 4 (Part II)", "Sanitation, Pest Control & Personal Hygiene"],
      ["HACCP Principle 3", "Critical Limits for Cold Storage & Cooking CCPs"],
      ["Traceability Rule", "Batch Recall & Raw Material Receiving Inspection"]
    ],
    fmea: ["Chiller temperature excursion >8°C", "S:9 × O:4 × D:2 = RPN 72 (Critical)"],
    faqQ: "Are operator checklists generated in bilingual format for kitchen staff?",
    faqA: "Yes. Step 5 generates a text-only bilingual shop-floor guide pairing active English with your local language so line operators can follow hygiene and CCP steps clearly."
  },
  "nabh-hospital": {
    code: "NABH & WHO GDP",
    sector: "Healthcare & Hospital",
    title: "NABH Hospital & WHO GDP Cold-Chain SOP Generator",
    subtitle: "Build clinical ward protocols, high-alert medication SOPs, and biomedical waste checklists for NABH review.",
    clauses: [
      ["MOM Chapter", "Management of Medication & LASA Drug Segregation"],
      ["HIC Chapter", "Hospital Infection Control & Biomedical Waste"],
      ["WHO GDP Sec 9", "Cold-Chain Excursion & Warehouse Temperature Mapping"]
    ],
    fmea: ["Vaccine cold-box breach during transit", "S:9 × O:3 × D:3 = RPN 81 (Critical)"],
    faqQ: "Can clinics and pharma distributors customize ward or warehouse parameters?",
    faqA: "Yes. Clicking Generate pre-loads NABH/WHO GDP standards into the 4-step wizard where you enter your exact equipment and shift limits."
  },
  "soc2-iso27001": {
    code: "SOC 2 & ISO 27001",
    sector: "IT & SaaS",
    title: "SOC 2 Type II & ISO 27001 Security SOP Generator",
    subtitle: "Generate structured Access Control, Employee Offboarding, and Incident Response SOPs for SaaS & IT teams.",
    clauses: [
      ["CC6.1 / Annex A.9", "Role-Based Access Control (RBAC) & MFA Enforcement"],
      ["CC6.2 / Annex A.7", "Zero-Hour Employee Offboarding & Token Revocation"],
      ["CC7.3 / Annex A.16", "Security Incident Escalation & Breach Notification"]
    ],
    fmea: ["Orphaned admin API key post-offboarding", "S:9 × O:4 × D:4 = RPN 144 (Critical)"],
    faqQ: "Are these IT policies formatted for SOC 2 and ISO 27001 reviews?",
    faqA: "Yes. Each draft maps controls to trust service criteria with clear RACI ownership, verification markers, and shift checklists."
  },
  "osha-ehs": {
    code: "OSHA & EHS",
    sector: "Manufacturing",
    title: "OSHA & Factory EHS Safety (LOTO & PPE) SOP Generator",
    subtitle: "Produce Lockout/Tagout (LOTO), chemical handling, and machine guarding SOPs with bilingual operator safety steps.",
    clauses: [
      ["29 CFR 1910.147", "Control of Hazardous Energy (Lockout/Tagout)"],
      ["29 CFR 1910.132", "Personal Protective Equipment (PPE) Hazard Assessment"],
      ["EHS Emergency", "Chemical Spill Containment & First-Aid Response"]
    ],
    fmea: ["Stored pneumatic energy release during maintenance", "S:10 × O:3 × D:3 = RPN 90 (Critical)"],
    faqQ: "Does the OSHA SOP include bilingual warnings for factory technicians?",
    faqA: "Yes. Step 5 outputs structured bilingual LOTO and safety instructions pairing active English with your local floor language."
  },
  "internal-sops": {
    code: "Internal SOPs",
    sector: "All Industries",
    title: "Internal Company SOP & Workflow Playbook Generator",
    subtitle: "Standardize employee onboarding, IT support, procurement approvals, and shift handovers into 7-step SOP Factory Verified drafts.",
    clauses: [
      ["HR & Onboarding", "New Hire Day-1 Access, Policy Sign-Off & Role Training"],
      ["Finance & Procurement", "3-Way Invoice Matching, Vendor Onboarding & Expense Approval"],
      ["Operations & Maintenance", "Daily Shift Handover, Preventive Maintenance & Escalation Matrix"]
    ],
    fmea: ["Missed shift handover causing 4-hour production delay", "S:7 × O:5 × D:3 = RPN 105 (High)"],
    faqQ: "Can I generate custom internal SOPs without selecting a formal regulatory standard?",
    faqA: "Yes. Select Custom / Internal SOP in the wizard and describe your exact team workflow to generate a 7-step SOP draft, RACI chart, and bilingual guide."
  },
  "other-compliances": {
    code: "Global Compliances",
    sector: "Multi-Sector",
    title: "Custom Global Compliance SOP Generator (IATF, AS9100, GDPR & More)",
    subtitle: "Build structured documentation for IATF 16949, AS9100, ISO 14001, ISO 45001, BRCGS, GDPR, and regional statutory frameworks.",
    clauses: [
      ["IATF 16949 / AS9100", "PPAP, Control Plans, FMEA & Aerospace/Automotive Traceability"],
      ["ISO 14001 / ISO 45001", "Environmental Aspect-Impact & Occupational Health Risk Controls"],
      ["GDPR / HIPAA / BRCGS", "Data Privacy Breach Protocol, Clinical Privacy & Global Retail Food Safety"]
    ],
    fmea: ["Uncontrolled document revision used during external customer audit", "S:8 × O:3 × D:4 = RPN 96 (High)"],
    faqQ: "How do I generate an SOP for a compliance framework not listed in the main tabs?",
    faqA: "Click Create Your Custom SOP Blueprint, type the exact standard name (such as IATF 16949 or GDPR) in the wizard, and review the mapped placeholders before use."
  }
};
