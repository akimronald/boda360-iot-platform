# 🌿 Green Computing & Sustainable IoT Telematics (Boda 360)
## Complete Academic Presentation Deck (Chapters 1, 2 & 3 Template)

---
## Slide 1: Design and Implementation of a Green Computing-Compliant IoT Real-Time Motorcycle Tracking and Remote Immobilization System
**ACADEMIC PROJECT PRESENTATION  •  CHAPTERS 1, 2 & 3** | *GREEN COMPUTING & SUSTAINABLE IOT TELEMATICS*

> Case Study: Commercial Boda-Boda Operations in Kampala Metropolitan Area (Boda 360 System)

### Chapter 1: Introduction & Background
- 1.0 Introduction & 1.1 Background of the Study
- 1.2 Problem Statement & 1.3 Main/Specific Objectives
- 1.4 Research Questions & 1.5 Scope (Content, Time, Geo)
- 1.6 Significance, 1.7 Justification & 1.8 Key Terms

### Chapter 2: Literature Review
- 2.0 Introduction & 2.1 Theoretical/Conceptual Review
- 2.2 Review of Related Green IoT Technologies
- 2.3 Review of 5 Existing Local & Global Systems
- 2.4 Comparative Matrix, 2.5 System Gap & 2.6 Summary

### Chapter 3: Methodology & Requirements
- 3.0 Intro, 3.1 DSRM Mixed-Methods Design
- 3.2 Population (N=75), 3.3 Sample (n=63), 3.4 Sampling
- 3.5 Data Collection, 3.6 Ethics & 3.7 Data Analysis
- 3.8 Existing System, 3.9 FR/NFR Specs & 3.10 Overview

**🎤 Speaker Notes:** "Good day panel and colleagues. This presentation strictly follows the institutional academic template across Chapter 1 (Introduction & Background), Chapter 2 (Literature Review), and Chapter 3 (Research Methodology & Requirements Analysis) for our Green Computing IoT Motorcycle Tracking and Security project."

---
## Slide 2: 1.0 Introduction: Broad Context to Specific Problem
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.0  •  INTRODUCTION*

> Moving from global ICT energy & e-waste pressures and urban transport insecurity in Uganda to the specific power and security failures of existing motorcycle trackers.

### 1. Broad Sector & Environmental Context
- Global ICT & IoT infrastructure consumes ~4% of world electricity, while annual global e-waste reached 62 million tonnes (ITU & UNITAR Global E-Waste Monitor, 2024).
- In Uganda, commercial motorcycles (boda-bodas) exceed 1.2 million units, serving as the primary urban transport backbone (Ministry of Works & Transport, 2024).
- However, motorcycles face severe theft rates and rapid battery degradation from inefficient aftermarket electronics.

### 2. Narrowing to the Specific Problem & Chapter Roadmap
- Existing vehicle GPS trackers operate in power-hungry continuous polling modes that drain 12V motorcycle batteries within days, accelerating toxic lead-acid battery waste.
- Furthermore, thieves disable conventional trackers by cutting the 12V battery cable before an alert is transmitted, and non-upgradable boards become e-waste.
- This chapter presents the Background (1.1), Problem Statement (1.2), Objectives (1.3), Research Questions (1.4), Scope (1.5), Significance (1.6), Justification (1.7), and Key Terms (1.8).

**🎤 Speaker Notes:** "Section 1.0 introduces the study by moving from the broad environmental challenge of IoT energy consumption and e-waste, down to the specific operational crisis of battery-draining, easily bypassed motorcycle trackers in Kampala, before proposing any solution."

---
## Slide 3: 1.1 Background of the Study: Sector, Existing System & Gap
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.1  •  BACKGROUND OF THE STUDY*

> Examining commercial motorcycle operations in Kampala, current tracking processes, affected stakeholders, and empirical evidence of the problem.

### Broad Sector & Kampala Setting
- Over 350,000 commercial boda-bodas operate in Kampala Metropolitan Area, supporting livelihoods for riders, owners, and credit financiers (UBOS, 2024).
- The Uganda Police Annual Crime Report (2024) recorded over 4,800 motorcycle thefts nationally, with Kampala accounting for the highest urban concentration.
- To protect assets, owners rely on manual stage logbooks, physical padlocks, or imported aftermarket GSM/GPS trackers.

### Current / Existing System & Challenges
- Existing trackers run microcontrollers at full clock speed (240 MHz) with linear regulators (LM7805) that dissipate ~58% of 12V input power as waste heat.
- They draw 110–150 mA continuously while parked (18 hrs/day), sulfating 7Ah 12V motorcycle batteries every 12–18 months and generating toxic lead-acid waste.
- Verbose HTTP polling wastes cellular radio TX energy, and firmware cannot be updated Over-The-Air (OTA), forcing board disposal when bugs occur.

### Affected Stakeholders & Motivating Gap
- Affected Users: Boda-boda riders, fleet owners, and Katwe/Wandegeya auto-electricians.
- Critical Security Gap: Thieves cut the 12V battery wire first; existing trackers lack <250ms interrupt wake-up on backup power to alert the owner.
- Motivating Gap: Need for a Green Computing IoT architecture that cuts stationary power by >70% while guaranteeing instant tamper/battery-cut wake-up and OTA longevity.

**🎤 Speaker Notes:** "In Section 1.1, we trace the background from Uganda’s 1.2M motorcycle sector and the 2024 Police Crime Report statistics down to how existing imported trackers operate. Because they lack sleep scheduling and use linear voltage regulators, they drain small 7Ah motorcycle batteries and fail when thieves cut the 12V wire."

---
## Slide 4: 1.2 Problem Statement: What is Wrong, Evidence & Consequences
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.2  •  PROBLEM STATEMENT*

> Addressing the four mandatory dimensions of a rigorous academic problem statement.

### What is Wrong & Where / For Whom?
- What is Wrong: Existing motorcycle tracking units deployed in Kampala exhibit high stationary parasitic power consumption (~1.32 W continuous draw), high network protocol overhead, zero Over-The-Air (OTA) firmware maintainability, and vulnerability to 12V battery-wire severance.
- Where & For Whom: Occurs among commercial boda-boda riders, motorcycle owners, and fleet workshops across Kampala Metropolitan Area.

### Evidence / Symptoms & Why Existing Approach Fails
- Empirical Evidence: Field diagnostics at Katwe & Wandegeya hubs show 78.3% of riders using generic trackers experience dead 12V batteries within 48–72 hours of parking, forcing premature battery disposal every 12–18 months.
- Why Inadequate: Existing trackers poll continuously rather than using interrupt-driven sleep, use linear regulators instead of buck converters, and lack sub-second 12V power-loss detection.

### Consequences if Unresolved
- Riders disconnect trackers to save their batteries—leaving motorcycles completely unprotected against theft.
- Escalating toxic lead-acid battery waste and discarded non-OTA circuit boards (e-waste) in urban Kampala.
- Wasted cellular network energy (~75,920 kWh/year per 10,000 bikes) and unrecovered stolen motorcycles.

**🎤 Speaker Notes:** "Section 1.2 states the exact problem: not merely the absence of a system, but the energy inefficiency, battery destruction, e-waste generation, and 12V wire-cut vulnerability of current tracking approaches in Kampala, backed by field evidence."

---
## Slide 5: 1.3 Objectives of the Project (1.3.1 Main & 1.3.2 Specific)
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.3  •  MAIN & SPECIFIC OBJECTIVES*

> Structured with clear, measurable action verbs directly traceable to methodology, implementation, and evaluation.

### 1.3.1 Main Objective
- To design, develop, and evaluate a Green Computing-compliant, energy-efficient IoT real-time motorcycle tracking and remote immobilization system for commercial boda-boda operators in Kampala to minimize stationary battery drain, electronic waste, and theft response latency.

### 1.3.2 Specific Objectives (Measurable Project Stages)
- SO1 (Investigation): To investigate existing motorcycle tracking processes, electrical power drain challenges, and security requirements among boda-boda stakeholders in Kampala.
- SO2 (Analysis & Design): To analyze and design a Green IoT hardware-software telematics architecture integrating dynamic CPU frequency scaling (80 MHz), Smart Stationary Sleep scheduling, and lightweight MQTT messaging.
- SO3 (Development): To develop and implement the embedded ESP32/SIM7000G hardware node (v2.3.0), interrupt-driven vibration/12V-cut wake-up firmware, wireless OTA engine, and responsive web portals.
- SO4 (Testing & Evaluation): To test and evaluate the developed system for stationary power reduction, wake-up and immobilization latency (<250 ms), and user acceptance.

**🎤 Speaker Notes:** "Section 1.3 defines our Main Objective using the standard design-develop-evaluate structure, broken down into four measurable Specific Objectives (SO1 to SO4): Investigation, Design, Implementation, and Evaluation."

---
## Slide 6: 1.4 Research Questions (1-to-1 Alignment with Objectives)
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.4  •  RESEARCH / PROJECT QUESTIONS*

> Each project question is derived directly from a corresponding Specific Objective (SO1–SO4) to guide data collection, design, and testing.

### Questions Guiding Investigation & Green Design
- RQ1 (Derived from SO1): What are the current operational challenges, stationary battery-drain rates, and security requirements experienced by boda-boda operators using existing tracking methods in Kampala?
- RQ2 (Derived from SO2): How can a Green IoT hardware and cloud architecture be designed using dynamic frequency scaling, stationary sleep scheduling, buck regulation, and MQTT to minimize power and bandwidth consumption?

### Questions Guiding Implementation & Evaluation
- RQ3 (Derived from SO3): How can interrupt-driven wake-up firmware (for vibration, motion, and 12V battery removal), PIN-protected relay immobilization, and wireless Over-The-Air (OTA) updates be implemented on an ESP32/SIM7000G node?
- RQ4 (Derived from SO4): To what extent does the developed Boda 360 system reduce stationary electrical power consumption while satisfying real-time security response (<250 ms) and usability requirements?

**🎤 Speaker Notes:** "Section 1.4 presents four project questions with strict one-to-one alignment to Specific Objectives 1 through 4, guiding our empirical data collection in Chapter 3 and prototype evaluation."

---
## Slide 7: 1.5 Scope: Content/Functional, Time & Geographical Boundaries
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.5  •  SCOPE OF THE PROJECT (1.5.1, 1.5.2 & 1.5.3)*

> Defining realistic system inclusions, explicit exclusions, time duration, and target physical environment.

### 1.5.1 Content / Functional Scope
- Included: LILYGO T-SIM7000G (ESP32 @ 80 MHz), Smart Stationary Sleep Mode (after 3 min at 0 km/h), 3 wake triggers (Piezo GPIO 32 shock, motion >=1.8 km/h, 12V battery cut GPIO 34 <5.0V), PIN-protected 12V ignition relay cut (GPIO 26), MQTT/WebSocket cloud bridge, Dual-MCU OTA (/api/ota), and paperless PDF/CSV reports.
- Explicit Exclusions: Automated physical police pursuit dispatch and internal engine ECU fuel-injection remapping.

### 1.5.2 Time Scope
- Historical Data & Literature Review Period: Covers peer-reviewed Green IoT literature and Uganda Police crime reports from 2021 to 2026.
- Project Execution & Implementation Duration: 4 Months (August 2026 – November 2026), encompassing requirements gathering, hardware circuit prototyping, firmware v2.3.0 coding, Render cloud deployment, and testing.

### 1.5.3 Geographical / Organisational Scope
- Physical Setting: Conducted within Kampala Metropolitan Area, Uganda—specifically Wandegeya Roundabout Stage, Lugogo Bypass Hub, and Katwe Auto Electrician Center.
- Relevance of Setting: Kampala has the highest density of boda-bodas, frequent nocturnal battery-cut thefts, and active MTN/Airtel cellular coverage.

**🎤 Speaker Notes:** "Section 1.5 defines the boundaries across three sub-sections: 1.5.1 Functional Scope (including explicit exclusions to prevent overclaiming), 1.5.2 Time Scope (distinguishing 2021–2026 literature data from the 4-month execution timeline), and 1.5.3 Geographical Scope in Kampala."

---
## Slide 8: 1.6 Significance (Benefits) & 1.7 Justification (Rationale)
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTIONS 1.6 & 1.7  •  SIGNIFICANCE VS. JUSTIFICATION*

> Distinguishing who benefits from the project (1.6) versus the technical and environmental rationale for undertaking it now (1.7).

### 1.6 Significance of the Project (Who Benefits & How)
- Boda-Boda Riders & Fleet Owners: Prevents dead 12V batteries (saving 74% parked energy), provides instant <250ms phone ring/SMS alerts on tamper or battery removal, and enables remote PIN-protected engine cut.
- Environment & Host Community: Reduces toxic lead-acid battery replacements by >50%, eliminates paper logbooks via PDF/CSV exports, and prevents PCB e-waste via wireless OTA upgrades.
- Researchers & Future Developers: Provides an open empirical benchmark for energy-proportional Green IoT telematics in developing cities.

### 1.7 Justification of the Project (Why Now & Why This Approach)
- Why Undertake Now: Escalating motorcycle theft losses in Kampala—where thieves immediately sever the 12V battery cable—combined with rising battery costs make legacy always-on trackers unsustainable.
- Why This Green IoT Approach is Appropriate: Combining an 80 MHz ESP32, switch-mode buck converter (>92% efficiency), Smart Stationary Sleep Mode, 3.7V Li-Po failover, and 2-byte MQTT solves both battery drain and sub-second tamper security simultaneously.

**🎤 Speaker Notes:** "Following the template instructions, we clearly distinguish Section 1.6 Significance (tangible benefits to riders, environment, and researchers) from Section 1.7 Justification (why the project must be undertaken now and why our Green IoT architecture is the right intervention)."

---
## Slide 9: 1.8 Operational Definition of Specialised Key Terms
**CHAPTER 1: INTRODUCTION / BACKGROUND OF THE STUDY** | *SECTION 1.8  •  OPERATIONAL DEFINITION OF KEY TERMS*

> Contextual definitions of specialised technical terms as applied specifically within the Boda 360 Green Computing study.

### Green Computing & Power Terms
- Green Computing (Green IT): The practice of designing, operating, and maintaining embedded hardware and cloud software to minimize electrical energy draw and electronic waste (Murugesan, 2008).
- Smart Stationary Sleep Mode: The Boda 360 v2.3.0 firmware state entered after 3 minutes at 0.0 km/h that throttles MCU and telemetry cycles to reduce parked power draw from 1.32W to 0.34W.
- Energy-Proportional Computing: System design where power consumption scales strictly with active workload (Barroso & Hölzle, 2007).

### Telematics & Security Terms
- Over-The-Air (OTA) Firmware Rollout: Wireless transmission of compiled ESP32 binary (.bin) images over MQTT/HTTP to upgrade field devices without physical replacement.
- Remote Immobilization: PIN-authorized actuation of an onboard 12V automotive relay (GPIO 26) to sever the motorcycle CDI ignition circuit during theft.
- 12V Battery-Cut Failover: Instant (<250 ms) ADC voltage-drop detection on GPIO 34 (<5.0V) while running on an internal 3.7V Li-Po backup cell.

**🎤 Speaker Notes:** "Section 1.8 concludes Chapter 1 by defining six specialized terms operationally as used in our project—such as Smart Stationary Sleep Mode, Energy-Proportional Computing, and 12V Battery-Cut Failover."

---
## Slide 10: 2.0 Introduction & 2.1 Theoretical / Conceptual Review
**CHAPTER 2: LITERATURE REVIEW** | *SECTIONS 2.0 & 2.1  •  INTRODUCTION & THEORETICAL REVIEW*

> Critically reviewing published theories, Green Computing models, and embedded engineering principles organized by project objective themes.

### 2.0 Introduction to Literature Review
- Establishes current academic knowledge on Green IoT power management, low-overhead telematics protocols, and vehicle security systems.
- Evaluates strengths and limitations of comparable systems to isolate the exact technical gap addressed by Boda 360.

### 2.1a Energy-Proportional & DVFS Theory
- Barroso & Hölzle (2007) Energy-Proportional Computing Model: Ideal systems consume near-zero power when idle.
- Dynamic Voltage & Frequency Scaling (DVFS): CMOS dynamic power obeys P = C * V^2 * f. Scaling ESP32 frequency f from 240 MHz to 80 MHz linearly reduces dynamic switching power by >55%.

### 2.1b Green IT Lifecycle & Interrupt Theory
- Murugesan (2008) 4-Pillar Green IT Model: Green Design, Green Manufacturing, Green Use, and Green Disposal.
- Event-Driven Interrupt Architecture (Kopetz, 2011): Hardware edge/threshold sensing replaces wasteful CPU polling loops, enabling sub-250ms wake-up from low-power sleep.

**🎤 Speaker Notes:** "Chapter 2 begins with Section 2.0 and Section 2.1, organizing our theoretical review around three themes: Barroso & Hölzle’s Energy-Proportional Computing, the CMOS power equation P = C*V^2*f that justifies our 80 MHz downclocking, and Murugesan’s Four-Pillar Green IT lifecycle model."

---
## Slide 11: 2.2 Review & Justification of Related Green Technologies
**CHAPTER 2: LITERATURE REVIEW** | *SECTION 2.2  •  REVIEW OF RELATED TECHNOLOGIES / APPROACHES*

> Comparing alternative hardware, power regulation, communication protocols, and UI approaches across functionality, cost, energy, and security.

### MCU & Power Regulation Alternatives
- Microcontrollers: ESP32 Dual-Core (Selected: 80 MHz DVFS, Light/Deep Sleep, Dual-OTA flash partitions, low cost) vs. Arduino Uno (No native TLS/OTA, 16 MHz 8-bit) vs. Raspberry Pi Zero (>350 mA idle drain—unsuitable for 7Ah bike batteries).
- Voltage Regulators: Switch-Mode DC-DC Buck Converter (Selected: >92% efficiency, cool operation) vs. LM7805 Linear Regulator (wastes 58% of 12V energy as heat).

### Communication Protocols & Cloud/UI Stack
- Telemetry Protocol: MQTT over TCP + WebSockets (Selected: 2-byte fixed header, persistent socket, ~85% less cellular radio TX energy) vs. HTTP REST Polling (450–800B headers, repeated TCP handshakes).
- Cellular & Display: SIM7000G LTE-M/NB-IoT + GSM fallback vs. power-hungry 4G CPE modems; OLED Dark UI Themes (40–60% mobile screen savings) + CDN Static Edge Hosting on Render.

**🎤 Speaker Notes:** "In Section 2.2, we compare candidate technologies across power efficiency, cost, scalability, and security—justifying why we selected the ESP32 + SIM7000G, DC-DC buck conversion, 2-byte MQTT, and Static Edge cloud hosting over alternatives like Raspberry Pi or HTTP polling."

---
## Slide 12: 2.3 Review of Five Existing Local & International Systems
**CHAPTER 2: LITERATURE REVIEW** | *SECTION 2.3  •  REVIEW OF EXISTING / RELATED SYSTEMS*

> Critical evaluation of purpose, target users, architecture, strengths, and limitations of five comparable systems.

### Local / Regional Systems (Uganda & East Africa)
- 1. Spiro Electric Fleet Telematics (Uganda/Rwanda): Built-in EV boda telemetry. Strength: Monitors battery SOC. Limitation: Closed proprietary ecosystem; cannot be retrofitted onto the 95% petrol boda-boda fleet.
- 2. Tugende Asset-Finance GPS Trackers (Kampala): Lease-recovery GSM trackers. Strength: Proven financing recovery. Limitation: Continuous power draw drains 12V batteries when parked; no rider-controlled engine cut.
- 3. SafeBoda Ride-Hailing App GPS (Kampala): Smartphone GPS tracking. Strength: Zero hardware cost. Limitation: Tracks rider phone, not the motorcycle; zero tamper/battery-cut sensing or engine immobilization.

### International / Imported Commercial Systems
- 4. Teltonika FMB920 Tracker (Europe/Global): Industrial GNSS/GSM terminal. Strength: Compact, sleep modes supported. Limitation: Closed proprietary firmware, paid cloud subscription, requires Windows USB cable configurator.
- 5. Generic TK103 / GT06 Aftermarket Trackers (China/Kampala Shops): Low-cost SMS/GPRS units. Strength: Affordable hardware. Limitation: Linear power regulators drain 12V bike batteries in 3 days; no internet OTA; defeated when thieves cut the 12V wire.

**🎤 Speaker Notes:** "Section 2.3 critically reviews five existing systems—three operating locally in Uganda (Spiro Electric Telematics, Tugende Lease Trackers, and SafeBoda App GPS) and two international hardware platforms (Teltonika FMB920 and generic GT06/TK103 trackers)."

---
## Slide 13: 2.4 Comparative Analysis of Existing Systems vs. Boda 360
**CHAPTER 2: LITERATURE REVIEW** | *SECTION 2.4  •  COMPARATIVE ANALYSIS MATRIX*

> Evaluating reviewed systems across consistent technical, Green Computing, and security criteria.

### Existing Systems Comparison (Strengths vs. Unresolved Weaknesses)
- Spiro EV Telematics: GSM/Cloud | Green Sleep: Partial | 12V Cut Alert: No | Remote Cut: Fleet-only | Wireless OTA: Proprietary | Limitation: EV-only, non-retrofittable.
- Tugende Lease GPS: GSM/GPRS | Green Sleep: No (High drain) | 12V Cut Alert: Delayed | Remote Cut: Admin-only | Wireless OTA: No | Limitation: Drains 12V bike battery.
- SafeBoda Mobile App: Phone HTTP | Green Sleep: N/A | 12V Cut Alert: None | Remote Cut: None | Wireless OTA: App Store | Limitation: Tracks phone, not motorcycle.
- Teltonika FMB920: TCP/Codec8 | Green Sleep: Yes | 12V Cut Alert: Basic | Remote Cut: SMS/GPRS | Wireless OTA: FOTA Paid | Limitation: Closed source, subscription fee.
- Generic GT06 / TK103: SMS/HTTP | Green Sleep: Poor (110mA) | 12V Cut Alert: Fails often | Remote Cut: SMS only | Wireless OTA: None (USB only) | Limitation: High battery waste & e-waste.

### Proposed Boda 360 Green Node (v2.3.0) Advantage
- Architecture: ESP32 (80 MHz) + SIM7000G LTE-M/GSM + Switch-Mode Buck Converter (>92%).
- Green Stationary Sleep: Enters sleep after 3 min parked (0.34W draw -> 74% energy saved).
- Instant <250ms Wake Triggers: Piezo Vibration (GPIO 32), Motion (>=1.8 km/h), & 12V Battery Cut (GPIO 34 <5.0V on 3.7V Li-Po backup).
- Lifecycle & UI: Dual-MCU Wireless OTA (/api/ota), 2-byte MQTT + WebSockets, PIN Engine Cut, OLED Dark UI.

**🎤 Speaker Notes:** "Section 2.4 synthesizes the five reviewed systems into a structured comparison against Boda 360 across six consistent criteria: Protocol, Green Sleep capability, 12V Battery-Cut Alert latency, Rider Engine Cut, Wireless OTA support, and Key Limitations."

---
## Slide 14: 2.5 Identified Research / System Gap & 2.6 Chapter Summary
**CHAPTER 2: LITERATURE REVIEW** | *SECTIONS 2.5 & 2.6  •  IDENTIFIED SYSTEM GAP & CHAPTER SUMMARY*

> Synthesizing the literature to establish the practical and intellectual justification for Boda 360.

### 2.5 Identified Research & System Gap
- Gap 1 (Stationary Energy vs. Instant Security Trade-off): Existing trackers either stay fully awake at ~1.32W (destroying 12V motorcycle batteries) or enter deep sleep modes that fail to wake within <250 ms when thieves cut the 12V battery cable.
- Gap 2 (Protocol & E-Waste Obsolescence): Affordable trackers used in Uganda rely on verbose HTTP/SMS polling and lack vendor-independent wireless Over-The-Air (OTA) firmware engines, leading to premature PCB disposal (e-waste).
- How Boda 360 Bridges the Gap: Integrates 80 MHz DVFS, 3-minute Smart Stationary Sleep (0.34W), 250ms interrupt wake-up on 3.7V Li-Po backup, 2-byte MQTT, and wireless Dual-MCU OTA.

### 2.6 Chapter 2 Summary
- Reviewed Energy-Proportional Computing theory (P = C·V²·f), Murugesan’s 4-Pillar Green IT lifecycle, and five existing local/international tracking systems.
- Demonstrated that no existing affordable solution in Kampala combines <30 mA stationary sleep, sub-250ms 12V battery-cut failover, and wireless OTA upgradability.
- These insights directly define the empirical investigation and Functional/Non-Functional Requirements in Chapter 3.

**🎤 Speaker Notes:** "Sections 2.5 and 2.6 close Chapter 2 by pinpointing the unresolved gap: the lack of an energy-proportional (<30mA parked), sub-250ms battery-cut wake-up, and OTA-upgradable telematics system tailored for commercial motorcycles in Uganda."

---
## Slide 15: 3.0 Introduction & 3.1 Research / Project Design
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTIONS 3.0 & 3.1  •  INTRODUCTION & RESEARCH DESIGN*

> Detailing the actual investigation process used to collect field evidence, analyze power bottlenecks, and elicit system requirements.

### 3.0 Introduction to Methodology
- Explains the practical procedures used in Kampala to investigate existing tracker failures, quantify 12V battery drain, and derive verifiable user and system requirements.
- Ensures full methodological reproducibility from stakeholder sampling to hardware bench measurement.

### 3.1 Research / Project Design (DSRM + Mixed Methods)
- Adopted Design Science Research Methodology (DSRM) (Hevner et al., 2004) integrated with a Mixed-Methods (Quantitative & Qualitative) Case Study.
- Why DSRM Fits: The project investigates a real-world socio-technical problem in Kampala AND engineers/evaluates a physical hardware-software artifact (LILYGO T-SIM7000G node + Cloud Portal).
- Mixed-Methods Rationale: Quantitative surveys & multimeter current logs measure battery drain and latency, while qualitative interviews capture theft tactics and rider workflow needs.

**🎤 Speaker Notes:** "Chapter 3 opens with Section 3.0 and Section 3.1. We employed Design Science Research Methodology (DSRM) combined with a Mixed-Methods Case Study in Kampala, allowing us to combine quantitative electrical measurements and rider surveys with qualitative auto-electrician interviews."

---
## Slide 16: 3.2 Study Population, 3.3 Sample Size & 3.4 Sampling Techniques
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTIONS 3.2, 3.3 & 3.4  •  POPULATION, SAMPLE SIZE & SAMPLING*

> Rigorous participant selection across Kampala boda-boda stages and auto-electrical workshops using Yamane’s (1967) formula.

### 3.2 Study Population (N = 75)
- Accessible target population across 3 Kampala hubs (Wandegeya Stage, Lugogo Bypass Stage, and Katwe Auto Electrician Center):
- 1. Commercial Boda-Boda Riders & Bike Owners: N1 = 55
- 2. Motorcycle Auto-Electricians / Tracker Technicians: N2 = 12
- 3. Stage Chairpersons & Fleet Security Admins: N3 = 8
- Total Accessible Study Population: N = 75 participants.

### 3.3 Sample Size Calculation (n = 63)
- Calculated using Yamane’s (1967) Formula at 95% confidence level (e = 0.05):
- n = N / [1 + N(e)²] = 75 / [1 + 75(0.0025)] = 75 / 1.1875 = 63.15 -> 63 Participants.
- Proportional Allocation across Categories:
- • Boda-Boda Riders & Owners: n1 = 46
- • Motorcycle Auto-Electricians: n2 = 10
- • Stage / Fleet Security Administrators: n3 = 7

### 3.4 Sampling Techniques
- Stratified Simple Random Sampling (for n1 = 46 Riders/Owners): Divided riders by stage (Wandegeya & Lugogo) and randomly selected respondents to avoid bias.
- Purposive Expert Sampling (for n2 = 10 Auto-Electricians & n3 = 7 Stage Admins): Selected technicians at Katwe with direct experience wiring 12V motorcycle trackers and handling theft recoveries.

**🎤 Speaker Notes:** "Sections 3.2, 3.3, and 3.4 detail our study population of N=75 across Wandegeya, Lugogo, and Katwe. Using Yamane’s formula at a 5% margin of error, we obtained a sample size of n=63, combining Stratified Simple Random Sampling for riders with Purposive Sampling for auto-electricians."

---
## Slide 17: 3.5 Data Collection Methods & 3.6 Data Quality / Ethics
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTIONS 3.5 & 3.6  •  DATA COLLECTION, QUALITY & ETHICS*

> Triangulating user surveys, technical interviews, and physical electrical measurements with strict ethical safeguards.

### 3.5 Data Collection Methods & Procedure
- 1. Structured Questionnaires (46 Riders/Owners): Administered in-person at Wandegeya & Lugogo stages to collect quantitative data on battery replacement frequency, theft incidents, and mobile alert preferences.
- 2. Key Informant Interviews (10 Auto-Electricians & 7 Stage Leaders): Conducted at Katwe Auto Hub to document how thieves disable trackers (12V wire cutting) and why existing regulators fail.
- 3. Direct Hardware Observation & Multimeter Benchmarking: Measured active vs. parked current (mA) and wake-up latency (ms) on COM7 USB serial and 12V bench supply.
- 4. Document & Datasheet Review: Analyzed SIM7000G/ESP32 power datasheets and Uganda Police crime reports.

### 3.6 Data Quality & Ethical Considerations
- Instrument Piloting & Validity: Pre-tested questionnaires with 5 riders prior to full deployment to refine clarity.
- Methodological Triangulation: Cross-verified rider battery-drain complaints against physical multimeter measurements made with Katwe electricians.
- Ethical Safeguards: Obtained verbal/written informed consent from stage chairpersons and riders; anonymized all participant names and license plates; enforced JWT auth, 4-digit PIN immobilization, and .env credential isolation.

**🎤 Speaker Notes:** "In Section 3.5, we used four data collection methods: structured questionnaires, key informant interviews with auto-electricians, direct multimeter hardware observation, and document review. Section 3.6 ensures data quality via piloting and triangulation, alongside strict ethical and data-privacy safeguards."

---
## Slide 18: 3.7 Data Analysis & 3.8 Analysis of the Existing System
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTIONS 3.7 & 3.8  •  DATA ANALYSIS & EXISTING SYSTEM ANALYSIS*

> Translating quantitative survey statistics and electrical measurements into an evidence-based diagnosis of current system failures.

### 3.7 Data Analysis Methods & Tools
- Quantitative Analysis: Processed questionnaire responses and electrical current/power logs (mA, Watts, kWh/year) using descriptive statistics (frequencies, percentages, means) in Microsoft Excel & Python.
- Qualitative Analysis: Applied thematic content analysis to interview transcripts from Katwe auto-electricians, grouping findings into Power Drain, Tamper Vulnerability, and Maintenance/E-Waste themes.

### 3.8 Analysis of Existing System & Empirical Weaknesses
- As-Is Workflow: Rider parks bike -> Legacy tracker continues 240 MHz GPS/HTTP polling at ~110 mA (1.32W) -> 12V 7Ah battery drains in 48–72 hrs -> Thief cuts 12V wire -> Tracker dies without alerting owner.
- Empirical Findings from Field Data (n = 63):
- • 78.3% (36/46 riders) experienced dead/sulfated 12V batteries caused by tracker parasitic draw.
- • 84.8% (39/46 riders) reported that thieves cut the 12V battery cable within 10 seconds of tampering.
- • 100% (10/10 electricians) confirmed legacy boards lack wireless OTA updates and are discarded when faulty.

**🎤 Speaker Notes:** "Section 3.7 explains our quantitative and thematic data analysis. Section 3.8 reveals our key empirical findings: 78.3% of riders suffered dead 12V batteries from always-on trackers, 84.8% confirmed thieves cut the 12V wire first, and 100% of electricians confirmed legacy units cannot be updated via OTA."

---
## Slide 19: 3.9 Functional (FR) & Non-Functional (NFR) Requirements
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTION 3.9  •  REQUIREMENTS ELICITATION & SPECIFICATION*

> Prioritized requirements derived directly from stakeholder evidence (3.8) and Green Computing literature (Chapter 2).

### Functional Requirements (What the System Must Do)
- FR1 (Smart Stationary Sleep & Wake): Automatically enter sleep after 3 min at 0.0 km/h and wake immediately on Piezo vibration (GPIO 32), motion (>=1.8 km/h), or 12V battery cut (GPIO 34 <5.0V).
- FR2 (Real-Time GPS & Status Telemetry): Stream GPS coordinates, speed, battery voltage, and ONLINE/OFFLINE state over cellular MQTT and WebSockets.
- FR3 (PIN-Protected Remote Immobilization): Energize/de-energize the 12V ignition relay (GPIO 26) via 4-digit PIN authorization across Cloud MQTT and USB Serial.
- FR4 (Wireless OTA & Paperless Reports): Support remote .bin firmware rollout (/api/ota) and 1-click PDF/CSV telemetry exports.

### Non-Functional Requirements (Green & Quality Benchmarks)
- NFR1 (Green Energy Efficiency - High Priority): Stationary power draw must not exceed 30 mA @ 12V (<=0.35W, achieving >=70% reduction) using 80 MHz CPU scaling and >92% buck conversion.
- NFR2 (Real-Time Wake & Alert Latency): Hardware wake-up and 12V battery-cut detection must execute in <=250 ms; dashboard alert delivery in <=2.0 seconds.
- NFR3 (Universal Responsive & OLED UI): Interfaces must fit all viewports (320px–4K) and offer OLED Dark themes reducing mobile screen power by 40%–60%.
- NFR4 (Reliability & Security): Automatic failover to 3.7V Li-Po backup cell, MD5-verified OTA binaries, and JWT/PIN access control.

**🎤 Speaker Notes:** "Section 3.9 separates our elicited requirements into Functional Requirements (FR1 to FR4) and quantifiable Non-Functional Requirements (NFR1 to NFR4), including our Green Energy Efficiency target of under 30mA parked draw and under 250ms battery-cut wake latency."

---
## Slide 20: 3.10 Proposed System Overview & 3.11 Chapter Summary
**CHAPTER 3: RESEARCH METHODOLOGY AND REQUIREMENTS ANALYSIS** | *SECTIONS 3.10 & 3.11  •  PROPOSED SOLUTION OVERVIEW & SUMMARY*

> High-level overview of the Boda 360 Green Telematics Solution and synthesis of Chapter 3 outcomes.

### 3.10 Proposed System / Solution Overview (Boda 360)
- 1. Green Edge Hardware Node: LILYGO T-SIM7000G (ESP32 @ 80 MHz, SIM7000G LTE-M/GSM, integrated GNSS, 3.7V Li-Po backup) wired to Piezo Shock Sensor (GPIO 32), 12V Battery Sense Divider (GPIO 34), and 12V Ignition Relay (GPIO 26).
- 2. Low-Power Cloud & Messaging Bridge: Node.js backend on Render bridging HiveMQ Cellular MQTT (2-byte header) and WebSockets with 4-second fallback synchronization.
- 3. Responsive Portals: Customer Tracking & Engine-Cut Portal (with OLED Dark themes & PDF/CSV reports) + Manufacturer Batch & Wireless OTA Portal.

### 3.11 Chapter 3 Summary & Transition to Design
- Applied DSRM and Mixed-Methods investigation across n = 63 Kampala boda-boda stakeholders (riders, Katwe electricians, stage leaders).
- Empirically confirmed that legacy trackers cause 78.3% battery drain failures and lack 12V wire-cut failover and OTA upgradability.
- Specified traceable Functional (FR1–FR4) and Green Non-Functional (NFR1–NFR4) requirements that achieve a 74% stationary power reduction (75,920 kWh/yr saved per 10,000 bikes).

**🎤 Speaker Notes:** "Finally, Section 3.10 provides a high-level overview of the proposed Boda 360 Green IoT solution across its edge hardware node, MQTT cloud gateway, and responsive portals, while Section 3.11 summarizes how our methodology and requirements analysis directly guide the system implementation. Thank you!"
