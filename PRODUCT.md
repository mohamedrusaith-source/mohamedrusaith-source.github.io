# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS, and minimal progressive-enhancement JavaScript (zero framework or bundler bloat), deployed via GitHub Pages on custom domain `rusaith.me`.

## Users

CTOs, engineering leads, solo founders, and DevOps/platform engineers at startups, SaaS teams, and agencies running workloads on AWS, Azure, GCP, and unmanaged Ubuntu/Debian Docker VPS hosts (DigitalOcean, Hetzner, Oracle Cloud) who need an audit-ready cloud and host security posture baseline without granting third-party admin access.

## Product Purpose

Provide a fixed-scope, fixed-price **7-Day Cloud & VPS Security Readiness Sprint** delivered by Mohamed Rusaith (Independent Cloud & VPS Security Engineer) that identifies the top 10 root-cause cloud and VPS misconfigurations, supplies safe `DRY_RUN=true` Bash CLI and Terraform HCL patches, and delivers a compliance-mapped Executive PDF.

## Positioning

**Zero-Persistence Read-Only Execution**: The client's own engineer runs a short read-only command inside their own CloudShell or SSH terminal and exports only the posture findings bundle. There are zero third-party SaaS connectors, zero external IAM roles, and zero persistent admin keys.

## Operating Context

1. Client engineers run Prowler v5 OCSF posture checks (AWS/Azure/GCP) and a read-only Linux/Docker host inspection script in their own environment.
2. Findings are deduplicated by blast radius and internet exposure into a Top 10 Root-Cause Triage (never a raw 1,000-line scanner dump).
3. Remediation is delivered as parameterized `DRY_RUN=true` Bash CLI scripts and Terraform HCL patches with `terraform import` hints matched to the client's real ARNs, buckets, and security groups.
4. Leadership and compliance stakeholders receive a white-labeled Executive PDF mapped to CIS Benchmarks, ISO/IEC 27001:2022, SOC 2, and Sri Lanka PDPA (Act No. 9 of 2022), with optional Day-30 baseline-vs-retest diff verification.

## Capabilities and Constraints

- **Strictly Factual**: Zero fake client logos, zero invented testimonials, and zero unverified marketing metrics.
- **Transparent 3-Tier Pricing**:
  - **Starter — Linux VPS & Docker Audit** ($150 | 3 days): 1–2 Ubuntu/Debian VPS hosts (Docker-UFW iptables bypass, OpenSSH drop-in config drift, wildcard-exposed Postgres/MySQL/MongoDB/Redis sockets) + safe fix script & PDF report.
  - **Standard — 7-Day Cloud & VPS Sprint** ($350 | 7 days): 1 cloud account (AWS/Azure/GCP) + up to 2 VPS hosts, Top 10 root-cause triage, Terraform/CLI fix pack & CIS/ISO/SOC 2/PDPA PDF.
  - **Advanced — Multi-Cloud + Day-30 Retest** ($550 | 7 days): Multi-cloud + VPS sprint, full compliance crosswalk, mutelist setup, Terraform/CLI patches & Day-30 verification diff scan.
- **CTAs & Endpoints**:
  - Primary CTA: Inspect Live Demo Report (`https://demo.rusaith.me`)
  - Secondary CTA: Email `audit@rusaith.me` (`mailto:audit@rusaith.me?subject=Cloud%20%26%20VPS%20Security%20Readiness%20Sprint`)
  - Open-source proof: `https://github.com/mohamedrusaith-source/cloud-misconfiguration-detector`
  - LinkedIn: `https://www.linkedin.com/in/mohamed-rusaith-/`
  - Upwork Project Catalog link placeholder: `#contact` (`id="upwork-cta"`)

## Brand Commitments

- **Consultant Identity**: Mohamed Rusaith — Independent Cloud & VPS Security Engineer.
- **Verified Credentials**:
  - BSc (Hons) Cyber Security & Digital Forensics — Kingston University (UK)
  - Former Cyber Security Analyst Trainee — Aion Cybersecurity (Pvt) Ltd (AWS assessments, ISO 27001 gap analysis, SIEM/EDR, Nessus/Qualys)
  - Fortinet Certified Associate in Cybersecurity (ID: `8786502023MR`, verify at `https://training.fortinet.com/admin/tool/certificate/index.php`)
  - ISO/IEC 27001:2022 Information Security Associate™ — SkillFront (ID: `17513041591287`)
- **Pinned Aesthetic Direction**: Crisp editorial/engineering authority on a light/warm neutral paper-and-slate technical palette with high-contrast ink typography, generous whitespace, asymmetric editorial layout, subtle tabular specs, and clear visual hierarchy. Explicitly bans dark neon/cyan hacker clichés, purple/violet gradients, gradient text, side-tab accent borders, nested cards, centered-everything layouts, bounce/elastic motion, and pure `#000000`/`#ffffff` extremes.

## Evidence on Hand

- Live sample report at `https://demo.rusaith.me`.
- Open-source posture detector repository at `https://github.com/mohamedrusaith-source/cloud-misconfiguration-detector`.
- Verifiable certification IDs (`8786502023MR`, `17513041591287`) and academic/industry experience.
- Explicit absences: no client logos, no client testimonials, and no fabricated customer counts or remediation percentages.

## Product Principles

1. **Zero-Persistence Trust First**: Prove that the audit never requires external IAM roles, SaaS agents, or admin keys before asking the visitor to book.
2. **Evidence Over Claims**: Lead with concrete technical checks (Docker-UFW bypass, OpenSSH drop-in drift, wildcard DB sockets, Prowler v5 OCSF, `DRY_RUN=true` Terraform/Bash output) and verifiable credentials rather than generic security slogans.
3. **Decision Clarity**: Present scope, timelines, deliverables, and fixed pricing in structured, scannable tabular and editorial blocks so an engineering lead can evaluate fit in under two minutes.
4. **Honesty Under Scrutiny**: Never fabricate social proof, client names, or statistics; let the live demo report and open-source repository serve as primary proof.

## Accessibility & Inclusion

WCAG 2.1 AA compliance across contrast, keyboard navigation, visible focus states, semantic landmarks, heading order, and 24–44px touch targets across desktop (1440px) and mobile (375px) viewports.
