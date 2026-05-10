export const profile = {
  name: "Deeplaxmi Lambture",
  initials: "DL",
  role: "Data Engineer",
  subRole: "Analytics Engineering · Lakehouse Architecture",
  location: "Detroit, Michigan",
  email: "lambturedeeplaxmip@gmail.com",
  phone: "+1 (313) 289-2976",
  tagline:
    "I build the pipelines that quietly run the business — the ones nobody pages at 3 AM.",
  bio: [
    "Data engineer with five years shipping production lakehouse systems on Azure across real estate, banking, and financial services. I take messy upstream sources — REST APIs, on-prem SQL, semi-structured JSON — and turn them into curated fact and dimension tables that BI teams can actually trust.",
    "Most of my work lives at the boundary where data engineering meets analytics engineering: ELT in ADF and Databricks, dimensional modeling in Azure SQL, and the operational discipline (validation, reconciliation, runbooks) that keeps dashboards honest. I care about SLAs, observability, and clean source-to-target documentation more than chasing new tools.",
  ],
  status: {
    label: "Open to senior data engineering roles",
    available: true,
  },
  socials: {
    github: "https://github.com/deeplaxmi",
    linkedin: "https://linkedin.com/in/deeplaxmi-lambture",
    email: "mailto:lambturedeeplaxmip@gmail.com",
  },
};

export const metrics = [
  { value: "1TB+", label: "migrated to Azure Lake" },
  { value: "1M+", label: "records / pipeline run" },
  { value: "99.8%", label: "data accuracy at cutover" },
  { value: "50%", label: "batch runtime reduction" },
];

export const featuredProjects = [
  {
    id: "01",
    code: "MKT-LAKEHOUSE",
    title: "Marketplace Lakehouse Migration",
    subtitle: "1TB on-prem → Azure Data Lake, zero downtime",
    domain: "Real Estate · Production",
    summary:
      "Moved a decade of property, lease, work-order, and CRM data off legacy SQL Server onto a Synapse-style lakehouse without breaking a single executive dashboard during cutover.",
    problem:
      "Legacy on-prem warehouse couldn't keep up with portfolio growth. Reports were stale by 24 hours, and reconciling property economics against CRM took analysts most of a Monday.",
    approach: [
      "Designed bronze → silver → gold layers in ADLS + Azure SQL with watermark-driven incremental loads",
      "Wrote PySpark notebooks in Databricks to flatten nested JSON from REST APIs into relational fact tables",
      "Built a parallel-run reconciliation harness comparing every legacy KPI against the new model row-by-row",
      "Cut over in stages with automatic rollback gates triggered by row-count and checksum drift",
    ],
    impact: [
      "99.8% row-level parity verified across 1TB of historical data",
      "Reporting freshness dropped from 24h → 90 minutes",
      "30% fewer cross-dashboard discrepancies post-cutover",
    ],
    stack: ["Azure Data Factory", "Databricks", "PySpark", "Azure SQL", "ADLS Gen2", "T-SQL"],
    accent: "signal",
  },
  {
    id: "02",
    code: "KPI-FABRIC",
    title: "Curated KPI Layer for Investor Reporting",
    subtitle: "One source of truth, 30% fewer dashboard arguments",
    domain: "Analytics Engineering · Power BI",
    summary:
      "Built the curated semantic layer behind investor and underwriting dashboards — fact and dimension models with standardized business logic so finance, marketing, and ops finally agreed on what 'occupancy' means.",
    problem:
      "Three teams, three definitions of the same metric. Dashboards disagreed by 8–12% and trust eroded every quarterly review.",
    approach: [
      "Ran KPI definition workshops with finance, marketing, and asset management to lock metric logic",
      "Modeled fact_lease_event, fact_work_order, dim_property, dim_unit with conformed dimensions",
      "Encoded business logic once in SQL views with full source-to-target documentation",
      "Wired Power BI and Zoho Analytics to the same gold layer — no more dashboard-specific transformations",
    ],
    impact: [
      "Eliminated 30% of cross-report discrepancies in the first quarter",
      "Cut analyst metric-prep time from hours to minutes",
      "Enabled A/B funnel reporting that surfaced underperforming marketing spend",
    ],
    stack: ["Azure SQL", "T-SQL", "Power BI", "Zoho Analytics", "dbt patterns"],
    accent: "warn",
  },
  {
    id: "03",
    code: "DQ-GUARDRAILS",
    title: "Data Quality & Reconciliation Framework",
    subtitle: "Catch the bad rows before the CFO does",
    domain: "Reliability · SLA",
    summary:
      "Built a reusable data-quality framework: completeness, key integrity, deduplication, and reconciliation checks running on every load, with automated alerts and audit logs.",
    problem:
      "Pipelines were silently dropping or duplicating rows. Issues surfaced in board decks, not in monitoring.",
    approach: [
      "Defined a contract per dataset: row-count tolerance, null thresholds, primary-key uniqueness, referential integrity",
      "Implemented checks as PySpark + SQL assertions wrapped around every transformation step",
      "Persisted audit logs (rows in, rows out, rejects, run duration) to a queryable monitoring table",
      "Hooked failures into ADF alerting and a triage runbook with documented RCAs",
    ],
    impact: [
      "40% reduction in manual reconciliation effort",
      "40% faster mean-time-to-resolution on pipeline incidents",
      "Caught and quarantined 6+ upstream schema drifts before they hit production dashboards",
    ],
    stack: ["PySpark", "SQL", "Azure Data Factory", "Azure Monitor"],
    accent: "signal",
  },
];

export const experience = [
  {
    company: "Marketplace Homes",
    location: "Michigan, USA",
    role: "Data Engineer / Analytics Engineer",
    period: "Jun 2024 — Present",
    highlights: [
      "Own staging and curated SQL layers integrating property, lease, work-order, vendor, and CRM data into one enterprise reporting model",
      "Architected ELT pipelines ingesting 1M+ records per run from internal systems and REST APIs across underwriting, leasing, and portfolio monitoring",
      "Migrated 1TB+ of historical data to Azure Data Lake with incremental loads and validation, achieving 99.8% accuracy at cutover",
      "Optimized high-volume SQL transformations via index tuning and predicate pushdown — 35% faster dashboard refresh",
      "Automated pipeline monitoring and failure tracking, reducing incident resolution time by 40%",
    ],
    stack: ["Azure SQL", "ADF", "ADLS", "Databricks", "PySpark", "T-SQL", "Power BI", "Zoho Analytics"],
  },
  {
    company: "Oracle Financial Services Software (OFSS)",
    location: "India",
    role: "Data Engineer / Data Integration Developer",
    period: "Oct 2020 — Jun 2023",
    highlights: [
      "Engineered SQL transformation workflows for enterprise banking platforms processing high-volume regulatory and operational data",
      "Cut batch processing runtime by up to 50% via execution-plan analysis, indexing strategy, and stored-procedure refactoring",
      "Built reconciliation and validation frameworks detecting mismatches, duplicates, and integrity violations across financial reporting",
      "Translated business requirements into S2T mappings and transformation logic; owned documentation across the SDLC",
      "Supported production releases with RCA and long-term fix documentation",
    ],
    stack: ["SQL", "PL/SQL", "ETL", "Production Support", "Financial Services"],
  },
];

export const skills = {
  "Cloud & Lakehouse": [
    "Azure Data Factory",
    "Azure SQL",
    "ADLS Gen2",
    "Azure Databricks",
    "Synapse-style architecture",
  ],
  "Pipelines & Modeling": [
    "ETL / ELT",
    "Incremental loads & watermarks",
    "Backfills & reprocessing",
    "Source-to-target mapping",
    "Fact & dimension modeling",
    "SCD patterns",
    "dbt (working knowledge)",
  ],
  "Processing & Languages": [
    "PySpark",
    "Spark SQL",
    "Python",
    "T-SQL",
    "PL/SQL",
    "JSON / YAML parsing",
    "Shell",
  ],
  "Reliability & Ops": [
    "Data quality contracts",
    "Reconciliation frameworks",
    "Audit logging",
    "Incident RCA",
    "Runbooks & SLAs",
    "CI/CD with Azure DevOps",
  ],
  "BI & Delivery": [
    "Power BI",
    "Zoho Analytics",
    "KPI definition",
    "Funnel & cohort analysis",
    "Stakeholder partnership",
  ],
};

export const education = [
  {
    degree: "M.S. Information Systems and Technology",
    school: "University of Michigan, Dearborn",
    year: "2025",
  },
  {
    degree: "B.Tech. Information Technology",
    school: "University of Mumbai",
    year: "2020",
  },
];

export const philosophy = [
  {
    n: "01",
    title: "Pipelines are products.",
    body: "Every dataset has consumers, SLAs, and a contract. Treat them like that and reliability becomes a feature, not a fire drill.",
  },
  {
    n: "02",
    title: "Validation before optimization.",
    body: "A fast pipeline that ships wrong numbers is worse than a slow one that ships right numbers. Reconciliation is non-negotiable.",
  },
  {
    n: "03",
    title: "Document the why, not just the how.",
    body: "Source-to-target mappings explain the mechanics. Comments in the SQL explain the business reason — that's what survives the next engineer.",
  },
];
