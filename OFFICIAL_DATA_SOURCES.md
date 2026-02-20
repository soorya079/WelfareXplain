# Official India Open Government Data (ODA) Integration Report

## 1. Dataset Title: Work Demand and Allocation under MGNREGA
- **Publishing Ministry / Department:** Ministry of Rural Development, Government of India
- **Dataset Description:** Contains block-level data on household work demand, employment provided, and job cards issued under the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA).
- **API Base URL:** `https://api.data.gov.in/resource/{resource_id}` (Resource IDs vary by financial year)
- **Supported Formats:** JSON / CSV
- **Data Coverage:** Central (Block-level data across all States)
- **Last Updated Date:** Monthly (per data.gov.in metadata)
- **Limitations:** Requires `api-key` from OGD Platform. Data is statistical (aggregate), not individual beneficiary PII.

## 2. Dataset Title: Pradhan Mantri Awas Yojana - Gramin (PMAY-G) Statistics
- **Publishing Ministry / Department:** Ministry of Rural Development
- **Dataset Description:** Physical progress reports of house construction, sanctions, and completion rates under PMAY-G.
- **API Base URL:** `https://api.data.gov.in/resource/{resource_id}`
- **Supported Formats:** JSON / CSV
- **Data Coverage:** Central / State
- **Last Updated Date:** Periodic
- **Limitations:** Granular beneficiary status is often restricted; datasets focus on aggregate physical progress.

## 3. Dataset Title: myScheme Platform API (via API Setu)
- **Publishing Ministry / Department:** Ministry of Electronics & IT (MeitY) / National e-Governance Division (NeGD)
- **Dataset Description:** Centralized discovery of scheme details, eligibility criteria, and application URLs.
- **API Base URL:** `https://apisetu.gov.in/api/myscheme` (Requires API Setu Partner Access)
- **Supported Formats:** JSON
- **Data Coverage:** Both (Central & State Schemes)
- **Last Updated Date:** Real-time / Daily
- **Limitations:** Restricted access; requires onboarding as a government/partner entity on API Setu.

---

## IMPORTANT DISCLOSURE
**There is no single official API that provides a complete list of all government welfare schemes in India. Scheme data is distributed across multiple datasets published by different ministries and state governments.**

The data provided by these APIs is for **reference and analytics only**. It should not be treated as final eligibility confirmation. Users are advised to verify details on the respective official scheme portals (e.g., myscheme.gov.in).
