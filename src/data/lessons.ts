import type { Lesson } from '../types'

/**
 * Lesson catalogue for the CySA+ study guide.
 *
 * Lesson 1 is fully written out below. To add a real summary for another
 * lesson, set its `status` to "available" and fill in the `sections` array
 * using the same block shapes used in lesson 1.
 */
export const lessons: Lesson[] = [
  {
    id: 1,
    slug: 'vulnerability-response-management',
    title: 'Vulnerability Response, Handling & Management',
    subtitle:
      'Understand how leadership, risk, governance and security controls work together to find, prioritize and remediate vulnerabilities.',
    objective: '2.5',
    status: 'available',
    minutes: 18,
    cheatSheet: [
      'RISK         Avoid · Accept · Mitigate · Transfer',
      'CLASSES      Technical · Operational · Managerial',
      'TYPES        Preventative · Detective · Corrective · Compensating · Responsive',
    ],
    sections: [
      {
        id: 'leadership-governance',
        title: 'Cybersecurity Leadership & Governance',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Cybersecurity Leadership',
          },
          {
            type: 'paragraph',
            text: 'Cybersecurity leaders are responsible for setting security goals and direction, protecting organizational assets, managing cybersecurity risks, communicating with technical and non-technical stakeholders, and ensuring security technologies are properly managed.',
          },
          {
            type: 'callout',
            title: 'Key idea',
            tone: 'accent',
            text: 'Technology alone cannot provide effective security. It requires proper planning, leadership and management.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Governance',
          },
          {
            type: 'paragraph',
            text: 'Governance teams establish organizational policies, define security expectations, make decisions based on risk information, and direct technical teams.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'GRC — Governance, Risk & Compliance',
          },
          {
            type: 'table',
            headers: ['Team', 'Responsibility'],
            rows: [
              ['Governance', 'Sets direction and creates policies'],
              ['Risk Management', 'Identifies and evaluates risks'],
              ['Compliance', 'Checks whether activities follow policies and rules'],
            ],
          },
          {
            type: 'tip',
            text: 'If a question asks who checks whether work follows policies, the answer is the Compliance team.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Policies vs. Procedures',
          },
          {
            type: 'pairs',
            items: [
              {
                term: 'Policy',
                text: "Defines what must be done and the organization's rules.",
              },
              {
                term: 'Procedure',
                text: 'Explains how to perform a task.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Policies and procedures provide guidance and consistency, especially during security incidents.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SLO — Service-Level Objectives',
          },
          {
            type: 'paragraph',
            text: 'Security objectives used to measure performance. Important examples:',
          },
          {
            type: 'list',
            items: [
              'MTTD — Mean Time to Detect.',
              'MTTR — Mean Time to Recover.',
              'Time to Patch — Time taken to apply a security patch.',
            ],
          },
        ],
      },
      {
        id: 'risk-management',
        title: 'Risk Management',
        blocks: [
          {
            type: 'paragraph',
            text: 'Risk management identifies risks and determines how to reduce their likelihood or impact.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'The 4 Risk Responses — VERY IMPORTANT',
          },
          {
            type: 'paragraph',
            text: 'Remember: Avoid, Accept, Mitigate, Transfer.',
          },
          {
            type: 'table',
            headers: ['Risk Response', 'Meaning', 'Example'],
            rows: [
              ['Avoid', 'Stop the risky activity', 'Decommission vulnerable software'],
              ['Accept', 'Continue operating with the risk', 'Keep a system despite known risk'],
              ['Mitigate', 'Reduce the risk', 'Apply patches or security controls'],
              ['Transfer', 'Assign risk to a third party', 'Cybersecurity insurance'],
            ],
          },
          {
            type: 'heading',
            level: 4,
            text: 'Exam scenarios',
          },
          {
            type: 'pairs',
            items: [
              {
                term: 'Shuts down a vulnerable application',
                text: 'Avoid',
              },
              {
                term: 'Knowingly continues using a vulnerable system',
                text: 'Accept',
              },
              {
                term: 'Installs a firewall to reduce risk',
                text: 'Mitigate',
              },
              {
                term: 'Purchases cyber insurance',
                text: 'Transfer',
              },
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Risk Exception',
          },
          {
            type: 'paragraph',
            text: 'A risk exception allows an organization to formally accept or make an exception for a risk. It should include:',
          },
          {
            type: 'list',
            items: [
              'Documentation of the risk.',
              'Justification for the exception.',
              'Dates of the decision.',
              'Signatures of involved parties.',
            ],
          },
        ],
      },
      {
        id: 'threat-modeling',
        title: 'Threat Modeling',
        blocks: [
          {
            type: 'definition',
            term: 'Threat modeling',
            text: 'Identifies potential threats, risks and attack techniques against a system. It examines a system from both the attacker’s perspective and the defender’s perspective.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Purpose',
          },
          {
            type: 'list',
            items: [
              'Identify potential weaknesses.',
              'Understand likely threat actors.',
              'Evaluate whether defenses are sufficient.',
              'Develop security monitoring and detection use cases.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'TTPs — Tactics, Techniques & Procedures',
          },
          {
            type: 'paragraph',
            text: 'These describe how threat actors operate. Threat modeling is a collaborative process involving security experts, users, customers and other stakeholders.',
          },
          {
            type: 'tip',
            text: 'If a question asks about breaking down a system to identify threats and weaknesses, the answer is Threat Modeling.',
          },
        ],
      },
      {
        id: 'security-controls',
        title: 'Security Controls',
        blocks: [
          {
            type: 'paragraph',
            text: 'Security controls reduce risk and protect organizational assets.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'A. Control Classes',
          },
          {
            type: 'paragraph',
            text: 'There are 3 control classes:',
          },
          {
            type: 'table',
            headers: ['Class', 'Description', 'Example'],
            rows: [
              ['Technical', 'Implemented through hardware, software or firmware', 'Firewall, antivirus'],
              ['Operational', 'Implemented primarily by people', 'Security guards, training'],
              ['Managerial', 'Provides oversight and management', 'Risk assessment, control selection'],
            ],
          },
          {
            type: 'tip',
            text: 'Leadership wants oversight of information systems → Managerial control.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'B. Control Functional Types',
          },
          {
            type: 'callout',
            title: 'Extremely important for the exam',
            tone: 'warning',
            text: 'Know the difference between preventative, detective, corrective, compensating and responsive controls.',
          },
          {
            type: 'table',
            headers: ['Control', 'Purpose', 'When?', 'Example'],
            rows: [
              ['Preventative', 'Stops or reduces attacks', 'Before', 'Firewall ACL, antivirus'],
              ['Detective', 'Identifies and records activity', 'During', 'Logs, IDS'],
              ['Corrective', 'Repairs damage or removes the issue', 'After', 'Backup restoration, patching'],
              [
                'Compensating',
                'Replaces a primary control with equivalent protection',
                "When primary isn't available",
                'Alternative security measure',
              ],
              ['Responsive', 'Directs actions after an incident is confirmed', 'After confirmation', 'SOC playbook'],
            ],
          },
          {
            type: 'heading',
            level: 4,
            text: 'Easy way to remember',
          },
          {
            type: 'list',
            items: [
              'Preventative: Stop it.',
              'Detective: Find it.',
              'Corrective: Fix it.',
              'Compensating: Replace it.',
              'Responsive: Respond to it.',
            ],
          },
          {
            type: 'heading',
            level: 4,
            text: 'Important exam distinction: Corrective vs. Responsive',
          },
          {
            type: 'pairs',
            items: [
              {
                term: 'Corrective control',
                text: 'Fixes or reduces the impact of an incident — e.g. restoring damaged data from backup.',
              },
              {
                term: 'Responsive control',
                text: 'Directs the actions taken after an incident is confirmed — e.g. following an incident response playbook.',
              },
            ],
          },
        ],
      },
      {
        id: 'vulnerability-prioritization',
        title: 'Vulnerability Prioritization & Escalation',
        blocks: [
          {
            type: 'paragraph',
            text: 'After identifying vulnerabilities:',
          },
          {
            type: 'steps',
            items: [
              'Classify them by severity and impact.',
              'Prioritize the most severe vulnerabilities.',
              'Escalate high-severity vulnerabilities to relevant stakeholders.',
              'Reassess if severity changes or exploitation occurs.',
            ],
          },
          {
            type: 'tip',
            text: 'High-severity vulnerabilities should be prioritized and escalated first.',
          },
        ],
      },
      {
        id: 'attack-surface',
        title: 'Attack Surface Management',
        blocks: [
          {
            type: 'definition',
            term: 'Attack surface',
            text: 'All possible pathways an attacker could use to gain unauthorized access or control.',
          },
          {
            type: 'paragraph',
            text: 'Examples include open ports, exposed services, applications, enabled protocols, Internet-facing systems, cloud resources, external services and unknown devices.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Attack Surface Management',
          },
          {
            type: 'paragraph',
            text: 'Continuously monitors the environment to identify:',
          },
          {
            type: 'list',
            items: [
              'Unknown devices.',
              'Shadow IT.',
              'Weak or default passwords.',
              'Misconfigurations.',
              'Missing patches.',
              'Exposed services.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Attack Surface Reduction',
          },
          {
            type: 'paragraph',
            text: 'Important methods:',
          },
          {
            type: 'list',
            items: [
              'Maintain an asset inventory.',
              'Implement strict access controls and MFA.',
              'Patch and update systems.',
              'Use network segmentation.',
              'Remove unnecessary software and hardware.',
              'Train employees.',
            ],
          },
          {
            type: 'tip',
            text: 'Disabling unnecessary services or removing unused software reduces the attack surface.',
          },
        ],
      },
      {
        id: 'discovery-techniques',
        title: 'Discovery Techniques',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Passive Discovery',
          },
          {
            type: 'paragraph',
            text: 'Identifies systems and services indirectly by observing network activity. Example: network packet capture.',
          },
          {
            type: 'paragraph',
            text: 'It can reveal connected hosts, protocols, communication channels and activity patterns.',
          },
          {
            type: 'tip',
            text: 'Discovering systems by analyzing packet captures → Passive Discovery.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Edge Discovery',
          },
          {
            type: 'paragraph',
            text: 'Identifies the full boundary of the organization’s Internet-connected environment. The network edge is not just Internet-facing servers — it includes every device with Internet connectivity.',
          },
        ],
      },
      {
        id: 'security-testing',
        title: 'Security Testing & Assessment',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Penetration Testing',
          },
          {
            type: 'paragraph',
            text: 'A trusted security professional simulates attacks to identify vulnerabilities, exploit weaknesses, evaluate security controls and recommend remediation.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Adversary Emulation',
          },
          {
            type: 'paragraph',
            text: 'Simulates the behavior of a specific real-world threat actor. It uses known attacker TTPs, is often based on the MITRE ATT&CK framework, and tests whether defenses can detect and stop that particular threat actor.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Bug Bounty',
          },
          {
            type: 'paragraph',
            text: 'Organizations offer rewards to security researchers who responsibly report vulnerabilities. The organization defines the scope of testing, the systems allowed to be tested and the rewards for reported vulnerabilities.',
          },
          {
            type: 'heading',
            level: 4,
            text: 'Important difference',
          },
          {
            type: 'table',
            headers: ['Penetration Testing', 'Adversary Emulation'],
            rows: [
              ['Identifies and exploits weaknesses', 'Mimics a known threat actor'],
              ['Often uses generalized attack methods', 'Uses specific threat actor TTPs'],
              ['Tests overall security', 'Tests defenses against a particular adversary'],
            ],
          },
        ],
      },
      {
        id: 'patch-management',
        title: 'Patch Management',
        blocks: [
          {
            type: 'paragraph',
            text: 'Patch management involves monitoring, assessing, testing and updating operating systems, applications, firmware, device drivers and cloud resources.',
          },
          {
            type: 'definition',
            term: 'Why is patch management important?',
            text: 'It fixes known vulnerabilities and helps prevent attackers from exploiting them.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important Patch Management Practices',
          },
          {
            type: 'list',
            items: [
              'Review vendor security bulletins.',
              'Patch operating systems and applications.',
              'Include cloud resources.',
              'Categorize patches as urgent, important or noncritical.',
              'Test patches before deployment.',
              'Maintain detailed logs.',
              'Apply critical security patches promptly.',
              'Schedule routine noncritical patches.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Patch Testing',
          },
          {
            type: 'paragraph',
            text: 'Before deploying patches to production:',
          },
          {
            type: 'steps',
            items: [
              'Test on an isolated or non-production system.',
              'Check for crashes and instability.',
              'Verify that the vulnerability is fixed.',
              'Use vulnerability scans to confirm the patch worked.',
            ],
          },
          {
            type: 'tip',
            text: 'Patch testing checks compatibility and verifies that the patch fixes the vulnerability without introducing new problems.',
          },
        ],
      },
      {
        id: 'configuration-management',
        title: 'Configuration Management',
        blocks: [
          {
            type: 'paragraph',
            text: 'Centralized configuration management allows administrators to define configuration settings centrally, automatically apply settings to endpoints, maintain consistency, enforce secure configurations, monitor configuration changes and detect unauthorized changes.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important Concept: Configuration Enforcement',
          },
          {
            type: 'paragraph',
            text: "If an endpoint's configuration is changed locally, the central management system can overwrite the change and restore the approved configuration.",
          },
          {
            type: 'heading',
            level: 3,
            text: 'Tools to Remember',
          },
          {
            type: 'table',
            headers: ['Tool', 'Purpose'],
            rows: [
              ['Chef', 'Configuration management'],
              ['Puppet', 'Configuration management'],
              ['Ansible', 'Configuration management and automation'],
              ['Terraform', 'Infrastructure as code'],
            ],
          },
          {
            type: 'tip',
            text: 'A tool that centrally creates and enforces endpoint configurations → Configuration Management System.',
          },
        ],
      },
      {
        id: 'maintenance-windows',
        title: 'Maintenance Windows',
        blocks: [
          {
            type: 'definition',
            term: 'Maintenance window',
            text: 'A scheduled period when administrators perform maintenance tasks.',
          },
          {
            type: 'paragraph',
            text: 'Common activities include installing patches, updating software, restarting services, changing configurations and performing preventative maintenance.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Reactive vs. Proactive Maintenance',
          },
          {
            type: 'table',
            headers: ['Type', 'Meaning', 'Example'],
            rows: [
              ['Reactive', 'Responds to an existing problem', 'Fixing a server outage'],
              ['Proactive', 'Prevents future problems', 'Applying routine updates'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Maintenance windows are generally associated with proactive maintenance.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Change Management',
          },
          {
            type: 'paragraph',
            text: 'All maintenance work must follow change management policies.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Rollback',
          },
          {
            type: 'paragraph',
            text: 'Rollback means undoing changes and returning a system to its previous state. A rollback may be required if a patch causes instability, a configuration change breaks a service, or system performance becomes unacceptable.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SOC Monitoring During Maintenance',
          },
          {
            type: 'paragraph',
            text: 'Systems must still be monitored during maintenance windows. Monitoring helps distinguish authorized maintenance activity from suspicious or unauthorized activity.',
          },
          {
            type: 'tip',
            text: 'Attackers may try to hide their activity during maintenance windows, so monitoring must continue.',
          },
        ],
      },
      {
        id: 'exam-essentials',
        title: 'Exam Essentials',
        blocks: [
          {
            type: 'paragraph',
            text: 'If you have limited study time, focus on these:',
          },
          {
            type: 'remember',
            items: [
              'GRC: Governance, Risk, Compliance responsibilities.',
              'Risk responses: Avoid, Accept, Mitigate, Transfer.',
              'Threat modeling: Identifying threats and TTPs by analyzing a system.',
              'Control classes: Technical, Operational, Managerial.',
              'Control types: Preventative, Detective, Corrective, Compensating, Responsive.',
              'Attack surface: All possible pathways an attacker can use.',
              'Passive discovery: Observing network traffic, such as packet captures.',
              'Penetration testing vs. adversary emulation.',
              'Patch testing: Test before production and verify the vulnerability is fixed.',
              'Configuration management: Centralized settings and enforcement.',
              'Maintenance windows: Scheduled maintenance, change management, rollback and continued monitoring.',
            ],
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly, or use “Reveal all” to review the full answer key.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which team is responsible for creating organizational cybersecurity policies?',
                options: ['Compliance', 'Governance', 'Risk Management', 'Security Operations Center'],
                answer: 1,
              },
              {
                q: 'Which team checks whether employees follow established policies?',
                options: ['Governance', 'Risk Management', 'Compliance', 'IT Support'],
                answer: 2,
              },
              {
                q: 'An organization shuts down a vulnerable application because the risk is too high. Which risk response is this?',
                options: ['Accept', 'Transfer', 'Mitigate', 'Avoid'],
                answer: 3,
              },
              {
                q: 'A company purchases cybersecurity insurance to protect itself financially against cyber incidents. Which risk response is this?',
                options: ['Transfer', 'Avoid', 'Accept', 'Mitigate'],
                answer: 0,
              },
              {
                q: 'What is the primary purpose of threat modeling?',
                options: [
                  'Install security patches',
                  'Identify potential threats and weaknesses in a system',
                  'Monitor employee productivity',
                  'Encrypt organizational data',
                ],
                answer: 1,
              },
              {
                q: 'A firewall blocks unauthorized traffic before it reaches a server. What type of control is this?',
                options: ['Detective', 'Corrective', 'Preventative', 'Responsive'],
                answer: 2,
              },
              {
                q: 'A security system records suspicious activities in log files. What type of control is this?',
                options: ['Preventative', 'Detective', 'Corrective', 'Compensating'],
                answer: 1,
              },
              {
                q: 'An organization restores damaged files using backups after a ransomware attack. What type of control is this?',
                options: ['Corrective', 'Preventative', 'Detective', 'Managerial'],
                answer: 0,
              },
              {
                q: 'An organization uses an alternative security solution because its primary security control cannot be implemented. What type of control is this?',
                options: ['Responsive', 'Detective', 'Compensating', 'Preventative'],
                answer: 2,
              },
              {
                q: 'A SOC analyst follows a predefined incident response playbook after confirming an attack. What type of control is this?',
                options: ['Corrective', 'Responsive', 'Preventative', 'Managerial'],
                answer: 1,
              },
              {
                q: 'What does the term attack surface describe?',
                options: [
                  'All security employees in an organization',
                  'All possible pathways attackers can use to gain unauthorized access',
                  'The physical location of company servers',
                  "The organization's firewall configuration",
                ],
                answer: 1,
              },
              {
                q: 'An analyst discovers network devices by examining packet captures. Which discovery technique is being used?',
                options: ['Active discovery', 'Edge discovery', 'Passive discovery', 'Vulnerability scanning'],
                answer: 2,
              },
              {
                q: "Which of the following helps reduce an organization's attack surface?",
                options: [
                  'Enabling unnecessary services',
                  'Using default passwords',
                  'Removing unused software',
                  'Disabling security monitoring',
                ],
                answer: 2,
              },
              {
                q: 'What is the main difference between penetration testing and adversary emulation?',
                options: [
                  'Penetration testing only examines physical security',
                  'Adversary emulation mimics specific real-world threat actors',
                  'Penetration testing does not identify vulnerabilities',
                  'Adversary emulation focuses only on patching',
                ],
                answer: 1,
              },
              {
                q: 'An organization offers financial rewards to security researchers who discover and report vulnerabilities. What is this called?',
                options: ['Threat modeling', 'Adversary emulation', 'Bug bounty', 'Risk transfer'],
                answer: 2,
              },
              {
                q: 'What is the primary purpose of patch testing?',
                options: [
                  'Improve employee productivity',
                  'Verify patches fix vulnerabilities without introducing new problems',
                  'Disable outdated security controls',
                  'Reduce network bandwidth',
                ],
                answer: 1,
              },
              {
                q: 'Which tool allows administrators to centrally define and enforce system configurations?',
                options: ['Packet Sniffer', 'SIEM', 'Configuration Management System', 'Vulnerability Scanner'],
                answer: 2,
              },
              {
                q: 'Which of the following is a configuration management tool?',
                options: ['Ansible', 'Wireshark', 'Nmap', 'Metasploit'],
                answer: 0,
              },
              {
                q: 'What is a rollback in change management?',
                options: [
                  'Installing a new security patch',
                  'Returning a system to its previous state after a failed change',
                  'Disabling security alerts',
                  'Updating firewall rules',
                ],
                answer: 1,
              },
              {
                q: 'Why should security monitoring continue during maintenance windows?',
                options: [
                  'To increase network traffic',
                  'To prevent administrators from making changes',
                  'To distinguish authorized maintenance activity from malicious activity',
                  'To disable unnecessary security alerts permanently',
                ],
                answer: 2,
              },
            ],
          },
          {
            type: 'callout',
            title: 'Study advice',
            tone: 'success',
            text: 'Memorize the definitions and practice identifying them from scenarios. CySA+ questions often test whether you can recognize the correct security concept from a real-world situation, rather than simply recalling a definition.',
          },
        ],
      },
    ],
  },

  // The remaining lessons are placeholders. Replace `status: 'coming'`
  // with 'available' and add sections as you write each summary.
  {
    id: 2,
    slug: 'threat-intelligence',
    title: 'Exploring Threat Intelligence and Threat Hunting Concepts',
    subtitle:
      'Understand threat actors, collect and analyze threat intelligence, and actively hunt for threats hiding in the environment.',
    objective: '1.4',
    status: 'available',
    minutes: 22,
    cheatSheet: [
      'ACTORS   Nation-state · Organized crime · Hacktivist · Insider · Script kiddie · Supply chain',
      'INTEL    Strategic · Operational — Timeliness · Relevancy · Accuracy',
      'HUNTING  Assume breach · IoC vs IoA · TTPs · Honeypot',
    ],
    sections: [
      {
        id: 'threat-actor-concepts',
        title: 'Threat Actor Concepts',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Threat Actor',
          },
          {
            type: 'definition',
            term: 'Threat actor',
            text: 'A person, group, or organization responsible for malicious activities.',
          },
          {
            type: 'paragraph',
            text: 'Threat actors may be motivated by:',
          },
          {
            type: 'list',
            items: ['Financial gain', 'Political objectives', 'Espionage', 'Causing damage'],
          },
          {
            type: 'table',
            headers: ['Type', 'Meaning'],
            rows: [
              [
                'Opportunistic',
                'Attacks targets without much planning, often using readily available tools',
              ],
              ['Targeted', 'Specifically planned against a particular organization or target'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Types of Threat Actors',
          },
          {
            type: 'table',
            headers: ['Threat Actor', 'Key Characteristics'],
            rows: [
              ['Nation-state', 'Government-sponsored; espionage, strategic advantage, or commercial goals'],
              ['Organized crime', 'Financial fraud, blackmail, and criminal profit'],
              ['Hacktivist', 'Attacks to promote a political or social agenda'],
              ['Insider threat', 'Someone with authorized access who causes harm intentionally or unintentionally'],
              ['Script kiddie', 'Uses existing hacking tools without necessarily understanding how they work'],
              ['Supply chain attacker', 'Compromises a vendor, supplier, or service provider to reach the target'],
            ],
          },
          {
            type: 'callout',
            title: 'Insider Threat — Important',
            tone: 'accent',
            text: 'Insiders can be intentional (knowingly cause harm) or unintentional (harm through mistakes, negligence, or being exploited).',
          },
          {
            type: 'paragraph',
            text: 'Examples of unintentional insider activity:',
          },
          {
            type: 'list',
            items: [
              'Misconfiguring a system.',
              'Clicking a phishing link.',
              'Using unauthorized software or cloud services (Shadow IT).',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Advanced Persistent Threat (APT)',
          },
          {
            type: 'definition',
            term: 'APT',
            text: 'Advanced cyber adversaries, often nation-states or organized crime groups.',
          },
          {
            type: 'paragraph',
            text: 'Key characteristics:',
          },
          {
            type: 'list',
            items: [
              'Highly resourced and skilled.',
              'Carefully researches targets.',
              'Uses sophisticated and often customized attacks.',
              'Operates stealthily.',
              'May remain in a network for months or longer.',
              'Attempts to maintain persistence.',
              'May use anti-forensics to remove evidence of its activity.',
            ],
          },
          {
            type: 'tip',
            text: 'APTs are associated with sophisticated, planned, persistent attacks — not simply random attacks using public tools.',
          },
          {
            type: 'definition',
            term: 'Anti-forensics',
            text: 'Actions taken by an attacker to remove or hide evidence of their activities.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Tactics, Techniques, and Procedures (TTPs)',
          },
          {
            type: 'paragraph',
            text: 'TTPs describe how threat actors conduct attacks.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Tactics', text: 'The attacker’s objective.' },
              { term: 'Techniques', text: 'How the attacker achieves the objective.' },
              { term: 'Procedures', text: 'The specific methods or steps used.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'TTPs help analysts identify attacker behavior, associate attacks with known threat groups, and improve detection and defense.',
          },
          {
            type: 'paragraph',
            text: 'The MITRE ATT&CK framework documents threat actor tactics and techniques.',
          },
        ],
      },
      {
        id: 'identifying-active-threats',
        title: 'Identifying Active Threats',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Open-Source Intelligence (OSINT)',
          },
          {
            type: 'definition',
            term: 'OSINT',
            text: 'The collection and analysis of publicly available information.',
          },
          {
            type: 'table',
            headers: ['Source', 'Information an attacker may discover'],
            rows: [
              ['Public records and search engines', 'IP ranges, contact details, addresses'],
              ['Social media', 'Employee details, routines, personal information'],
              ['HTML code', 'Server information, file paths, developer names'],
              ['Metadata', 'Document authors, usernames, and editing history'],
            ],
          },
          {
            type: 'paragraph',
            text: 'OSINT can help defenders understand what information about their organization is publicly exposed.',
          },
          {
            type: 'heading',
            level: 4,
            text: 'Defensive OSINT',
          },
          {
            type: 'paragraph',
            text: 'Defensive OSINT is used to identify potential threats before an attack occurs. Sources include:',
          },
          {
            type: 'list',
            items: [
              'Government cybersecurity bulletins.',
              'CERT.',
              'CSIRT.',
              'Deep and dark web monitoring.',
              'Internal logs and security data.',
            ],
          },
          {
            type: 'table',
            headers: ['CERT', 'CSIRT'],
            rows: [
              [
                'Focuses on coordinating and helping mitigate cybersecurity incidents',
                'A team responsible for responding to security incidents involving computer systems',
              ],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Threat Intelligence',
          },
          {
            type: 'definition',
            term: 'Threat intelligence',
            text: 'Information that has been collected, analyzed, and contextualized to identify and assess potential security threats.',
          },
          {
            type: 'table',
            headers: ['Type', 'Meaning'],
            rows: [
              ['Strategic', 'High-level view of threat trends, tactics, and the threat landscape'],
              ['Operational', 'Detailed information about specific threats, such as IoCs, malware analysis, and network forensics'],
            ],
          },
          {
            type: 'heading',
            level: 4,
            text: 'Three Important Threat Intelligence Attributes',
          },
          {
            type: 'table',
            headers: ['Attribute', 'Meaning'],
            rows: [
              ['Timeliness', 'Is the information current?'],
              ['Relevancy', 'Is it useful for this particular threat or organization?'],
              ['Accuracy', 'Is the information reliable and correct?'],
            ],
          },
          {
            type: 'tip',
            text: 'Remember: Timeliness, Relevancy, Accuracy.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'ISACs',
          },
          {
            type: 'definition',
            term: 'Information Sharing and Analysis Centers (ISACs)',
            text: 'Organizations that share cybersecurity information and best practices between organizations in specific critical infrastructure sectors.',
          },
          {
            type: 'paragraph',
            text: 'Examples of sectors: healthcare, financial services, aviation and government. ISACs provide industry-specific threat information from their members.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Threat Intelligence Sharing',
          },
          {
            type: 'paragraph',
            text: 'Organizations share threat information to improve:',
          },
          {
            type: 'list',
            items: [
              'Incident response.',
              'Vulnerability management.',
              'Risk management.',
              'Security engineering.',
            ],
          },
          {
            type: 'table',
            headers: ['Term', 'Meaning'],
            rows: [
              ['CTA', 'Cyber Threat Alliance; cybersecurity vendors share threat information'],
              ['AIS', 'Automated Indicator Sharing; shares machine-readable threat indicators and defensive measures'],
              ['STIX', 'Structured Threat Information eXpression; format for representing threat information'],
              ['TAXII', 'Trusted Automated eXchange of Indicator Information; protocol for exchanging threat information'],
              ['Confidence level', 'Helps analysts assess how much confidence to place in threat information'],
            ],
          },
        ],
      },
      {
        id: 'threat-hunting-concepts',
        title: 'Threat Hunting Concepts',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Threat Hunting',
          },
          {
            type: 'definition',
            term: 'Threat hunting',
            text: 'The active, systematic search for malicious activity within an organization’s environment.',
          },
          {
            type: 'callout',
            title: 'Assume breach',
            tone: 'warning',
            text: 'Threat hunting follows an “assume breach” mindset: assume an attacker may already be inside the network and search for evidence.',
          },
          {
            type: 'paragraph',
            text: 'Threat hunters:',
          },
          {
            type: 'list',
            items: [
              'Analyze logs and network traffic.',
              'Investigate abnormal behavior.',
              'Use threat intelligence.',
              'Look for known TTPs and IoCs.',
              'Investigate possible attacker movement within the network.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Threat hunting is primarily a manual process requiring analyst skills and experience.',
          },
          {
            type: 'definition',
            term: 'Lateral movement',
            text: 'When an attacker moves from one system to another within an environment after gaining initial access.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Indicators of Compromise (IoCs)',
          },
          {
            type: 'definition',
            term: 'IoC',
            text: 'A piece of evidence that may indicate a security incident or compromise.',
          },
          {
            type: 'paragraph',
            text: 'Examples:',
          },
          {
            type: 'list',
            items: [
              'Unusual outbound network traffic.',
              'Login from an unexpected location.',
              'Suspicious privileged account activity.',
              'Unusual DNS requests.',
              'Traffic to malicious IP addresses or domains.',
              'Unexpected system file changes.',
              'Unknown or suspicious files.',
            ],
          },
          {
            type: 'paragraph',
            text: 'IoCs can be found in system and application logs, network monitoring tools, endpoint protection tools and SIEM platforms.',
          },
          {
            type: 'callout',
            title: 'Important',
            tone: 'warning',
            text: 'An IoC does not automatically prove that a breach occurred. Analysts must validate it to determine whether it is a false positive, requires monitoring, or needs incident response.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'IoC vs. IoA',
          },
          {
            type: 'table',
            headers: ['IoC', 'IoA'],
            rows: [
              ['Indicator of Compromise', 'Indicator of Attack'],
              ['Focuses on evidence suggesting a compromise has occurred', 'Focuses on attacker activity while an attack is occurring'],
              ['Often associated with forensic evidence', 'Focuses on behavior and attack activity'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Decoy Methods',
          },
          {
            type: 'definition',
            term: 'Active defense',
            text: 'Uses offensive or deceptive actions to make attacks harder and increase the chance that an attacker exposes their methods or presence.',
          },
          {
            type: 'definition',
            term: 'Honeypot',
            text: 'A decoy system designed to attract malicious traffic away from production systems.',
          },
          {
            type: 'paragraph',
            text: 'Honeypots can provide early warning of attacks, collect information about attackers, reveal attacker techniques, and help assess the security team’s response.',
          },
          {
            type: 'paragraph',
            text: 'A high-interaction honeypot uses a complete operating system and can be more difficult for expert attackers to identify.',
          },
        ],
      },
      {
        id: 'exam-distinctions',
        title: 'Most Important Exam Distinctions',
        blocks: [
          {
            type: 'paragraph',
            text: 'If the question describes… think of…',
          },
          {
            type: 'table',
            headers: ['If the question describes…', 'Think of…'],
            rows: [
              ['Government-backed espionage', 'Nation-state'],
              ['Financial fraud and blackmail', 'Organized crime'],
              ['Political agenda or website defacement', 'Hacktivist'],
              ['Authorized user causing harm', 'Insider threat'],
              ['Attacker removes evidence', 'Anti-forensics'],
              ['Documented attacker methods', 'TTPs'],
              ['Publicly available information gathering', 'OSINT'],
              ['High-level threat trends', 'Strategic intelligence'],
              ['Specific threat details', 'Operational intelligence'],
              ['Actively searching for hidden threats', 'Threat hunting'],
              ['Assume the attacker is already inside', 'Threat hunting'],
              ['Evidence of possible compromise', 'IoC'],
              ['Attacker behavior during an attack', 'IoA'],
              ['Decoy system attracting attackers', 'Honeypot'],
              ['Industry-specific threat sharing', 'ISAC'],
              ['Machine-readable threat information exchange', 'STIX / TAXII'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Understand threat actor motivations, use TTPs to describe their methods, leverage OSINT and threat intelligence, and hunt for evidence of active threats.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly, or use “Reveal all” to review the full answer key.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which threat actor is most commonly associated with espionage and strategic advantage?',
                options: ['Script kiddie', 'Nation-state', 'Hacktivist', 'Insider threat'],
                answer: 1,
              },
              {
                q: 'A group attacks organizations to promote a political agenda. What type of threat actor is this?',
                options: ['Organized crime', 'Nation-state', 'Hacktivist', 'Script kiddie'],
                answer: 2,
              },
              {
                q: 'What is an unintentional insider threat?',
                options: [
                  'A government-sponsored attacker',
                  'An authorized user who causes harm through mistakes or negligence',
                  'A hacker using public tools',
                  'An attacker targeting a software vendor',
                ],
                answer: 1,
              },
              {
                q: 'What is a script kiddie?',
                options: [
                  'An expert who develops custom exploits',
                  'A government cyber operator',
                  'Someone who uses hacking tools without necessarily understanding how they work',
                  'An employee who misconfigures a system',
                ],
                answer: 2,
              },
              {
                q: 'Which activity is characteristic of an APT?',
                options: [
                  'Randomly scanning without a specific goal',
                  'Maintaining persistent access to a target network',
                  'Only using publicly available tools',
                  'Attacking only small organizations',
                ],
                answer: 1,
              },
              {
                q: 'What does anti-forensics mean?',
                options: [
                  'Collecting public information',
                  'Removing or hiding evidence of an attack',
                  'Detecting malware signatures',
                  'Sharing threat intelligence',
                ],
                answer: 1,
              },
              {
                q: 'What do TTPs describe?',
                options: [
                  'Threat actor motivations only',
                  'Security policies and procedures',
                  'How threat actors conduct attacks',
                  'Vulnerability severity scores',
                ],
                answer: 2,
              },
              {
                q: 'Which framework documents threat actor tactics and techniques?',
                options: ['MITRE ATT&CK', 'ITIL', 'COBIT', 'PCI DSS'],
                answer: 0,
              },
              {
                q: 'What is OSINT?',
                options: [
                  'Intelligence collected only from classified sources',
                  'Gathering and analyzing publicly available information',
                  'A malware detection tool',
                  'A network firewall technique',
                ],
                answer: 1,
              },
              {
                q: 'Which of the following is an example of OSINT?',
                options: [
                  'Analyzing confidential internal files without authorization',
                  'Reviewing publicly available employee information on social media',
                  'Installing a firewall',
                  'Patching a server',
                ],
                answer: 1,
              },
              {
                q: 'Which type of threat intelligence provides a high-level view of threat trends?',
                options: ['Operational', 'Tactical', 'Strategic', 'Forensic'],
                answer: 2,
              },
              {
                q: 'Which type of threat intelligence includes specific details such as IoCs and malware analysis?',
                options: ['Strategic', 'Operational', 'Public', 'Administrative'],
                answer: 1,
              },
              {
                q: 'Which three attributes are important for threat intelligence data?',
                options: [
                  'Cost, speed, and size',
                  'Timeliness, relevancy, and accuracy',
                  'Confidentiality, integrity, and availability',
                  'Detection, prevention, and recovery',
                ],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of an ISAC?',
                options: [
                  'To sell cybersecurity software',
                  'To share sector-specific cybersecurity information and best practices',
                  'To conduct penetration tests',
                  "To replace an organization's SOC",
                ],
                answer: 1,
              },
              {
                q: 'What does TAXII provide?',
                options: [
                  'A framework for threat actor behavior',
                  'A protocol for exchanging threat information',
                  'A method for removing malware',
                  'A vulnerability scoring system',
                ],
                answer: 1,
              },
              {
                q: 'What mindset does threat hunting follow?',
                options: [
                  'Trust all internal network activity',
                  'Assume breach',
                  'Ignore low-level alerts',
                  'Focus only on known malware signatures',
                ],
                answer: 1,
              },
              {
                q: 'What is lateral movement?',
                options: [
                  'An attacker deleting evidence',
                  'An attacker moving from one system to another after gaining access',
                  'A security analyst collecting OSINT',
                  'A user changing their password',
                ],
                answer: 1,
              },
              {
                q: 'What is an Indicator of Compromise (IoC)?',
                options: [
                  'Proof that every system is secure',
                  'Evidence that may indicate a security incident or compromise',
                  'A security policy',
                  'A type of threat actor',
                ],
                answer: 1,
              },
              {
                q: 'What is the difference between an IoC and an IoA?',
                options: [
                  'IoCs identify attacker behavior during an attack; IoAs identify forensic evidence afterward',
                  'IoCs indicate possible compromise; IoAs focus on attacker activity during an attack',
                  'They mean exactly the same thing',
                  'IoAs are used only for OSINT',
                ],
                answer: 1,
              },
              {
                q: 'What is the purpose of a honeypot?',
                options: [
                  'To store sensitive production data',
                  'To attract attackers to a decoy system and collect information about their activity',
                  'To replace a firewall',
                  'To automatically patch vulnerable systems',
                ],
                answer: 1,
              },
            ],
          },
          {
            type: 'callout',
            title: 'Study advice',
            tone: 'success',
            text: 'Focus on recognizing actors, TTPs, intelligence types and IoCs from exam scenarios. CySA+ questions often describe a situation and ask you to identify the matching concept.',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    slug: 'system-network-architecture',
    title: 'Important System and Network Architecture Concepts',
    subtitle:
      'Explore hardening, virtualization, cloud and software-defined networks, identity and access management, and the tools that keep operations visible.',
    objective: '1.1',
    status: 'available',
    minutes: 26,
    cheatSheet: [
      'HARDEN     Reduce attack surface · STIGs · CIS Benchmarks',
      'ARCH       Type I on hardware · Containers share kernel · SDN control plane',
      'IAM        Know · Have · Are · SSO needs MFA · SAML uses XML · CASB',
      'VISIBILITY DLP · PKI · SSL inspection · Syslog 0 = most severe',
    ],
    sections: [
      {
        id: 'system-network-architecture',
        title: 'System & Network Architecture',
        blocks: [
          {
            type: 'definition',
            term: 'System hardening',
            text: 'Improves security by reducing a system’s attack surface.',
          },
          {
            type: 'paragraph',
            text: 'Common hardening practices:',
          },
          {
            type: 'list',
            items: [
              'Disable unnecessary services.',
              'Limit user privileges.',
              'Apply operating system patches.',
              'Restrict access to sensitive files and configurations.',
            ],
          },
          {
            type: 'callout',
            title: 'Two hardening references',
            tone: 'info',
            text: 'DoD STIGs and CIS Benchmarks provide recommended secure configuration settings.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Windows Registry',
          },
          {
            type: 'paragraph',
            text: 'The Windows Registry stores operating system, hardware and application configuration information.',
          },
          {
            type: 'table',
            headers: ['Registry key', 'Purpose'],
            rows: [
              ['HKLM (HKEY_LOCAL_MACHINE)', 'System-wide settings'],
              ['HKEY_USERS', 'Settings for individual user profiles'],
              ['HKEY_CURRENT_USER', 'Settings for the currently logged-in user'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Important registry files:',
          },
          {
            type: 'table',
            headers: ['File', 'Purpose'],
            rows: [
              ['SAM', 'Stores local account usernames'],
              ['SECURITY', 'Linked to the security database of the logged-on domain'],
              ['SOFTWARE', 'Software and Windows settings'],
              ['SYSTEM', 'Driver and file system settings'],
              ['DEFAULT', 'LocalSystem account profile settings'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Linux Configuration Files',
          },
          {
            type: 'paragraph',
            text: 'Unlike Windows, Linux does not use a central registry database. Configuration files are usually stored under /etc; other common locations include /usr, /opt and /var.',
          },
          {
            type: 'table',
            headers: ['Format', 'Description'],
            rows: [
              ['INI', 'Uses key-value pairs with ='],
              ['XML', 'Uses tags similar to HTML'],
              ['YAML', 'Uses : and indentation'],
              ['JSON', 'Uses {} and []'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Virtualization and Containers',
          },
          {
            type: 'definition',
            term: 'Virtualization',
            text: 'Allows multiple virtual machines (VMs) to run on one physical server using a hypervisor.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Type I hypervisor', text: 'Runs directly on physical hardware; common in enterprise environments.' },
              { term: 'Type II hypervisor', text: 'Runs as an application on an existing operating system; common in test labs.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Containers share the host operating system’s kernel, isolate applications and their resources, and do not require a hypervisor. Docker is a common example.',
          },
          {
            type: 'definition',
            term: 'Application virtualization',
            text: 'Applications run on a server but appear to users as if they are running locally.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Cloud Deployment Models',
          },
          {
            type: 'table',
            headers: ['Model', 'Description'],
            rows: [
              ['Public cloud', 'Hosted by a third-party provider and accessed over the internet'],
              ['Private cloud', 'Built and managed by an organization using its own infrastructure'],
              ['Hybrid cloud', 'Combines public and private cloud resources'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Hybrid cloud lets organizations keep sensitive data in private infrastructure while using public cloud resources for scalability.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Serverless Computing',
          },
          {
            type: 'paragraph',
            text: 'Serverless computing runs applications using cloud-hosted functions and microservices rather than requiring organizations to manage their own servers.',
          },
          {
            type: 'list',
            items: [
              'The provider manages the underlying infrastructure.',
              'Billing is generally based on execution time.',
              'Containers can be created to execute code and then destroyed.',
              'Organizations depend heavily on the service provider.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Network Segmentation and SDN',
          },
          {
            type: 'definition',
            term: 'Network segmentation',
            text: 'Divides a large network into smaller networks to improve security and performance and limit the spread of malicious traffic.',
          },
          {
            type: 'list',
            items: [
              'Physical: separate switches, routers and cabling.',
              'Virtual: software creates isolated virtual networks.',
              'Logical: uses VLANs to divide a network logically.',
            ],
          },
          {
            type: 'definition',
            term: 'Software-Defined Networking (SDN)',
            text: 'Uses centralized software control to manage network traffic and devices.',
          },
          {
            type: 'table',
            headers: ['Plane', 'Responsibility'],
            rows: [
              ['Control plane', 'Makes decisions about traffic routing and security'],
              ['Data plane', 'Handles actual traffic switching and routing'],
              ['Management plane', 'Monitors network status and traffic conditions'],
            ],
          },
          {
            type: 'pairs',
            items: [
              { term: 'Northbound API', text: 'Connects SDN applications to the controller.' },
              { term: 'Southbound API', text: 'Connects the controller to network devices.' },
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Zero Trust and SASE',
          },
          {
            type: 'paragraph',
            text: 'Zero Trust Architecture (ZTA) assumes nothing should automatically be trusted.',
          },
          {
            type: 'list',
            items: [
              'Continuously verifies and authorizes access.',
              'Requires authentication of users, devices and applications.',
              'Grants only the access necessary to do the task.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Trends driving Zero Trust: cloud adoption, remote work, mobile devices, outsourcing and contracting, and wireless networks.',
          },
          {
            type: 'definition',
            term: 'SASE (Secure Access Service Edge)',
            text: 'Combines networking and security services into a cloud-delivered service that provides secure access regardless of user location.',
          },
          {
            type: 'paragraph',
            text: 'SASE integrates services such as IAM, secure web gateways and Zero Trust network access.',
          },
        ],
      },
      {
        id: 'iam',
        title: 'Identity & Access Management (IAM)',
        blocks: [
          {
            type: 'definition',
            term: 'IAM',
            text: 'Ensures that the right people have access to the right resources at the right time.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Authentication Factors',
          },
          {
            type: 'table',
            headers: ['Factor', 'Meaning', 'Example'],
            rows: [
              ['Something you know', 'Knowledge', 'Password or PIN'],
              ['Something you have', 'Possession', 'Smart card or token'],
              ['Something you are', 'Biometrics', 'Fingerprint or facial recognition'],
            ],
          },
          {
            type: 'pairs',
            items: [
              { term: 'MFA', text: 'Multifactor Authentication uses at least two different authentication factors.' },
              { term: '2FA', text: 'Uses two authentication factors.' },
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Two-Step Verification',
          },
          {
            type: 'paragraph',
            text: 'A temporary code is sent through another channel, such as SMS, phone call, push notification or email.',
          },
          {
            type: 'definition',
            term: 'In-band authentication',
            text: 'Authentication takes place through the same system requesting authentication.',
          },
          {
            type: 'definition',
            term: 'Passwordless authentication',
            text: 'Allows users to authenticate without entering a password, using biometrics or one-time codes.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Single Sign-On (SSO)',
          },
          {
            type: 'definition',
            term: 'SSO',
            text: 'Allows users to access multiple systems and applications using one set of credentials.',
          },
          {
            type: 'tip',
            text: 'Main SSO risk: if credentials are compromised, attackers may gain access to multiple resources. Combine SSO with MFA.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Privileged Access Management (PAM)',
          },
          {
            type: 'paragraph',
            text: 'PAM controls, secures, monitors and audits privileged accounts. It can:',
          },
          {
            type: 'list',
            items: [
              'Store privileged credentials securely.',
              'Require additional authentication.',
              'Track who accesses privileged credentials.',
              'Log privileged account activity.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Federation and Trust Methods',
          },
          {
            type: 'definition',
            term: 'Federation',
            text: 'Allows an organization to trust identities managed by another network or organization.',
          },
          {
            type: 'table',
            headers: ['Technology', 'Purpose'],
            rows: [
              ['OpenID', 'Allows users to authenticate through a participating identity provider'],
              ['SAML', 'Exchanges authentication and authorization information using XML'],
              ['Shibboleth', 'Federated identity method based on SAML, often used by universities'],
              ['Transitive trust', 'If A trusts B and B trusts C, then A trusts C'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Cloud Access Security Broker (CASB)',
          },
          {
            type: 'definition',
            term: 'CASB',
            text: 'Software that mediates and manages access to cloud services.',
          },
          {
            type: 'paragraph',
            text: 'CASB functions include enforcing access controls, scanning for malware, monitoring user activity, preventing unauthorized cloud access and helping prevent data exfiltration.',
          },
          {
            type: 'table',
            headers: ['Method', 'Description'],
            rows: [
              ['Forward proxy', 'Positioned at the client network edge'],
              ['Reverse proxy', 'Positioned at the cloud network edge'],
              ['API-based', 'Uses cloud service APIs to enforce security policies'],
            ],
          },
        ],
      },
      {
        id: 'operational-visibility',
        title: 'Maintaining Operational Visibility',
        blocks: [
          {
            type: 'paragraph',
            text: 'Operational visibility helps security teams identify, contain and protect organizational data, and detect unauthorized access.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Data Loss Prevention (DLP)',
          },
          {
            type: 'definition',
            term: 'DLP',
            text: 'Discovers and classifies data, then enforces policies to prevent unauthorized viewing or transfer.',
          },
          {
            type: 'table',
            headers: ['Component', 'Purpose'],
            rows: [
              ['Policy Server', 'Configures policies and records incidents'],
              ['Endpoint Agents', 'Enforce policies on client computers'],
              ['Network Agents', 'Scan network communications'],
            ],
          },
          {
            type: 'paragraph',
            text: 'DLP can prevent sensitive data from being transferred through USB devices, email, instant messaging, social media, printing and Remote Desktop Protocol (RDP).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'DLP Remediation Methods',
          },
          {
            type: 'table',
            headers: ['Method', 'Meaning'],
            rows: [
              ['Alert only', 'Allows the action but records and reports the incident'],
              ['Block', 'Prevents the action but keeps the original file accessible'],
              ['Quarantine', 'Denies access to the original file'],
              ['Tombstone', 'Quarantines the original file and replaces it with a notice explaining the violation'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important Data Types',
          },
          {
            type: 'table',
            headers: ['Data type', 'Meaning'],
            rows: [
              ['PII', 'Personally Identifiable Information; identifies an individual'],
              ['Sensitive PII', 'More sensitive personal information requiring stricter protection'],
              ['PHI', 'Protected Health Information'],
              ['PIFI', 'Personal Identifiable Financial Information'],
              ['CHD', 'Cardholder Data, such as card number, expiration date and CVV'],
              ['IP', 'Intellectual Property, such as patents, copyrights and trade secrets'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Public Key Infrastructure (PKI)',
          },
          {
            type: 'paragraph',
            text: 'PKI provides tools for public and private key management, digital signatures, authentication, integrity checks and non-repudiation. Digital certificates are issued by trusted Certificate Authorities (CAs) and are essential to HTTPS communication.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SSL Inspection',
          },
          {
            type: 'paragraph',
            text: 'SSL inspection examines encrypted HTTPS traffic by:',
          },
          {
            type: 'steps',
            items: [
              'Intercepting encrypted traffic.',
              'Decrypting it.',
              'Inspecting it for threats.',
              'Re-encrypting and forwarding it.',
            ],
          },
          {
            type: 'paragraph',
            text: 'It helps detect threats hidden inside encrypted traffic and identify invalid certificates.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Logging Concepts',
          },
          {
            type: 'definition',
            term: 'Log ingestion',
            text: 'Collecting logs from multiple systems and storing them centrally for analysis.',
          },
          {
            type: 'definition',
            term: 'Time synchronization',
            text: 'Ensures systems have accurate time using sources such as NTP, atomic clocks or GPS. This helps establish the correct order of events.',
          },
          {
            type: 'paragraph',
            text: 'Common logging levels:',
          },
          {
            type: 'table',
            headers: ['Level', 'Meaning'],
            rows: [
              ['DEBUG', 'Debugging information'],
              ['INFO', 'Informational messages'],
              ['WARNING', 'Potential problem'],
              ['ERROR', 'Serious problem'],
              ['CRITICAL', 'Critical problem'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Syslog severity levels range from 0 to 7: 0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational and 7 Debug.',
          },
          {
            type: 'tip',
            text: 'Remember: 0 is the most severe; 7 is the least severe.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly — some questions allow more than one choice.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is the primary purpose of system hardening?',
                options: [
                  'Increasing application functionality',
                  'Removing user authentication',
                  'Increasing network bandwidth',
                  'Reducing the attack surface',
                ],
                answer: 3,
              },
              {
                q: 'Where are Linux configuration files generally located?',
                options: ['/var', '/bin', '/etc', '/tmp'],
                answer: 2,
              },
              {
                q: 'Which Windows Registry key governs system-wide settings?',
                options: [
                  'HKEY_CURRENT_USER',
                  'HKEY_USERS',
                  'HKEY_LOCAL_MACHINE',
                  'NTUSER.DAT',
                ],
                answer: 2,
              },
              {
                q: 'A company wants a hypervisor that runs directly on physical server hardware. Which type should it use?',
                options: ['Type II', 'Container virtualization', 'Application virtualization', 'Type I'],
                answer: 3,
              },
              {
                q: 'What is a key difference between containers and virtual machines?',
                options: [
                  'Containers require separate physical servers',
                  'Containers share the host operating system kernel',
                  'Containers require a separate hypervisor for every application',
                  'Containers always run different guest operating systems',
                ],
                answer: 1,
              },
              {
                q: 'An organization keeps sensitive data in its private cloud but uses public cloud resources for nonsensitive workloads. Which deployment model is this?',
                options: ['Hybrid cloud', 'Private cloud', 'Public cloud', 'Serverless cloud'],
                answer: 0,
              },
              {
                q: 'In an SDN architecture, which plane makes decisions about traffic prioritization, security and switching?',
                options: ['Application plane', 'Control plane', 'Data plane', 'Management plane'],
                answer: 1,
              },
              {
                q: "Zero Trust assumes that users and devices inside an organization's network can automatically be trusted.",
                options: ['True', 'False'],
                answer: 1,
              },
              {
                q: 'Which SDN API connects the controller to network appliances and devices?',
                options: ['Northbound API', 'Public API', 'Management API', 'Southbound API'],
                answer: 3,
              },
              {
                q: 'Which authentication factor does a fingerprint represent?',
                options: ['Something you have', 'Something you know', 'Something you are', 'Something you access'],
                answer: 2,
              },
              {
                q: 'What is the main purpose of Privileged Access Management (PAM)?',
                options: [
                  'Managing network traffic routes',
                  'Managing public cloud billing',
                  'Replacing all user passwords with biometrics',
                  'Controlling and monitoring privileged identities',
                ],
                answer: 3,
              },
              {
                q: 'Which technology uses XML to exchange identity assertions in federated authentication?',
                options: ['OpenID', 'SAML', 'CASB', 'Shibboleth'],
                answer: 1,
              },
              {
                q: 'A company wants to mediate employee access to cloud services, monitor activity and scan for malware. Which solution is designed for this?',
                options: ['DLP', 'CASB', 'PAM', 'PKI'],
                answer: 1,
              },
              {
                q: 'Which of the following are valid CASB implementation methods? Select every correct answer.',
                options: [
                  'Forward proxy',
                  'API-based',
                  'Reverse proxy',
                  'Physical segmentation',
                ],
                answer: 0,
                answers: [0, 1, 2],
              },
              {
                q: 'Which DLP remediation method denies users access to the original file, potentially by encrypting or moving it?',
                options: ['Block', 'Alert only', 'Quarantine', 'Tombstone'],
                answer: 2,
              },
              {
                q: "Which data classification refers to information about an individual's past, present or future health and related payments?",
                options: ['CHD', 'PII', 'IP', 'PHI'],
                answer: 3,
              },
              {
                q: 'What is the main purpose of SSL inspection?',
                options: [
                  'Replacing all digital certificates',
                  'Inspecting encrypted HTTPS traffic for threats',
                  'Synchronizing system clocks',
                  'Preventing all encrypted communication',
                ],
                answer: 1,
              },
              {
                q: 'Why is time synchronization important when analyzing logs from multiple systems?',
                options: [
                  'It encrypts log records',
                  'It removes duplicate log entries',
                  'It reduces the size of log files',
                  'It establishes a clear event order',
                ],
                answer: 3,
              },
              {
                q: 'In Syslog severity levels, level 0 represents the least severe messages and level 7 represents the most severe.',
                options: ['True', 'False'],
                answer: 1,
              },
              {
                q: 'Which PKI entity issues digital certificates that establish trust in public keys?',
                options: [
                  'Certificate Authority (CA)',
                  'Endpoint agent',
                  'Network agent',
                  'Identity provider',
                ],
                answer: 0,
              },
            ],
          },
          {
            type: 'callout',
            title: 'Study advice',
            tone: 'success',
            text: 'Focus on recognizing where each technology fits: architecture and cloud models, authentication and federation, and the visibility tools that protect data and log activity.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    slug: 'process-improvement',
    title: 'Process Improvement in Security Operations',
    subtitle:
      'Understand automation, SIEM and SOAR, threat intelligence coordination, and the technologies that make security operations more efficient.',
    objective: '1.5',
    status: 'available',
    minutes: 20,
    cheatSheet: [
      'SIEM      Collects & analyzes logs · generates alerts',
      'SOAR      Playbooks · automates investigation and response',
      'ENRICH    Combine data from multiple sources',
      'TOOLS     Single pane of glass · API communicates · Webhook on event',
    ],
    sections: [
      {
        id: 'automation',
        title: 'Automation in Security Operations',
        blocks: [
          {
            type: 'definition',
            term: 'Automation',
            text: 'Uses scripts, software tools and data interfaces to perform security tasks with minimal human involvement.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Benefits of Automation',
          },
          {
            type: 'list',
            items: [
              'Reduces manual work and operator fatigue.',
              'Improves accuracy and consistency.',
              'Reduces human error.',
              'Speeds up threat detection and incident response.',
              'Helps security teams become more proactive.',
              'Reduces operational costs.',
              'Frees security analysts to focus on strategic tasks.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Automation Best Practices',
          },
          {
            type: 'list',
            items: [
              'Not every task is suitable for automation.',
              'Automated routines must be managed and periodically tested.',
              'Track changes made to automation.',
              'Protect automation methods against unauthorized access or modification.',
              'Thoroughly test new or modified automation before deployment.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Automated Defense Systems',
          },
          {
            type: 'paragraph',
            text: 'Automated defense systems detect, analyze and respond to cyber threats. Examples include:',
          },
          {
            type: 'list',
            items: [
              'Intrusion Prevention Systems (IPS).',
              'Endpoint protection software.',
              'Email content blocking.',
              'Data Loss Prevention (DLP).',
            ],
          },
        ],
      },
      {
        id: 'siem-vs-soar',
        title: 'SIEM vs. SOAR',
        blocks: [
          {
            type: 'definition',
            term: 'SIEM — Security Information and Event Management',
            text: 'Automates the collection and analysis of security-related data, particularly logs.',
          },
          {
            type: 'paragraph',
            text: 'Its purpose is to collect security events and logs, identify suspicious activities, analyze security threats and generate alerts for security analysts.',
          },
          {
            type: 'callout',
            title: 'False positives',
            tone: 'warning',
            text: 'Alerts that incorrectly identify normal activity as suspicious, wasting analysts’ time and resources.',
          },
          {
            type: 'definition',
            term: 'SOAR — Security Orchestration, Automation, and Response',
            text: 'Automates the identification, analysis and response to security threats, often using alerts generated by SIEM.',
          },
          {
            type: 'definition',
            term: 'Playbook',
            text: 'A collection of predefined tasks that are automatically executed in response to a particular alert.',
          },
          {
            type: 'paragraph',
            text: 'SOAR can extract information from alerts, analyze events using scripts and API integrations, communicate with other security tools, automatically resolve well-defined incidents, and perform automated analysis before sending complicated incidents to analysts.',
          },
          {
            type: 'table',
            headers: ['SIEM', 'SOAR'],
            rows: [
              ['Collects and analyzes security logs.', 'Automates security responses.'],
              ['Detects suspicious activity.', 'Executes predefined playbooks.'],
              ['Generates alerts.', 'Processes SIEM alerts.'],
              ['Helps identify threats.', 'Helps investigate and respond to threats.'],
            ],
          },
          {
            type: 'tip',
            text: 'SIEM detects and alerts. SOAR automates investigation and response.',
          },
        ],
      },
      {
        id: 'automation-candidates',
        title: 'Identifying Tasks Suitable for Automation',
        blocks: [
          {
            type: 'paragraph',
            text: 'SOC teams can identify automation opportunities by evaluating:',
          },
          {
            type: 'table',
            headers: ['Method', 'Explanation'],
            rows: [
              ['Analyze workflows', 'Identify repetitive and time-consuming tasks.'],
              ['Evaluate time-to-detection', 'Automate tasks causing delays in detection or response.'],
              ['Identify high-risk areas', 'Automate important security activities such as vulnerability scanning.'],
              ['Consider task frequency', 'Frequently performed tasks are good automation candidates.'],
              ['Evaluate benefits', 'Look for improvements in accuracy, speed and reduced manual effort.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Examples of suitable tasks: log analysis, malware scanning, data aggregation, threat hunting and vulnerability scanning.',
          },
        ],
      },
      {
        id: 'coordination-intelligence',
        title: 'Team Coordination & Threat Intelligence',
        blocks: [
          {
            type: 'paragraph',
            text: 'Effective SOC coordination requires strong communication between team members, effective information sharing, established incident-handling procedures, effective alert management, and collaboration between analysts, engineers and incident responders.',
          },
          {
            type: 'definition',
            term: 'Orchestrating threat intelligence data',
            text: 'Combining and analyzing information from different sources to understand threats better.',
          },
          {
            type: 'definition',
            term: 'Data enrichment',
            text: 'Combining and analyzing data from different sources to gain a more complete understanding of the threat landscape.',
          },
          {
            type: 'paragraph',
            text: 'Benefits include:',
          },
          {
            type: 'list',
            items: [
              'Detecting new threats and IOCs automatically.',
              'Improving incident response times.',
              'Supporting threat hunting.',
              'Identifying emerging attack trends.',
              'Helping prioritize security resources.',
              'Improving collaboration between departments.',
            ],
          },
        ],
      },
      {
        id: 'security-operations-technology',
        title: 'Technology for Security Operations',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Single Pane of Glass',
          },
          {
            type: 'definition',
            term: 'Single Pane of Glass',
            text: 'A unified view of a computer network or system through one graphical interface.',
          },
          {
            type: 'paragraph',
            text: 'It allows security teams to monitor security systems from one place, manage and control different services, view security incidents and events, automate workflows and respond to threats more efficiently.',
          },
          {
            type: 'tip',
            text: 'One interface to monitor and manage multiple systems.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Application Programming Interface (API)',
          },
          {
            type: 'definition',
            term: 'API',
            text: 'A set of functions and procedures that allows two or more applications to communicate. APIs let security tools exchange information and perform automated actions.',
          },
          {
            type: 'paragraph',
            text: 'Example: a SOAR platform submits a suspicious URL to VirusTotal through its API to check whether it is malicious.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Webhooks',
          },
          {
            type: 'definition',
            term: 'Webhook',
            text: 'An automated message sent from one application to another when a specific event occurs.',
          },
          {
            type: 'paragraph',
            text: 'Webhooks can trigger automated actions such as sending an email, updating a database or notifying another application.',
          },
          {
            type: 'tip',
            text: 'An event occurs → webhook sends an automated message.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Plugins and Apps',
          },
          {
            type: 'paragraph',
            text: 'Plugins, add-ons and apps extend the functionality of existing security tools and let organizations customize software to their infrastructure and requirements. Some are free, while others require additional licensing.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is one of the main benefits of automation in security operations?',
                options: [
                  'Increasing manual workloads',
                  'Reducing human error and improving efficiency',
                  'Eliminating the need for security analysts',
                  'Disabling security monitoring',
                ],
                answer: 1,
              },
              {
                q: 'Which of the following is an example of an automated defense system?',
                options: [
                  'Word processor',
                  'Intrusion Prevention System (IPS)',
                  'Spreadsheet application',
                  'File compression tool',
                ],
                answer: 1,
              },
              {
                q: 'What does SIEM primarily automate?',
                options: [
                  'Employee recruitment',
                  'Collection and analysis of security-related data',
                  'Physical building access',
                  'Software development',
                ],
                answer: 1,
              },
              {
                q: 'What is a false positive in SIEM?',
                options: [
                  'A real attack that was successfully detected',
                  'An alert that incorrectly identifies normal activity as suspicious',
                  'A security event that was ignored',
                  'An attack that bypasses security controls',
                ],
                answer: 1,
              },
              {
                q: 'What does SOAR stand for?',
                options: [
                  'Security Operations and Automated Recovery',
                  'Security Orchestration, Automation, and Response',
                  'System Operations and Risk Assessment',
                  'Security Organization and Analysis Reporting',
                ],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of a SOAR playbook?',
                options: [
                  'Store employee passwords',
                  'Define predefined tasks to execute in response to security events',
                  "Replace the organization's network",
                  'Disable SIEM alerts',
                ],
                answer: 1,
              },
              {
                q: 'How does SOAR typically interact with SIEM?',
                options: [
                  'SOAR replaces SIEM completely.',
                  'SIEM receives alerts from SOAR only.',
                  'SOAR processes alerts generated by SIEM.',
                  'SIEM and SOAR cannot communicate.',
                ],
                answer: 2,
              },
              {
                q: 'Which task is a good candidate for automation?',
                options: [
                  'A task performed once every ten years',
                  'Frequently performed log analysis',
                  'Making strategic business decisions',
                  'Conducting employee performance reviews',
                ],
                answer: 1,
              },
              {
                q: 'Why should automated routines be periodically tested?',
                options: [
                  'To increase manual work',
                  'To ensure they continue operating as intended',
                  'To prevent security teams from using them',
                  'To remove all automation tools',
                ],
                answer: 1,
              },
              {
                q: 'Which activity helps SOC teams identify automation opportunities?',
                options: [
                  'Ignoring repetitive tasks',
                  'Analyzing workflows for time-consuming activities',
                  'Removing incident response procedures',
                  'Disabling security alerts',
                ],
                answer: 1,
              },
              {
                q: 'What is data enrichment?',
                options: [
                  'Deleting unnecessary security information',
                  'Combining and analyzing data from different sources',
                  'Encrypting every network connection',
                  'Removing threat intelligence feeds',
                ],
                answer: 1,
              },
              {
                q: 'What is one benefit of orchestrating threat intelligence data?',
                options: [
                  'Reducing communication between departments',
                  'Improving threat detection and incident response',
                  'Preventing all cyberattacks',
                  'Eliminating the need for threat hunting',
                ],
                answer: 1,
              },
              {
                q: 'Why is team coordination important in a SOC?',
                options: [
                  'It prevents analysts from sharing information.',
                  'It improves collaboration and incident response.',
                  'It removes the need for procedures.',
                  'It ensures every analyst works independently.',
                ],
                answer: 1,
              },
              {
                q: 'What does Single Pane of Glass mean?',
                options: [
                  'A system that blocks all external network traffic',
                  'A unified interface for monitoring and managing multiple systems',
                  'A method for encrypting files',
                  'A tool for creating user accounts only',
                ],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of an API?',
                options: [
                  'To physically connect network devices',
                  'To allow applications to communicate with each other',
                  'To prevent all unauthorized logins',
                  'To replace operating systems',
                ],
                answer: 1,
              },
              {
                q: 'A SOAR platform submits a suspicious URL to VirusTotal to check its reputation. What technology makes this communication possible?',
                options: ['Webhook', 'API', 'Firewall', 'Hypervisor'],
                answer: 1,
              },
              {
                q: 'What are webhooks?',
                options: [
                  'Physical network connections',
                  'Automated messages sent between applications when specific events occur',
                  'Tools used only for malware removal',
                  'Methods for manually reviewing logs',
                ],
                answer: 1,
              },
              {
                q: 'An application automatically sends a notification to another application whenever a new security incident is created. What technology is being used?',
                options: ['Webhook', 'Hypervisor', 'Registry', 'VLAN'],
                answer: 0,
              },
              {
                q: 'What is the purpose of plugins and add-ons in security tools?',
                options: [
                  'Reduce software functionality',
                  'Extend and customize existing software functionality',
                  'Replace all security processes',
                  'Prevent applications from communicating',
                ],
                answer: 1,
              },
              {
                q: 'Which statement best describes the relationship between SIEM and SOAR?',
                options: [
                  'SIEM automates responses, while SOAR only collects logs.',
                  'SIEM collects and analyzes security data, while SOAR automates investigation and response.',
                  'Both are used exclusively for network segmentation.',
                  'They perform exactly the same function.',
                ],
                answer: 1,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'SIEM: collects and analyzes logs, then generates alerts.',
              'SOAR: uses playbooks to automate investigation and response.',
              'Data enrichment: combines information from multiple sources.',
              'Single Pane of Glass: one interface to monitor and manage multiple systems.',
              'API vs. Webhook: APIs allow applications to communicate; webhooks send automated messages when specific events occur.',
            ],
          },
          {
            type: 'callout',
            title: 'Study advice',
            tone: 'success',
            text: 'Practice telling SIEM and SOAR apart in scenarios, and remember the difference between an API request and an event-driven webhook.',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    slug: 'vulnerability-scanning',
    title: 'Implementing Vulnerability Scanning Methods',
    subtitle:
      'Understand compliance frameworks, scanning methods, hardening baselines and the special considerations for operational technology.',
    objective: '2.1',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'SCAN   Active interacts · Passive observes · Credentialed authenticates',
      'FIND   Discovery = what devices · Fingerprint = what exactly',
      'CODE   Static = no execution · Dynamic = running · Fuzz = malformed data',
      'OT     ICS automates · SCADA multi-site · PLC uses Ladder Logic',
    ],
    sections: [
      {
        id: 'compliance-requirements',
        title: 'Compliance Requirements',
        blocks: [
          {
            type: 'pairs',
            items: [
              { term: 'Regulations', text: 'Legal requirements that organizations must follow.' },
              { term: 'Standards', text: 'Detailed guidelines and best practices explaining how to meet requirements.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'For example, FISMA is legislation that references NIST publications to help define security requirements.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important Industry Organizations',
          },
          {
            type: 'table',
            headers: ['Organization', 'Purpose'],
            rows: [
              ['NIST', 'Publishes cybersecurity standards, guidance and best practices.'],
              ['ISO', 'Publishes international standards, including the ISO 27000 family.'],
              ['CIS', 'Develops security configuration benchmarks and Critical Security Controls.'],
              ['OWASP', 'Improves web application security through tools, guides and research.'],
              ['PCI SSC', 'Maintains PCI DSS payment card security requirements.'],
              ['CSA', 'Maintains the STAR cloud security assessment registry.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Important NIST publications: NIST SP 800-53 (Security and Privacy Controls) and FIPS 199 (Security Categorization of Federal Information and Information Systems).',
          },
          {
            type: 'paragraph',
            text: 'ISO 27000 family: ISO 27002 (security controls), ISO 27017/27018 (cloud security), ISO 27701 (personal data and privacy) and ISO 27001 (Information Security Management).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'GDPR — General Data Protection Regulation',
          },
          {
            type: 'paragraph',
            text: 'Protects personal data relating to individuals in the European Union. It applies to organizations offering services to EU entities or collecting and analyzing data about people located in the EU, regardless of where the organization operates.',
          },
          {
            type: 'steps',
            items: [
              'Lawfulness, fairness and transparency.',
              'Purpose limitation.',
              'Data minimization.',
              'Accuracy.',
              'Storage limitation.',
              'Integrity and confidentiality.',
              'Accountability.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'COPPA — Children’s Online Privacy Protection Act',
          },
          {
            type: 'list',
            items: [
              'U.S. federal law.',
              'Protects the privacy of children under 13.',
              'Requires clear privacy policies.',
              'Requires parental or guardian consent in applicable situations.',
              'Restricts the use of children’s information for marketing.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'PCI DSS — Payment Card Industry Data Security Standard',
          },
          {
            type: 'paragraph',
            text: 'Protects credit and debit card information. It applies to organizations that handle, process or store cardholder data and is designed to prevent payment card fraud.',
          },
          {
            type: 'list',
            items: [
              'Install and maintain firewalls.',
              'Avoid vendor-supplied default passwords.',
              'Protect systems against malicious code.',
              'Use and update antivirus software.',
              'Maintain secure applications and data transmission.',
              'Protect systems against unauthorized access.',
              'Monitor and test networks.',
              'Track system components.',
              'Use strong password management.',
              'Regularly assess compliance.',
              'Maintain a compliance policy.',
              'Maintain a compliance program with management authorization.',
            ],
          },
          {
            type: 'table',
            headers: ['Phase', 'Meaning'],
            rows: [
              ['Assess', 'Identify current security risks and compliance gaps.'],
              ['Plan', 'Develop timelines, milestones and responsibilities.'],
              ['Execute', 'Implement the required security controls.'],
              ['Maintain', 'Regularly review, test and document compliance.'],
            ],
          },
          {
            type: 'pairs',
            items: [
              { term: 'AoC', text: 'Attestation of Compliance — a document demonstrating PCI DSS compliance.' },
              { term: 'QSA', text: 'Qualified Security Assessor — a person certified by PCI SSC to conduct PCI DSS audits.' },
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'CMMI — Capability Maturity Model Integration',
          },
          {
            type: 'table',
            headers: ['Level', 'Name', 'Description'],
            rows: [
              ['1', 'Initial', 'Processes do not exist; work is reactive.'],
              ['2', 'Managed', 'Some processes are defined, but work is often reactive.'],
              ['3', 'Defined', 'Most work follows established processes; proactive measures exist.'],
              ['4', 'Quantitatively Managed', 'Processes are defined, measured and analyzed.'],
              ['5', 'Optimizing', 'Processes are continuously measured, analyzed and improved.'],
            ],
          },
          {
            type: 'tip',
            text: 'Level 1 is the least mature; Level 5 is the most mature.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'CSA STAR',
          },
          {
            type: 'paragraph',
            text: 'Security, Trust & Assurance Registry is maintained by the Cloud Security Alliance. It evaluates cloud service providers, measures security capabilities and privacy controls, and uses the Cloud Controls Matrix (CCM).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'OWASP',
          },
          {
            type: 'paragraph',
            text: 'The Open Web Application Security Project is a nonprofit dedicated to improving software and web application security. It provides free tools, testing guides, training, research and open-source resources.',
          },
          {
            type: 'table',
            headers: ['Tool/Project', 'Purpose'],
            rows: [
              ['OWASP Top 10', 'Lists and prioritizes major web application security risks.'],
              ['OWASP ZAP', 'Web application security testing tool.'],
              ['ESAPI', 'Application security framework.'],
              ['ModSecurity', 'Web Application Firewall (WAF).'],
              ['Parse Open', 'Parses and extracts structured data.'],
              ['OCAP', 'Helps assess risks related to cryptography.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'OWASP Top 10 (2021): broken access control; cryptographic failures; injection; insecure design; security misconfiguration; vulnerable and outdated components; identification and authentication failures; software and data integrity failures; security logging and monitoring failures; and server-side request forgery (SSRF).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'CIS Benchmarks',
          },
          {
            type: 'paragraph',
            text: 'Security configuration best practices developed by security experts. They help organizations secure operating systems and applications, configure devices correctly, improve system security, reduce vulnerabilities and establish secure configuration baselines. They are continuously updated and considered living documents. CIS also publishes Critical Security Controls.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'DISA STIGs',
          },
          {
            type: 'paragraph',
            text: 'A Security Technical Implementation Guide is published under the U.S. Department of Defense through DISA. It provides secure configuration guidance and helps organizations identify and fix configuration weaknesses.',
          },
          {
            type: 'table',
            headers: ['Category', 'Severity'],
            rows: [
              ['Category I', 'Most severe; can immediately cause loss of confidentiality, integrity or availability.'],
              ['Category II', 'Serious vulnerabilities that can lead to Category I risks.'],
              ['Category III', 'Lower-severity weaknesses that degrade security controls.'],
            ],
          },
        ],
      },
      {
        id: 'scanning-methods',
        title: 'Vulnerability Scanning Methods',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Internal vs. External Scanning',
          },
          {
            type: 'table',
            headers: ['External Scan', 'Internal Scan'],
            rows: [
              ['Views systems from outside the network.', 'Views systems from inside the network.'],
              ['Focuses on Internet-facing systems.', 'Focuses on internal systems and threats.'],
              ['Vulnerabilities should be addressed quickly.', 'Allows more detailed testing and evaluation.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Both are important for layered security.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Credentialed vs. Noncredentialed Scans',
          },
          {
            type: 'definition',
            term: 'Credentialed scanning',
            text: 'Authenticates to the target device, providing more comprehensive information. It can enumerate installed software, file systems, configurations and accounts, but requires careful protection of credentials.',
          },
          {
            type: 'definition',
            term: 'Noncredentialed scanning',
            text: 'Does not authenticate to the target. It is simpler to implement, usually has lower impact and shows vulnerabilities discoverable without authentication.',
          },
          {
            type: 'callout',
            title: 'Important',
            tone: 'warning',
            text: 'Do not use highly privileged accounts such as root or Domain Administrator for vulnerability scanning. Use purpose-specific accounts with only the necessary permissions.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Agent-Based vs. Agentless Scanning',
          },
          {
            type: 'table',
            headers: ['Agent-Based', 'Agentless'],
            rows: [
              ['Installs software on endpoints.', 'Does not require endpoint agents.'],
              ['Collects information through installed agents.', 'Uses protocols such as SSH, WMI or SNMP.'],
              ['Can provide better host configuration data.', 'Often simpler to deploy.'],
              ['Simplifies communication across firewalls.', 'Firewall restrictions can complicate scanning.'],
              ['Requires agent deployment and maintenance.', 'No agent installation required.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Active vs. Passive Scanning',
          },
          {
            type: 'definition',
            term: 'Active scanning',
            text: 'Directly interacts with a device or application, sending probes or requests to identify vulnerabilities. Examples include vulnerability scanners, port enumeration, banner grabbing, Burp Suite and OWASP ZAP.',
          },
          {
            type: 'definition',
            term: 'Passive scanning',
            text: 'Identifies vulnerabilities without directly interacting with the target. It inspects existing network traffic, such as a packet capture, and can identify insecure protocols, cleartext credentials, weak encryption and DNS query information.',
          },
          {
            type: 'tip',
            text: 'Active = directly interacts. Passive = observes existing traffic.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Mapping and Enumeration',
          },
          {
            type: 'definition',
            term: 'Scope',
            text: 'Defines the IP addresses, hosts or subnets included in a scan. Large networks can be divided into smaller scanning jobs to reduce performance impact.',
          },
          {
            type: 'definition',
            term: 'Map / discovery scan',
            text: 'Identifies devices connected to a network. It helps locate unauthorized or rogue devices and can identify improperly configured devices.',
          },
          {
            type: 'definition',
            term: 'Device fingerprinting',
            text: 'Identifies detailed information about a specific device: its purpose, vendor, software versions, configuration and vulnerabilities.',
          },
          {
            type: 'tip',
            text: 'Discovery scan = what devices are connected? Fingerprinting = what exactly is this device?',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Static Analysis vs. Dynamic Analysis',
          },
          {
            type: 'table',
            headers: ['Static Analysis', 'Dynamic Analysis'],
            rows: [
              ['Examines source code or configuration without running the application.', 'Examines a running system or application.'],
              ['Can involve manual code inspection.', 'Can involve vulnerability scanning and penetration testing.'],
              ['Finds insecure programming logic.', 'Observes application behavior during execution.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Static analysis can also involve reviewing source code, network diagrams, data flow diagrams and configuration files.',
          },
          {
            type: 'paragraph',
            text: 'Fail-safe principle: if a security check fails, the system should default to limited access rather than privileged access.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Fuzzing',
          },
          {
            type: 'definition',
            term: 'Fuzzing',
            text: 'A testing method that deliberately sends malformed or unexpected data to an application to identify weaknesses. A fuzzer is the tool that automatically generates and injects the data.',
          },
          {
            type: 'paragraph',
            text: 'Examples include very large numbers, negative numbers, zero values, unexpected URLs, SQL commands and unusual character or binary sequences.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Reverse Engineering',
          },
          {
            type: 'paragraph',
            text: 'Involves deconstructing software or hardware to understand how it works. It can reveal source code, programming languages, developer comments, variable names and types, system and web calls, and hidden functionality. Analysts use it to investigate malware; attackers may use it to find vulnerabilities in software patches.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Compliance Scanning',
          },
          {
            type: 'paragraph',
            text: 'Compliance scans compare system configurations against required security frameworks or templates: PCI DSS compliance scans, CIS benchmark assessments and DISA STIG compliance checks.',
          },
        ],
      },
      {
        id: 'hardening-baselines',
        title: 'Device Hardening & Configuration Baselines',
        blocks: [
          {
            type: 'definition',
            term: 'System hardening',
            text: 'Configuring an operating system or application securely to reduce its attack surface.',
          },
          {
            type: 'table',
            headers: ['Area', 'Recommended Action'],
            rows: [
              ['Network interfaces', 'Disable interfaces that are not required.'],
              ['Services', 'Disable unnecessary services.'],
              ['Ports', 'Block or disable unnecessary application ports.'],
              ['Storage', 'Use disk encryption to protect data at rest.'],
              ['Accounts', 'Disable or remove unused accounts.'],
              ['Permissions', 'Apply restrictive access permissions.'],
              ['Software', 'Keep systems updated and patched.'],
              ['Hardware', 'Remove unsupported or End-of-Life equipment.'],
            ],
          },
          {
            type: 'definition',
            term: 'EoL / EoS',
            text: 'End of Life / End of Support — software or hardware that no longer receives vendor security updates or support.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Configuration Baselines',
          },
          {
            type: 'definition',
            term: 'Configuration baseline',
            text: 'Defines the minimum security requirements for a device, operating system or application. It acts as a measuring stick for secure configuration.',
          },
          {
            type: 'paragraph',
            text: 'Examples: CIS Benchmarks, DoD STIGs and vendor security templates. Baselines help identify disabled security controls, unauthorized configuration changes, missing security settings and noncompliance.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'CIS Critical Security Controls',
          },
          {
            type: 'paragraph',
            text: 'The 18 CIS Critical Security Controls include inventory and control of enterprise and software assets, data protection, secure configuration, account and access control management, continuous vulnerability management, audit log management, malware defenses, network monitoring and defense, incident response management and penetration testing.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'STIG Vulnerability Categories',
          },
          {
            type: 'list',
            items: [
              'Category I: most dangerous.',
              'Category II: serious.',
              'Category III: lower severity.',
            ],
          },
        ],
      },
      {
        id: 'scanning-considerations',
        title: 'Special Scanning Considerations',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Network Segmentation',
          },
          {
            type: 'paragraph',
            text: 'Networks are divided into separate zones using VLANs and IP subnets. When scanning segmented networks:',
          },
          {
            type: 'list',
            items: [
              'The scanner must be able to communicate with the required subnets.',
              'Firewalls may block scanner communication.',
              'Multiple scanner nodes can be deployed in different segments.',
              'Agent-based scanners must communicate with their management server.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Performance Considerations',
          },
          {
            type: 'table',
            headers: ['Consideration', 'Explanation'],
            rows: [
              ['Operating system identification', 'Identify the target OS to apply the correct scan.'],
              ['Scanning interval', 'Scan regularly to detect new vulnerabilities.'],
              ['Scan speed', 'Scan speed can affect accuracy and performance.'],
              ['Vulnerability database', 'Keep the database comprehensive and updated.'],
              ['Scanning type', 'Different scan types have different performance impacts.'],
              ['Authentication', 'Authenticated scans are more comprehensive but can have greater host impact.'],
              ['False positives', 'Identify and manage incorrect findings.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Vulnerability Scan Scheduling',
          },
          {
            type: 'paragraph',
            text: 'Scans should be scheduled regularly to identify newly discovered vulnerabilities, verify installed patches, detect misconfigurations, identify unauthorized changes and maintain regulatory compliance.',
          },
          {
            type: 'callout',
            title: 'Important',
            tone: 'warning',
            text: 'Vulnerability scanning should follow standard change management procedures because scans can affect system performance or cause services to crash.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'IPS, IDS and Firewall Considerations',
          },
          {
            type: 'paragraph',
            text: 'Security systems may interfere with vulnerability scanning: firewalls may block scanner communication, IDS/IPS may identify scanning activity as suspicious, antimalware may block scanning agents, agentless scans may be blocked, and scanning can overload appliances and generate excessive logs.',
          },
          {
            type: 'paragraph',
            text: 'Possible solutions: configure appropriate exclusions, allow required communication ports, deploy additional scanner nodes inside protected segments, and ensure scanners can access URLs required for updates.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Data Sensitivity Levels',
          },
          {
            type: 'definition',
            term: 'Data inventory (data map)',
            text: 'Identifies and tracks organizational data assets, describing what the data contains, where it is stored, its classification and its sensitivity.',
          },
          {
            type: 'paragraph',
            text: 'Examples include intellectual property, customer information and confidential business data.',
          },
        ],
      },
      {
        id: 'operational-technology',
        title: 'Operational Technology (OT)',
        blocks: [
          {
            type: 'definition',
            term: 'OT — Operational Technology',
            text: 'Hardware and software used to monitor and control physical devices, processes and events.',
          },
          {
            type: 'paragraph',
            text: 'Examples include Industrial Control Systems, robotics, sensors, Programmable Logic Controllers and SCADA systems.',
          },
          {
            type: 'callout',
            title: 'Important OT security concern',
            tone: 'warning',
            text: 'OT systems prioritize availability and often operate specialized equipment. A failure or breach can cause real-world consequences, including environmental disasters, explosions, injuries or loss of life.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Industrial Control Systems (ICS)',
          },
          {
            type: 'definition',
            term: 'ICS',
            text: 'Automates industrial workflows and processes, used in power and water suppliers, healthcare, telecommunications and national security services.',
          },
          {
            type: 'paragraph',
            text: 'An ICS managing automation within a single site is generally called a Distributed Control System (DCS).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important ICS Components',
          },
          {
            type: 'table',
            headers: ['Component', 'Purpose'],
            rows: [
              ['PLC', 'Controls machinery and performs automated actions.'],
              ['HMI', 'Human-machine interface used to monitor and control PLCs.'],
              ['Actuators', 'Operate physical components such as valves and motors.'],
              ['Sensors', 'Monitor physical conditions such as temperature.'],
              ['Control server', 'Governs the process automation system.'],
              ['Data historian', 'Database containing information generated by the control loop.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'SCADA',
          },
          {
            type: 'definition',
            term: 'SCADA — Supervisory Control and Data Acquisition',
            text: 'Used in large-scale, multiple-site ICS environments. It replaces the control server, collects data from and manages industrial field devices, and commonly uses WAN communication including cellular and satellite connections.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'PLC',
          },
          {
            type: 'definition',
            term: 'PLC — Programmable Logic Controller',
            text: 'A digital computer used in industrial environments to automate assembly lines, robotics and field operations. It connects sensors and physical devices to digital control systems and uses a sequential control language called Ladder Logic.',
          },
          {
            type: 'tip',
            text: 'OT = technology controlling physical processes. ICS = industrial automation. SCADA = supervisory control across multiple sites. PLC = controller using Ladder Logic. HMI = human interface to equipment.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which organization publishes cybersecurity standards such as SP 800-53?',
                options: ['OWASP', 'NIST', 'PCI SSC', 'CSA'],
                answer: 1,
              },
              {
                q: 'Which organization is responsible for the OWASP Top 10?',
                options: ['CIS', 'ISO', 'OWASP', 'DISA'],
                answer: 2,
              },
              {
                q: 'What is the primary purpose of CIS Benchmarks?',
                options: [
                  'Identify phishing emails.',
                  'Provide secure configuration best practices.',
                  'Manage employee salaries.',
                  'Monitor physical building access.',
                ],
                answer: 1,
              },
              {
                q: 'Which regulation protects the privacy of children under 13?',
                options: ['GDPR', 'PCI DSS', 'COPPA', 'FISMA'],
                answer: 2,
              },
              {
                q: "What document demonstrates an organization's compliance with PCI DSS?",
                options: ['AoC', 'SLA', 'SOW', 'NDA'],
                answer: 0,
              },
              {
                q: 'Which CMMI maturity level represents continuously improving processes?',
                options: ['Level 1', 'Level 2', 'Level 3', 'Level 5'],
                answer: 3,
              },
              {
                q: 'Which OWASP tool is a Web Application Firewall?',
                options: ['ModSecurity', 'Nessus', 'CIS CAT', 'OpenVAS'],
                answer: 0,
              },
              {
                q: 'What is the main difference between an internal and external vulnerability scan?',
                options: [
                  'Internal scans only examine applications.',
                  'External scans examine systems from outside the network, while internal scans examine them from inside.',
                  'External scans require credentials, while internal scans never do.',
                  'They are exactly the same.',
                ],
                answer: 1,
              },
              {
                q: 'Which type of scan provides the most comprehensive evaluation of a device by authenticating to it?',
                options: ['Passive scan', 'Noncredentialed scan', 'Credentialed scan', 'Discovery scan'],
                answer: 2,
              },
              {
                q: 'Which scanning method directly interacts with a target device or application?',
                options: ['Passive scanning', 'Active scanning', 'Static analysis', 'Data mapping'],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of a discovery scan?',
                options: [
                  'Identify devices connected to a network.',
                  'Analyze source code.',
                  'Encrypt network traffic.',
                  'Identify employee passwords.',
                ],
                answer: 0,
              },
              {
                q: 'What does device fingerprinting identify?',
                options: [
                  "Only the device's IP address.",
                  'Detailed information about a device, including vendor, purpose and software versions.',
                  'The physical location of every employee.',
                  'Only open firewall ports.',
                ],
                answer: 1,
              },
              {
                q: 'Which technique examines source code without executing the application?',
                options: ['Dynamic analysis', 'Fuzzing', 'Static analysis', 'Reverse engineering'],
                answer: 2,
              },
              {
                q: 'What is fuzzing?',
                options: [
                  'Encrypting application data.',
                  'Injecting malformed or unexpected data to identify application weaknesses.',
                  'Monitoring employee activity.',
                  'Blocking network ports.',
                ],
                answer: 1,
              },
              {
                q: 'What is the main purpose of reverse engineering?',
                options: [
                  'Deconstruct software or hardware to understand how it works.',
                  'Automatically patch operating systems.',
                  'Monitor network bandwidth.',
                  'Create configuration baselines.',
                ],
                answer: 0,
              },
              {
                q: 'What does system hardening aim to achieve?',
                options: [
                  'Increase the number of running services.',
                  'Reduce the attack surface through secure configuration.',
                  'Disable all security controls.',
                  'Increase the number of user accounts.',
                ],
                answer: 1,
              },
              {
                q: 'What is a configuration baseline?',
                options: [
                  'A list of minimum security configuration requirements.',
                  'A list of employee contact details.',
                  'A collection of malware signatures.',
                  'A network traffic report.',
                ],
                answer: 0,
              },
              {
                q: 'Which DISA STIG category represents the most severe vulnerabilities?',
                options: ['Category I', 'Category II', 'Category III', 'Category IV'],
                answer: 0,
              },
              {
                q: 'Why must vulnerability scans be carefully scheduled?',
                options: [
                  'Scans can affect system performance or cause services to crash.',
                  'Scans permanently disable firewalls.',
                  'Scans always delete user accounts.',
                  'Scans cannot run during business hours.',
                ],
                answer: 0,
              },
              {
                q: 'Which technology uses Ladder Logic to automate machinery in industrial environments?',
                options: ['SCADA', 'HMI', 'PLC', 'DLP'],
                answer: 2,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'Active vs. Passive: direct interaction vs. observing existing traffic.',
              'Credentialed vs. Noncredentialed: authenticated scan vs. unauthenticated scan.',
              'Agent-based vs. Agentless: installed endpoint software vs. remote scanning.',
              'Internal vs. External: inside network vs. outside network.',
              'Discovery vs. Fingerprinting: find devices vs. identify device details.',
              'Static vs. Dynamic: examine without execution vs. examine while running.',
              'Fuzzing: inject malformed data.',
              'Hardening: reduce attack surface.',
              'CIS Benchmarks: secure configuration best practices.',
              'STIG: DoD security configuration guidance.',
              'OT: technology controlling physical processes.',
              'ICS: industrial automation system.',
              'SCADA: supervisory control across multiple sites.',
              'PLC: controls industrial machinery using Ladder Logic.',
            ],
          },
          {
            type: 'callout',
            title: 'Most important exam areas',
            tone: 'success',
            text: 'Active vs. passive scanning, credentialed vs. noncredentialed scans, agent-based vs. agentless scanning, static vs. dynamic analysis, CIS vs. STIG, PCI DSS, and the OT/ICS/SCADA/PLC distinctions.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    slug: 'vulnerability-analysis',
    title: 'Performing Vulnerability Analysis',
    subtitle:
      'Analyze vulnerability scan data, interpret CVSS scores, validate findings, and prioritize remediation using environmental context.',
    objective: '2.3',
    status: 'available',
    minutes: 25,
    cheatSheet: [
      'SCAP   OVAL state · ARF report · XCCDF benchmark · CPE/CVE/CCE IDs',
      'CVSS   0-10 severity score; vector string explains metrics',
      'RESULT TP real · FP not there · TN clear · FN missed (dangerous)',
      'CONTEXT Zero-day = no patch · Weaponization = usable exploit',
    ],
    sections: [
      {
        id: 'scap',
        title: 'Security Content Automation Protocol (SCAP)',
        blocks: [
          {
            type: 'paragraph',
            text: 'SCAP is a collection of standards that provides consistent ways to identify, describe, and report software vulnerabilities and configuration issues.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SCAP Languages',
          },
          {
            type: 'table',
            headers: ['Standard', 'Purpose'],
            rows: [
              ['OVAL', 'Describes system information, machine state, and reporting.'],
              ['ARF', 'Standardizes reporting formats for interoperability.'],
              ['XCCDF', 'Defines security benchmarks, configuration checks, and assessment requirements using XML.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'SCAP Identification Schemes',
          },
          {
            type: 'table',
            headers: ['Standard', 'Purpose'],
            rows: [
              ['CPE', 'Standardized naming format for identifying systems and software.'],
              ['CVE', 'Unique identifiers for publicly known vulnerabilities.'],
              ['CCE', 'Identifies configuration issues that may cause vulnerabilities.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Example CVE format: `CVE-2021-22893`.',
          },
          {
            type: 'remember',
            items: [
              'CVE = Vulnerability identification.',
              'CCE = Configuration issue identification.',
              'CPE = Platform and software identification.',
            ],
          },
        ],
      },
      {
        id: 'cvss',
        title: 'Common Vulnerability Scoring System (CVSS)',
        blocks: [
          {
            type: 'paragraph',
            text: 'CVSS is an industry-standard system used to assign numerical scores to vulnerabilities. It helps organizations understand severity, prioritize remediation, allocate resources, and communicate risk consistently.',
          },
          {
            type: 'callout',
            title: 'Important',
            tone: 'warning',
            text: 'CVSS measures the severity and potential impact of a vulnerability. It does not guarantee that the vulnerability can actually be exploited in a particular environment.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Score Ranges',
          },
          {
            type: 'table',
            headers: ['Score', 'Severity'],
            rows: [
              ['0.0', 'None'],
              ['0.1–3.9', 'Low'],
              ['4.0–6.9', 'Medium'],
              ['7.0–8.9', 'High'],
              ['9.0–10.0', 'Critical'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Five Steps of CVSS Score Calculation',
          },
          {
            type: 'steps',
            items: [
              'Identify the threat agent.',
              'Identify the affected system.',
              'Assign a score based on impact.',
              'Identify the probability of the threat agent accessing the system.',
              'Calculate the overall CVSS score.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'CVSS Vector String',
          },
          {
            type: 'paragraph',
            text: 'A vector string provides additional details about the metrics used to calculate a CVSS score. Example: `CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H`.',
          },
          {
            type: 'table',
            headers: ['Metric', 'Meaning', 'Possible values'],
            rows: [
              ['AV', 'Attack Vector', 'Physical, Local, Adjacent, Network'],
              ['AC', 'Attack Complexity', 'High, Low'],
              ['PR', 'Privileges Required', 'None, Low, High'],
              ['UI', 'User Interaction', 'None, Required'],
              ['S', 'Scope', 'Unchanged, Changed'],
              ['C', 'Confidentiality', 'High, Low, None'],
              ['I', 'Integrity', 'High, Low, None'],
              ['A', 'Availability', 'High, Low, None'],
            ],
          },
          {
            type: 'list',
            items: [
              '**Attack Vector (AV):** How the attacker accesses the system.',
              '**Attack Complexity (AC):** How difficult the attack is.',
              '**Privileges Required (PR):** What permissions the attacker needs.',
              '**User Interaction (UI):** Whether another user must perform an action.',
              '**Scope (S):** Whether the impact extends beyond the vulnerable system’s security context.',
              '**CIA:** Measures confidentiality, integrity, and availability impacts.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Benefits and Challenges',
          },
          {
            type: 'table',
            headers: ['Benefits', 'Challenges'],
            rows: [
              ['Standardized vulnerability scoring.', 'Does not establish exploitability in a specific environment.'],
              ['Helps prioritize remediation.', 'Scores may not accurately reflect organizational risk.'],
              ['Provides detailed vulnerability information.', 'Scoring methodology can change between versions.'],
              ['Helps allocate resources effectively.', 'May waste resources on vulnerabilities with little actual risk.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'CVSS Tools',
          },
          {
            type: 'list',
            items: ['Nessus', 'OpenSCAP', 'Qualys', 'OpenVAS', 'SecurityScorecard', 'NIST CVSS Calculator'],
          },
        ],
      },
      {
        id: 'vulnerability-validation',
        title: 'Vulnerability Validation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Vulnerability validation means reviewing scan results to confirm whether reported vulnerabilities actually exist. Scanners can produce inaccurate results, so analysts must verify findings.',
          },
          {
            type: 'table',
            headers: ['Result', 'Meaning', 'Example'],
            rows: [
              ['True Positive', 'Correctly identifies a vulnerability.', 'Scanner finds default credentials that actually exist.'],
              ['False Positive', 'Reports a vulnerability that does not exist.', 'Scanner reports software that is no longer installed.'],
              ['True Negative', 'Correctly identifies that no vulnerability exists.', 'Scanner correctly reports a secure system.'],
              ['False Negative', 'Fails to identify an existing vulnerability.', 'Scanner misses an insecure cipher configuration.'],
            ],
          },
          {
            type: 'callout',
            title: 'False negatives',
            tone: 'warning',
            text: 'False negatives are especially concerning because real vulnerabilities remain undetected. Using multiple scanning tools can help reduce false negatives.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Internal vs. External Scans',
          },
          {
            type: 'table',
            headers: ['External Scan', 'Internal Scan'],
            rows: [
              ['Views systems from the Internet.', 'Views systems from inside the private network.'],
              ['Internet-facing systems are exposed to frequent attacks.', 'Focuses on internal threats and malicious insiders.'],
              ['Vulnerabilities often require urgent remediation.', 'Remediation usually requires more planning to avoid disrupting operations.'],
              ['May use a patch-first, test-second approach.', 'Usually requires testing before patching.'],
            ],
          },
        ],
      },
      {
        id: 'vulnerability-context',
        title: 'Vulnerability Context Considerations',
        blocks: [
          {
            type: 'paragraph',
            text: 'CVSS scores should not be considered in isolation. Analysts must consider the organization’s environment and business requirements.',
          },
          {
            type: 'table',
            headers: ['Factor', 'Explanation'],
            rows: [
              ['Availability of patches', 'Whether a security patch exists.'],
              ['Impact', 'Potential damage caused by exploitation.'],
              ['Threat actor sophistication', 'The attacker’s ability and resources.'],
              ['Asset value', 'How important the affected system is.'],
              ['Weaponization', 'Whether attackers can turn the vulnerability into a working exploit.'],
              ['Exploitability', 'How easily and likely the vulnerability can be exploited.'],
            ],
          },
          {
            type: 'tip',
            text: 'A high CVSS score on an isolated system may be lower priority, while an informational but easily exploitable vulnerability could demand urgent attention.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Zero-Day Vulnerabilities',
          },
          {
            type: 'definition',
            term: 'Zero-day',
            text: 'An exploitable vulnerability for which no patch is available.',
          },
          {
            type: 'list',
            items: [
              'The vulnerability is newly discovered and the vendor has not released a patch.',
              'The vulnerability is unknown to the software provider.',
            ],
          },
          {
            type: 'callout',
            title: 'Scanner limitation',
            tone: 'warning',
            text: 'Standard vulnerability scanners generally cannot detect unknown zero-day vulnerabilities because they rely on databases of known vulnerabilities.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'CVSS Score Categories and Metrics',
          },
          {
            type: 'table',
            headers: ['Category', 'Meaning'],
            rows: [
              ['Impact', 'Potential damage caused by the vulnerability.'],
              ['Exploitability', 'Ease and likelihood of exploiting the vulnerability.'],
              ['Remediation', 'Cost and effort required to fix the vulnerability.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Other metrics discussed: Scope (systems/people affected), Confidentiality (data disclosure), Integrity (unauthorized changes), Availability (system unavailability), Privacy (privacy impact), and Operations (security/operations impact).',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is the primary purpose of SCAP?',
                options: [
                  'Encrypt network traffic',
                  'Standardize vulnerability identification and reporting',
                  'Prevent unauthorized physical access',
                  'Manage user passwords',
                ],
                answer: 1,
              },
              {
                q: 'Which SCAP standard describes system information, machine state, and reporting?',
                options: ['CPE', 'OVAL', 'CVE', 'CCE'],
                answer: 1,
              },
              {
                q: 'Which standard identifies publicly known vulnerabilities using unique identifiers?',
                options: ['CCE', 'XCCDF', 'CVE', 'ARF'],
                answer: 2,
              },
              {
                q: 'What does CPE identify?',
                options: ['Configuration weaknesses', 'Software and platforms', 'Threat actors', 'Network traffic'],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of CVSS?',
                options: ['Identify malware', 'Measure vulnerability severity', 'Encrypt sensitive information', 'Detect unauthorized users'],
                answer: 1,
              },
              {
                q: 'What is the maximum CVSS score?',
                options: ['5', '8', '9', '10'],
                answer: 3,
              },
              {
                q: 'A vulnerability has a CVSS score of 9.8. What is its severity?',
                options: ['Low', 'Medium', 'High', 'Critical'],
                answer: 3,
              },
              {
                q: 'Which CVSS metric describes how difficult an attack is to perform?',
                options: ['Attack Vector', 'Attack Complexity', 'Scope', 'Availability'],
                answer: 1,
              },
              {
                q: 'Which CVSS metric determines whether an attacker needs administrator or standard-user permissions?',
                options: ['User Interaction', 'Privileges Required', 'Attack Vector', 'Confidentiality'],
                answer: 1,
              },
              {
                q: 'In a CVSS vector, what does `AV:N` represent?',
                options: ['No authentication required', 'Network attack vector', 'No user interaction', 'Network availability'],
                answer: 1,
              },
              {
                q: 'A scanner reports vulnerable software, but further investigation confirms that the software is not installed. What is this?',
                options: ['True Positive', 'True Negative', 'False Positive', 'False Negative'],
                answer: 2,
              },
              {
                q: 'A vulnerability exists, but the scanner fails to identify it. What is this?',
                options: ['False Positive', 'False Negative', 'True Positive', 'True Negative'],
                answer: 1,
              },
              {
                q: 'Which scan result is particularly concerning because an actual vulnerability remains undetected?',
                options: ['True Positive', 'True Negative', 'False Positive', 'False Negative'],
                answer: 3,
              },
              {
                q: 'What is the main difference between an external and internal vulnerability scan?',
                options: [
                  'External scans only examine databases.',
                  'Internal scans only examine websites.',
                  'External scans view systems from the Internet, while internal scans view them from inside the network.',
                  'There is no difference.',
                ],
                answer: 2,
              },
              {
                q: 'Why might an organization use a patch-first, test-second approach for an externally exposed vulnerability?',
                options: [
                  'External systems are never attacked.',
                  'Internet-facing systems face a high probability of exploitation.',
                  'Testing is prohibited.',
                  'Internal systems are always more vulnerable.',
                ],
                answer: 1,
              },
              {
                q: 'Which of the following describes a zero-day vulnerability?',
                options: [
                  'A vulnerability that has already been patched.',
                  'An exploitable vulnerability with no available patch.',
                  'A vulnerability with a CVSS score of zero.',
                  'A vulnerability that only affects old hardware.',
                ],
                answer: 1,
              },
              {
                q: "Why can't standard vulnerability scanners reliably detect unknown zero-day vulnerabilities?",
                options: [
                  'They cannot scan networks.',
                  'They depend on databases of known vulnerabilities.',
                  'They only scan Linux systems.',
                  'They cannot identify software versions.',
                ],
                answer: 1,
              },
              {
                q: 'Which factor considers whether attackers can turn a vulnerability into a functional exploit?',
                options: ['Asset Value', 'Weaponization', 'Availability', 'Confidentiality'],
                answer: 1,
              },
              {
                q: 'An organization discovers a high-scoring vulnerability on a completely isolated system. What should the analyst do?',
                options: [
                  'Automatically classify it as critical.',
                  'Ignore the vulnerability permanently.',
                  'Consider the isolated environment when evaluating its actual risk.',
                  'Immediately disconnect every network device.',
                ],
                answer: 2,
              },
              {
                q: 'Which three categories are identified in the lesson as part of CVSS scoring?',
                options: [
                  'Prevention, Detection, Recovery',
                  'Impact, Exploitability, Remediation',
                  'Authentication, Authorization, Accounting',
                  'Confidentiality, Encryption, Monitoring',
                ],
                answer: 1,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'SCAP: standardizes vulnerability and configuration reporting.',
              'OVAL = system information/machine state; ARF = reporting; XCCDF = benchmarks/checks.',
              'CPE = platform/software; CVE = known vulnerability; CCE = configuration issue.',
              'CVSS: severity score 0–10; vector string explains AV/AC/PR/UI/S/C/I/A.',
              'False Positive = not there; False Negative = missed (dangerous).',
              'Zero-day = exploitable, no available patch; scanners miss unknown zero-days.',
              'Context matters: asset value, isolation, weaponization, exploitability, patches.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Focus on SCAP standards (OVAL, ARF, XCCDF, CPE, CVE, CCE), CVSS metrics/vector strings, the four scan results, zero-day vulnerabilities, and contextual vulnerability prioritization.',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    slug: 'vulnerability-reporting',
    title: 'Communicating Vulnerability Information',
    subtitle:
      'Report vulnerabilities effectively, prioritize risk, track KPIs, plan remediation actions, and understand inhibitors that delay fixes.',
    objective: '4.1, 2.5',
    status: 'available',
    minutes: 25,
    cheatSheet: [
      'REPORT  Dashboard live · Summary for leadership · Detailed for remediation',
      'PRIORITY Critical/actively exploited/zero-day need focused attention',
      'KPI     Measure goals; SLO = measurable, achievable, realistic, flexible target',
      'BLOCKER MoU usually nonbinding · SLA legally binding, can block remediation',
    ],
    sections: [
      {
        id: 'vulnerability-reporting',
        title: 'Vulnerability Management Reporting',
        blocks: [
          {
            type: 'paragraph',
            text: 'Vulnerability management reporting identifies, assesses, and communicates security risks so teams can remediate them before attackers exploit them.',
          },
          {
            type: 'list',
            items: [
              'Increased awareness of vulnerabilities.',
              'Improved incident response.',
              'Improved security posture.',
              'Better compliance with laws, regulations, and standards.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Types of Vulnerability Reports',
          },
          {
            type: 'table',
            headers: ['Report Type', 'Purpose'],
            rows: [
              ['Vulnerability Management Dashboard', 'Live view of critical data using charts, graphs, and status indicators.'],
              ['Vulnerability Summary Report', 'High-level overview for leadership and compliance managers.'],
              ['Detailed Vulnerability Report', 'Granular vulnerability details for individual systems and applications, including remediation steps.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Report Formats',
          },
          {
            type: 'table',
            headers: ['Format', 'Common Use'],
            rows: [
              ['Plain Text', 'Simple, searchable, useful for command-line tools.'],
              ['CSV', 'Sharing and importing structured data.'],
              ['XML', 'Standardized data exchange.'],
              ['HTML', 'Visually appealing reports viewed in a browser.'],
              ['PDF', 'Easy to print and distribute.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Reporting Best Practices',
          },
          {
            type: 'list',
            items: [
              'Use appropriate tools based on reporting needs.',
              'Be consistent and generate reports regularly.',
              'Use consistent formats and color-coding.',
              'Focus on critical information.',
              'Automate reporting processes where possible.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Vulnerability Report Content',
          },
          {
            type: 'list',
            items: [
              'Type of vulnerability.',
              'Number of instances.',
              'Affected systems.',
              'Risk levels.',
              'Recommended remediation.',
            ],
          },
          {
            type: 'callout',
            title: 'Why vulnerabilities reappear',
            tone: 'warning',
            text: 'Inaccurate asset inventories or misconfigured scans can cause previously fixed vulnerabilities to reappear. Common problems include invalid credentials, incorrect scan settings, invalid hostnames/IP addresses, and assets missing from scan scope.',
          },
        ],
      },
      {
        id: 'risk-prioritization',
        title: 'Risk Scores and Prioritization',
        blocks: [
          {
            type: 'paragraph',
            text: 'Risk scores help organizations prioritize vulnerabilities based on severity, potential impact, likelihood of exploitation, and the number and nature of vulnerabilities.',
          },
          {
            type: 'callout',
            title: 'Focus attention',
            tone: 'warning',
            text: 'Critical, actively exploited, and zero-day vulnerabilities require focused attention. Track them on dashboards and prepare incident response plans in case exploitation is detected.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Mitigations',
          },
          {
            type: 'table',
            headers: ['Mitigation', 'Meaning'],
            rows: [
              ['Patch', 'Apply a vendor security update.'],
              ['Temporary workaround', 'Use an alternative mitigation until a patch is available.'],
              ['Permanent workaround', 'Address an unpatchable vulnerability through an alternative solution.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Top N Lists',
          },
          {
            type: 'paragraph',
            text: 'Top 5, Top 10, or Top 20 lists highlight important trends or activities, such as top external IP connections, top malware alerts by user, top traffic volume by device, or top protocols by volume. They are useful for dashboards.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Compliance Reports',
          },
          {
            type: 'table',
            headers: ['Type', 'Purpose'],
            rows: [
              ['Regulatory Compliance Report', 'Demonstrates compliance with applicable laws, regulations, or contractual requirements.'],
              ['Internal Compliance Report', 'Evaluates internal security practices, configurations, accounts, and procedures.'],
            ],
          },
        ],
      },
      {
        id: 'kpis-slos',
        title: 'Key Performance Indicators (KPIs) and SLOs',
        blocks: [
          {
            type: 'paragraph',
            text: 'KPIs measure progress toward security goals and help determine the effectiveness of cybersecurity programs. They can measure prevention, detection, and response.',
          },
          {
            type: 'table',
            headers: ['KPI', 'What It Measures'],
            rows: [
              ['Incidents', 'Number of security incidents.'],
              ['Detection Time', 'Average time required to detect incidents.'],
              ['Indicators of Compromise (IoCs)', 'Number of IoCs identified or present in the environment.'],
              ['Threats', 'Number of known and identified threats.'],
              ['Risk Assessment', 'Results of organizational risk assessments.'],
              ['Resource Allocation', 'Percentage of resources allocated to security functions.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'KPI Measurement',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Manual tracking', text: 'Employees enter data manually.' },
              { term: 'Automated tracking', text: 'Systems collect data from SIEMs, vulnerability scanners, patch management systems, and monitoring tools.' },
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'KPI Challenges',
          },
          {
            type: 'list',
            items: [
              'Incident classification can be subjective.',
              'False positives can distort results.',
              'Inaccurate threat data.',
              'Irrelevant metrics.',
              'Complex data that is difficult to interpret.',
            ],
          },
          {
            type: 'tip',
            text: 'KPIs should be relevant to the organization’s cybersecurity goals.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Service Level Objectives (SLOs)',
          },
          {
            type: 'definition',
            term: 'SLO',
            text: 'A measurable performance target for security operations.',
          },
          {
            type: 'list',
            items: ['Measurable.', 'Achievable.', 'Realistic.', 'Flexible and adaptable.'],
          },
        ],
      },
      {
        id: 'action-plans',
        title: 'Action Plans',
        blocks: [
          {
            type: 'paragraph',
            text: 'Action plans provide direction and focus to achieve security goals. Leadership must monitor progress and adjust the plan when necessary.',
          },
          {
            type: 'steps',
            items: [
              'A clear desired outcome.',
              'Detailed steps to achieve it.',
              'Required resources.',
              'Measurable goals.',
              'Timelines.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Common Action Plan Outcomes',
          },
          {
            type: 'table',
            headers: ['Outcome', 'Purpose'],
            rows: [
              ['Security Policies', 'Document security requirements and expectations.'],
              ['Staff Training', 'Improve awareness, skills, and compliance with policies.'],
              ['Software Patching', 'Fix vulnerabilities through security updates.'],
              ['Compensating Controls', 'Provide alternative protection when primary controls cannot be implemented.'],
              ['Configuration Management', 'Track and control system configuration changes.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Software Patching',
          },
          {
            type: 'paragraph',
            text: 'Patches are often the first line of defense against software vulnerabilities. Deployment methods include automatic updates, manual installation, and centrally administered patch deployment systems.',
          },
          {
            type: 'callout',
            title: 'Test patches',
            tone: 'warning',
            text: 'Patches should generally be tested before deployment to avoid introducing bugs or operational problems.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Compensating Controls',
          },
          {
            type: 'paragraph',
            text: 'Compensating controls provide alternative or additional security when traditional controls are not feasible. Examples: using 2FA when biometric authentication is unavailable, or adding monitoring/network restrictions to protect a legacy system.',
          },
          {
            type: 'list',
            items: [
              'Tailored to the organization’s risks.',
              'Regularly reviewed.',
              'Implemented carefully.',
              'Used alongside primary controls when appropriate.',
            ],
          },
        ],
      },
      {
        id: 'remediation-inhibitors',
        title: 'Inhibitors to Vulnerability Remediation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Remediation can be delayed by business requirements and operational constraints.',
          },
          {
            type: 'table',
            headers: ['Inhibitor', 'Explanation'],
            rows: [
              ['MoU', 'May define access, uptime, or responsibilities that conflict with remediation activities.'],
              ['SLA', 'Contractual service requirements may prevent changes that risk service disruption.'],
              ['Organizational Governance', 'Leadership priorities or costs may delay security initiatives.'],
              ['Business Process Interruption', 'Changes may disrupt normal operations and cause financial or reputational damage.'],
              ['Degraded Functionality', 'Patches may reduce system performance or cause instability.'],
              ['Legacy Systems', 'Outdated systems may be difficult or expensive to upgrade.'],
              ['Proprietary Systems', 'Custom systems may be difficult to modify because of architecture or limited developer resources.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'MoU vs. SLA',
          },
          {
            type: 'table',
            headers: ['MoU', 'SLA'],
            rows: [
              ['Memorandum of Understanding', 'Service-Level Agreement'],
              ['Outlines objectives, expectations, and responsibilities.', 'Defines the level of service and performance requirements.'],
              ['Generally described in the lesson as not legally binding.', 'Legally binding contract.'],
              ['May create conflicts with security changes.', 'May block remediation due to service commitments or penalties.'],
            ],
          },
          {
            type: 'tip',
            text: 'Exam focus: an SLA can prevent remediation if a security change risks violating contractual service requirements.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is the primary purpose of vulnerability management reporting?',
                options: [
                  'Replace security policies',
                  'Identify and communicate risks so they can be remediated',
                  'Prevent all network traffic',
                  'Eliminate the need for incident response',
                ],
                answer: 1,
              },
              {
                q: 'Which report provides a live view of critical data using charts and status indicators?',
                options: [
                  'Detailed vulnerability report',
                  'Compliance report',
                  'Vulnerability management dashboard',
                  'Vulnerability summary report',
                ],
                answer: 2,
              },
              {
                q: 'Which report is best suited for leadership who need a high-level overview?',
                options: [
                  'Vulnerability summary report',
                  'Detailed vulnerability report',
                  'Plain-text scan output',
                  'XML configuration report',
                ],
                answer: 0,
              },
              {
                q: 'Which report format is commonly useful for sharing structured data with other reporting products?',
                options: ['Plain text', 'CSV', 'PDF', 'HTML'],
                answer: 1,
              },
              {
                q: 'Which of the following should be included in a vulnerability report?',
                options: [
                  'Vulnerability type',
                  'Affected systems',
                  'Risk levels and recommendations',
                  'All of the above',
                ],
                answer: 3,
              },
              {
                q: 'What can cause previously addressed vulnerabilities to reappear in a new report?',
                options: [
                  'Accurate asset inventory',
                  'Incomplete asset inventory or misconfigured scans',
                  'Correct scan credentials',
                  'Proper scan scope',
                ],
                answer: 1,
              },
              {
                q: 'Which vulnerabilities typically require focused attention and dashboard tracking?',
                options: [
                  'Only informational vulnerabilities',
                  'Critical, actively exploited, and zero-day vulnerabilities',
                  'Only vulnerabilities on isolated systems',
                  'Only vulnerabilities with available patches',
                ],
                answer: 1,
              },
              {
                q: 'What is the purpose of a temporary workaround?',
                options: [
                  'Permanently remove all software',
                  'Mitigate a vulnerability until a patch or permanent solution is available',
                  'Replace vulnerability scanning',
                  'Ignore a vulnerability',
                ],
                answer: 1,
              },
              {
                q: 'What is the purpose of a Top N list?',
                options: [
                  'Hide vulnerabilities from leadership',
                  'Highlight important trends, activities, or changes',
                  'Replace compliance reports',
                  'Disable monitoring',
                ],
                answer: 1,
              },
              {
                q: 'What do KPIs help organizations measure?',
                options: [
                  'Progress toward security goals and program effectiveness',
                  'Only employee attendance',
                  'Only software licensing costs',
                  'The number of network cables',
                ],
                answer: 0,
              },
              {
                q: 'Which KPI measures the average time required to detect security incidents?',
                options: ['Resource Allocation', 'Detection Time', 'Risk Assessment', 'Threats'],
                answer: 1,
              },
              {
                q: 'Which is a challenge associated with KPI measurement?',
                options: [
                  'False positives',
                  'Irrelevant data',
                  'Subjective incident classification',
                  'All of the above',
                ],
                answer: 3,
              },
              {
                q: 'What is an SLO?',
                options: [
                  'A security vulnerability identifier',
                  'A measurable performance target for a service or security operation',
                  'A type of malware',
                  'A vulnerability scanning tool',
                ],
                answer: 1,
              },
              {
                q: 'What should an action plan include?',
                options: [
                  'Desired outcome',
                  'Steps and resources',
                  'Measurable goals and timelines',
                  'All of the above',
                ],
                answer: 3,
              },
              {
                q: 'What is often the first line of defense against software vulnerabilities?',
                options: ['Security patches', 'Top N lists', 'Compliance dashboards', 'MoUs'],
                answer: 0,
              },
              {
                q: 'When are compensating controls commonly used?',
                options: [
                  'When primary security controls cannot be implemented',
                  'Only when no vulnerabilities exist',
                  'To replace all security policies',
                  'Only for new systems',
                ],
                answer: 0,
              },
              {
                q: 'What does configuration management do?',
                options: [
                  'Tracks and controls system configuration changes',
                  'Calculates CVSS scores',
                  'Identifies CVE numbers',
                  'Generates employee training certificates',
                ],
                answer: 0,
              },
              {
                q: 'Which agreement is generally described in the lesson as not legally binding?',
                options: ['SLA', 'MoU', 'PCI DSS', 'CVSS'],
                answer: 1,
              },
              {
                q: 'Which inhibitor may prevent security changes because of contractual service requirements and financial penalties?',
                options: ['Asset inventory', 'SLA', 'KPI', 'CVE'],
                answer: 1,
              },
              {
                q: 'Why can legacy systems inhibit vulnerability remediation?',
                options: [
                  'They always receive automatic patches.',
                  'They are easy to replace.',
                  'They may be outdated, difficult to maintain, and expensive to upgrade.',
                  'They cannot contain vulnerabilities.',
                ],
                answer: 2,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'Dashboard = live view; Summary = leadership/high-level; Detailed = granular remediation.',
              'CSV for structured sharing; PDF for distribution; HTML for browser viewing.',
              'Critical, actively exploited, and zero-day vulnerabilities need focused attention.',
              'KPIs measure security goal progress; SLOs are measurable/achievable/realistic/flexible targets.',
              'Patches are first-line defense; test before deployment; compensating controls provide alternatives.',
              'MoU = generally nonbinding; SLA = legally binding and can block remediation.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Focus on report types/formats, reporting best practices, KPIs and challenges, SLOs, action plans, compensating controls, and remediation inhibitors—especially MoU vs. SLA.',
          },
        ],
      },
    ],
  },
  {
    id: 8,
    slug: 'incident-response-activities',
    title: 'Explaining Incident Response Activities',
    subtitle:
      'Understand incident response planning, playbooks, triage, digital forensics, containment, recovery, and business continuity.',
    objective: '3.1, 3.2',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'IR CYCLE  Prep → Detect/Analyze → Contain → Eradicate/Recover → Post-incident',
      'FORENSICS Identify → Collect → Analyze → Report (volatility first)',
      'SIEM detects/analyzes · SOAR automates/coordinates response',
      'BC keeps business running · DR restores IT; DR is part of BC',
    ],
    sections: [
      {
        id: 'ir-planning',
        title: 'Incident Response Planning',
        blocks: [
          {
            type: 'paragraph',
            text: 'Incident Response (IR) is the process of identifying, investigating, containing, and recovering from security incidents to minimize damage and restore normal operations.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Incident Response Life Cycle',
          },
          {
            type: 'table',
            headers: ['Phase', 'Main Purpose'],
            rows: [
              ['1. Preparation', 'Harden systems, create policies, train staff, and prepare tools and procedures.'],
              ['2. Detection and Analysis', 'Identify incidents, determine severity, investigate, and notify stakeholders.'],
              ['3. Containment', 'Limit the incident’s spread and impact.'],
              ['4. Eradication and Recovery', 'Remove the cause, eliminate threats, and restore systems securely.'],
              ['5. Post-incident Activity', 'Document the incident, review the response, and identify improvements.'],
            ],
          },
          {
            type: 'tip',
            text: 'The incident response life cycle is continuous. Lessons learned feed back into the preparation phase.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Incident Response Plan (IRP)',
          },
          {
            type: 'list',
            items: [
              '**Policies:** Expectations, responsibilities, reporting requirements, and communication rules.',
              '**Procedures:** Specific steps to respond to incidents.',
              '**Playbooks:** Detailed response instructions for particular incident types.',
              '**Tools and resources:** SIEM, IDS, vulnerability scanners, NetFlow analyzers, monitoring tools, proxies, and gateways.',
              '**Threat identification:** Threat modeling and risk analysis.',
              '**Impact assessment:** Evaluating potential damage.',
              '**Testing:** Ensuring the plan works effectively.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Incident Response Playbooks',
          },
          {
            type: 'table',
            headers: ['Playbook', 'Key Actions'],
            rows: [
              ['Ransomware', 'Identify affected systems and isolate them quickly. Prefer disconnecting over powering off to preserve forensic evidence and potentially recover encryption keys from memory.'],
              ['Data exfiltration', 'Determine what data was accessed or copied, perform forensic analysis, and meet notification requirements.'],
              ['Social engineering/phishing', 'Notify users, search email for similar messages, analyze links/attachments in a sandbox, update detection rules, and reset affected passwords.'],
            ],
          },
          {
            type: 'callout',
            title: 'Hack-back',
            tone: 'warning',
            text: 'Attempting to delete data from an attacker’s system may provide limited mitigation and is not guaranteed to remove all copies.',
          },
        ],
      },
      {
        id: 'ir-tools-testing-triage',
        title: 'Tools, Testing, and Triage',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Incident Response Tools',
          },
          {
            type: 'table',
            headers: ['Tool', 'Purpose'],
            rows: [
              ['SIEM', 'Collects and analyzes logs from multiple sources.'],
              ['IDS', 'Detects suspicious activity and generates alerts.'],
              ['Vulnerability Scanner', 'Identifies vulnerabilities and verifies remediation.'],
              ['NetFlow Analyzer', 'Provides visibility into network traffic volume and protocols.'],
              ['Infrastructure Monitoring', 'Monitors availability, latency, and capacity.'],
              ['Proxies/Gateways', 'Provide visibility into incoming and outgoing traffic.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Incident Response Testing',
          },
          {
            type: 'table',
            headers: ['Method', 'Description'],
            rows: [
              ['Tabletop Exercise', 'Personnel discuss how they would respond to a hypothetical incident. No actual attack simulation is required.'],
              ['Mock Incident', 'Scenario-based simulation to test how the plan works.'],
              ['Full Incident Simulation', 'Tests the complete response process, including all relevant teams and communication.'],
              ['Penetration Testing', 'Testers attempt an intrusion using a planned scenario to evaluate detection and response.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Detection and Triage',
          },
          {
            type: 'paragraph',
            text: 'SIEM helps detect incidents by analyzing logs, identifying suspicious patterns, generating alerts, and supporting historical investigations. Indicators of Compromise (IoCs) are clues that a system or environment may have been compromised.',
          },
          {
            type: 'list',
            items: [
              'Unusual network traffic.',
              'Unexpected privileged account activity.',
              'High volumes of failed logins.',
              'Suspicious registry or system file changes.',
              'Unknown processes, services, or scheduled tasks.',
              'Unexpected encrypted files.',
              'Unusual DNS requests.',
              'Alerts from IDS/IPS or endpoint protection.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Triage determines scope and severity and helps establish what happened, where, how, and when. Prioritize alerts based on severity and risk, not simply the order in which they arrive.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Communication Plan',
          },
          {
            type: 'list',
            items: [
              'Use secure, preferably out-of-band channels that attackers cannot intercept.',
              'Have a single point of contact for external stakeholders.',
              'Follow a defined escalation process.',
              'Share information on a need-to-know basis.',
              'Avoid alerting attackers or releasing information through unauthorized channels.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Security Automation',
          },
          {
            type: 'definition',
            term: 'SOAR',
            text: 'Security Orchestration, Automation, and Response integrates with SIEM and automates incident response workflows.',
          },
          {
            type: 'paragraph',
            text: 'SOAR can execute predefined runbook steps, automate repetitive investigation tasks, document actions, and forward unresolved incidents to human analysts.',
          },
          {
            type: 'tip',
            text: 'SIEM detects and analyzes; SOAR automates and coordinates responses.',
          },
        ],
      },
      {
        id: 'digital-forensics',
        title: 'Digital Forensics and Evidence',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Digital Forensics Process',
          },
          {
            type: 'steps',
            items: [
              'Identification — Secure the scene, identify evidence, and document it.',
              'Collection — Collect evidence using authorized and legally defensible methods.',
              'Analysis — Examine copies of evidence using reliable tools and repeatable methods.',
              'Reporting/Presentation — Document methods, tools, findings, and conclusions.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Order of Volatility',
          },
          {
            type: 'paragraph',
            text: 'Collect the most volatile evidence first because it disappears quickly.',
          },
          {
            type: 'steps',
            items: [
              'CPU registers and cache.',
              'System memory (RAM).',
              'Persistent storage (HDD, SSD, flash).',
              'Remote logging and monitoring data.',
              'Physical configuration and network topology.',
              'Archival media.',
            ],
          },
          {
            type: 'tip',
            text: 'RAM is more volatile than a hard drive. Evidence collection should follow the order of volatility.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Evidence Preservation and Chain of Custody',
          },
          {
            type: 'list',
            items: [
              'Label, bag, and seal evidence.',
              'Use tamper-evident and antistatic bags.',
              'Store evidence securely.',
              'Document all evidence handling.',
              'Use hashes to verify integrity.',
            ],
          },
          {
            type: 'definition',
            term: 'Chain of custody',
            text: 'The record of evidence handling from collection through presentation in court, documenting who handled it, when/where collected, where stored, and methods/tools used.',
          },
          {
            type: 'paragraph',
            text: 'Hashing verifies that evidence and forensic copies remain identical.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Legal Process',
          },
          {
            type: 'table',
            headers: ['Term', 'Meaning'],
            rows: [
              ['Legal Hold', 'Instruction to preserve information relevant to a pending legal case.'],
              ['e-Discovery', 'Identifying, collecting, and providing electronically stored information (ESI) for legal proceedings.'],
              ['BYOD', 'Bring Your Own Device; legal authorization is important when collecting data from personally owned devices.'],
            ],
          },
        ],
      },
      {
        id: 'containment-recovery-bc',
        title: 'Containment, Recovery, and Continuity',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Impact Analysis',
          },
          {
            type: 'table',
            headers: ['Impact Type', 'Meaning'],
            rows: [
              ['Localized impact', 'Affects a small group, department, or limited number of systems.'],
              ['Organization impact', 'Affects mission-essential functions and may prevent the organization from operating as intended.'],
              ['Immediate impact', 'Direct costs such as downtime, asset damage, fees, and penalties.'],
              ['Total impact', 'Includes later costs such as reputational damage and loss of brand value.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Incident impact should be reassessed as new information becomes available.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Containment',
          },
          {
            type: 'paragraph',
            text: 'Containment limits the spread and damage of an incident. Isolation examples: disconnect a compromised server, disable a router interface, disable a compromised user account, or disable an affected application service.',
          },
          {
            type: 'list',
            items: [
              'Consider personnel safety.',
              'Prevent further damage.',
              'Preserve forensic evidence.',
              'Avoid alerting the attacker.',
              'Determine whether the incident is part of a larger attack.',
              'Document and timestamp containment actions.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Reimaging, Recovery, and Remediation',
          },
          {
            type: 'definition',
            term: 'Reimaging',
            text: 'Restoring a system using a known clean backup or disk image. A clean image should have secure baseline configurations, be fully patched, and contain no malware.',
          },
          {
            type: 'paragraph',
            text: 'For malware-infected systems, reimaging is generally preferred over relying solely on antimalware removal.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Recovery', text: 'Restore systems and services to normal business operation.' },
              { term: 'Remediation', text: 'Permanently correct the root cause to prevent recurrence.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Example: recovering a compromised server restores service; remediating patches the vulnerability that allowed the compromise and fixes the process that left it unpatched.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Compensating Controls',
          },
          {
            type: 'paragraph',
            text: 'A compensating control is an alternative control used when the primary control cannot be implemented. It should serve the same purpose, provide equal or better protection, be approved by leadership, and be documented and monitored.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Business Continuity vs. Disaster Recovery',
          },
          {
            type: 'table',
            headers: ['Business Continuity (BC)', 'Disaster Recovery (DR)'],
            rows: [
              ['Keeps the organization operating during and after a disaster.', 'Restores critical systems and services after a disaster.'],
              ['Broader scope.', 'Narrower scope.'],
              ['Includes people, processes, facilities, communications, and business operations.', 'Focuses on restoring IT systems and infrastructure.'],
              ['Covers ongoing operations and return to normal.', 'Focuses on immediate recovery of critical technology.'],
            ],
          },
          {
            type: 'tip',
            text: 'DR is a component of BC.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is the first phase of the incident response life cycle?',
                options: ['Containment', 'Preparation', 'Detection and Analysis', 'Post-incident Activity'],
                answer: 1,
              },
              {
                q: 'Which phase determines whether an incident occurred and evaluates its severity?',
                options: ['Eradication', 'Recovery', 'Detection and Analysis', 'Preparation'],
                answer: 2,
              },
              {
                q: "What is the primary purpose of containment?",
                options: [
                  'Identify the attacker',
                  'Limit the scope and impact of the incident',
                  'Restore all systems',
                  'Write the final report',
                ],
                answer: 1,
              },
              {
                q: 'Which incident response testing method involves personnel discussing a hypothetical incident?',
                options: ['Full incident simulation', 'Penetration testing', 'Mock incident', 'Tabletop exercise'],
                answer: 3,
              },
              {
                q: 'Which tool collects and analyzes logs from multiple sources?',
                options: ['NetFlow Analyzer', 'SIEM', 'Vulnerability Scanner', 'Proxy'],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of SOAR?',
                options: [
                  'Store forensic evidence',
                  'Replace all security analysts',
                  'Automate and coordinate incident response workflows',
                  'Perform only vulnerability scans',
                ],
                answer: 2,
              },
              {
                q: 'What does triage help determine?',
                options: [
                  "The incident's scope and severity",
                  "The organization's annual budget",
                  'The software license type',
                  "The employee's job title",
                ],
                answer: 0,
              },
              {
                q: 'Which of the following is an indicator of compromise?',
                options: [
                  'A scheduled maintenance window',
                  'A normal software update',
                  'An approved configuration change',
                  'Unexpected use of a privileged account',
                ],
                answer: 3,
              },
              {
                q: 'Which communication method is preferred when attackers may monitor corporate systems?',
                options: ['Corporate email', 'Out-of-band communication', 'Public social media', 'Internal VoIP only'],
                answer: 1,
              },
              {
                q: 'What is the correct order of the digital forensics process?',
                options: [
                  'Collection, Identification, Reporting, Analysis',
                  'Analysis, Collection, Identification, Reporting',
                  'Identification, Collection, Analysis, Reporting',
                  'Identification, Analysis, Collection, Reporting',
                ],
                answer: 2,
              },
              {
                q: 'Which evidence should generally be collected first according to the order of volatility?',
                options: ['CPU registers and cache', 'Archival media', 'Hard drive data', 'Network topology'],
                answer: 0,
              },
              {
                q: 'What is the chain of custody?',
                options: [
                  'A list of vulnerabilities found during scanning',
                  'A record of evidence handling from collection through presentation',
                  'A list of incident response team members',
                  'A backup schedule',
                ],
                answer: 1,
              },
              {
                q: 'What is the purpose of hashing digital evidence?',
                options: [
                  'Encrypt evidence for transmission',
                  'Remove malware from evidence',
                  'Verify evidence integrity',
                  'Compress evidence files',
                ],
                answer: 2,
              },
              {
                q: 'What does a legal hold require?',
                options: [
                  'Immediate deletion of old files',
                  'Reimaging all company computers',
                  'Disabling all user accounts',
                  'Preserving information relevant to a pending legal case',
                ],
                answer: 3,
              },
              {
                q: 'What is e-Discovery?',
                options: [
                  'Identifying, collecting, and providing electronically stored information for legal proceedings',
                  'Discovering vulnerabilities through network scanning',
                  'Finding malware using SIEM',
                  'Restoring deleted data from backups',
                ],
                answer: 0,
              },
              {
                q: 'Which term describes direct costs such as downtime, asset damage, and penalties?',
                options: ['Total impact', 'Immediate impact', 'Localized impact', 'Organization impact'],
                answer: 1,
              },
              {
                q: 'What is the main purpose of reimaging an infected system?',
                options: [
                  "Preserve the attacker's access",
                  'Collect network traffic',
                  'Restore the system using a known clean image',
                  "Increase the system's storage capacity",
                ],
                answer: 2,
              },
              {
                q: 'What is remediation?',
                options: [
                  'Temporarily restoring a service',
                  'Isolating a compromised system',
                  'Collecting evidence',
                  'Correcting the root cause to prevent recurrence',
                ],
                answer: 3,
              },
              {
                q: 'What is a compensating control?',
                options: [
                  'An alternative control providing the same or better protection when the primary control cannot be implemented',
                  'A control that removes all security policies',
                  'A temporary method that provides no protection',
                  'A control used only after a disaster',
                ],
                answer: 0,
              },
              {
                q: 'Which statement correctly describes business continuity and disaster recovery?',
                options: [
                  'They are exactly the same',
                  'Business continuity restores IT systems only',
                  'Disaster recovery is part of business continuity',
                  'Disaster recovery has a broader scope than business continuity',
                ],
                answer: 2,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'IR phases: Preparation → Detection/Analysis → Containment → Eradication/Recovery → Post-incident.',
              'Forensics: Identification → Collection → Analysis → Reporting/Presentation; follow order of volatility.',
              'Tabletop = discussion; Full simulation = complete process; SIEM detects/analyzes; SOAR automates response.',
              'Chain of custody = evidence handling record; Legal hold = preserve; e-Discovery = collect/provide ESI.',
              'Immediate impact = direct costs; Total impact = direct + later/reputation costs.',
              'Recovery restores operations; Remediation fixes root cause; DR is part of BC.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Know IR and forensics phase order, SIEM vs. SOAR, order of volatility, chain of custody/legal hold/e-Discovery, containment vs. recovery vs. remediation, and BC vs. DR.',
          },
        ],
      },
    ],
  },
  {
    id: 9,
    slug: 'incident-response-communication',
    title: 'Demonstrating Incident Response Communication',
    subtitle:
      'Communicate incidents clearly to stakeholders, meet reporting requirements, and use metrics and lessons learned to improve response.',
    objective: '4.1, 2.5',
    status: 'available',
    minutes: 20,
    cheatSheet: [
      'STAKEHOLDER Anyone affected by or able to affect the incident',
      'DECLARE/ESCALATE Officially recognize incident · notify appropriate personnel',
      'REPORT 5Ws + timeline + impact + scope + evidence + recommendations',
      'METRICS MTTD detect · MTTR respond · MTTRemediate resolve',
    ],
    sections: [
      {
        id: 'stakeholder-communication',
        title: 'Stakeholder Communication and Escalation',
        blocks: [
          {
            type: 'paragraph',
            text: 'Effective incident response communication ensures stakeholders receive accurate, timely, relevant, and clear information about an incident.',
          },
          {
            type: 'definition',
            term: 'Stakeholder',
            text: 'Any individual, group, or organization that can affect, be affected by, or perceive itself to be affected by an incident.',
          },
          {
            type: 'paragraph',
            text: 'Examples include senior leadership, legal counsel, law enforcement, regulators, HR, PR, operations, vendors/suppliers, and employees.',
          },
          {
            type: 'list',
            items: [
              'Identify and prioritize stakeholders.',
              'Understand their needs and interests.',
              'Provide accurate and timely information.',
              'Listen to feedback.',
              'Use appropriate communication methods (email, phone, text, meetings, video conferences).',
            ],
          },
          {
            type: 'definition',
            term: 'Public Relations (PR)',
            text: 'Manages external communications, including press releases, media interviews, and communication with customers.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Incident Declaration and Escalation',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Incident declaration', text: 'Official recognition and documentation of an event as a security incident.' },
              { term: 'Escalation', text: 'Notifying the appropriate personnel based on the incident’s severity and type.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'A major data breach may require escalation to executive management; an attempted intrusion may require escalation to IT or the SOC. Incidents must be declared and escalated appropriately to ensure they receive required attention.',
          },
        ],
      },
      {
        id: 'reporting-requirements',
        title: 'Reporting Requirements and Regulatory Notification',
        blocks: [
          {
            type: 'paragraph',
            text: 'Organizations may be legally required to notify external parties when certain incidents occur. Reporting requirements specify who must be notified, when, what information must be disclosed, and which regulatory bodies or affected parties must be contacted.',
          },
          {
            type: 'table',
            headers: ['Breach Type', 'Description'],
            rows: [
              ['Data Exfiltration', 'An attacker accesses and transfers data to another location.'],
              ['Insider Data Exfiltration', 'An employee or former employee uses their access to steal data.'],
              ['Device Theft/Loss', 'A device is lost or stolen and may expose organizational data.'],
              ['Accidental Data Breach', 'Human error or misconfiguration exposes data to unauthorized parties.'],
              ['Integrity/Availability Breach', 'Data is modified, destroyed, or made unavailable.'],
            ],
          },
          {
            type: 'callout',
            title: 'Suspected breaches',
            tone: 'warning',
            text: 'A suspected breach may have notification requirements similar to a confirmed breach.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Regulatory Notification Examples',
          },
          {
            type: 'table',
            headers: ['Regulation', 'Requirement'],
            rows: [
              ['GDPR', 'Notify the relevant supervisory authority generally within 72 hours of becoming aware of a personal data breach, where applicable.'],
              ['HIPAA', 'Notify affected individuals and specified authorities. Additional media notification requirements apply to breaches affecting more than 500 individuals.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Organizations cannot independently decide all notification requirements; applicable laws and regulations determine them.',
          },
        ],
      },
      {
        id: 'ir-reporting',
        title: 'Incident Response Reporting',
        blocks: [
          {
            type: 'paragraph',
            text: 'Leadership depends on IR reporting to understand incidents, assess organizational risk, make informed decisions, allocate resources, and demonstrate active risk management. Reports should provide accurate, actionable, unbiased information.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Executive Summary',
          },
          {
            type: 'paragraph',
            text: 'An executive summary provides a brief overview: purpose, key points, relevant background, and conclusion. It must be clear, concise, professional, specific, audience-appropriate, and free from unnecessary details and opinions.',
          },
          {
            type: 'tip',
            text: 'Executives need decision-making information, not excessive technical detail.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Essential Report Components (5Ws)',
          },
          {
            type: 'table',
            headers: ['Question', 'Meaning'],
            rows: [
              ['Who?', 'Who was involved?'],
              ['What?', 'What happened or was affected?'],
              ['When?', 'When did it occur?'],
              ['Where?', 'Where did it occur?'],
              ['Why?', 'Why did it happen?'],
            ],
          },
          {
            type: 'paragraph',
            text: 'A timeline of events provides a chronological sequence of significant events.',
          },
          {
            type: 'table',
            headers: ['Component', 'Meaning'],
            rows: [
              ['Impact', 'How the incident affected operations, data, personnel, or reputation.'],
              ['Scope', 'The magnitude of the incident and resources needed for recovery.'],
              ['Evidence', 'Information collected during the investigation.'],
              ['Recommendations', 'Specific and actionable steps to address the incident.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Recommendations and Root Cause Analysis',
          },
          {
            type: 'paragraph',
            text: 'Recommendations should be specific, actionable, and measurable (e.g., reset passwords, implement MFA, remove unnecessary permissions, replace outdated systems, improve training, update patch policies, disable compromised accounts). Track whether they are implemented.',
          },
          {
            type: 'definition',
            term: 'Root Cause Analysis (RCA)',
            text: 'Identifies the underlying cause of a problem: what went wrong, why it happened, what allowed it, and what corrective action prevents recurrence.',
          },
          {
            type: 'tip',
            text: 'Removing malware fixes the immediate problem. Root cause analysis identifies why the malware infection occurred.',
          },
        ],
      },
      {
        id: 'metrics-improvement',
        title: 'Incident Response Metrics and Continuous Improvement',
        blocks: [
          {
            type: 'table',
            headers: ['Metric', 'Meaning'],
            rows: [
              ['Mean Time to Detect (MTTD)', 'Average time between the incident’s initial occurrence and its detection.'],
              ['Mean Time to Respond (MTTR)', 'Average time taken to respond to an incident.'],
              ['Mean Time to Remediate', 'Average time taken to resolve an incident or correct the problem.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'MTTD measures detection speed, Mean Time to Respond measures reaction speed after detection, and Mean Time to Remediate measures resolution speed. Decreasing response/recovery times generally indicates improvement, but results should be analyzed carefully.',
          },
          {
            type: 'definition',
            term: 'Alert volume',
            text: 'The total number of alerts generated by monitoring or logging systems; useful for identifying trends and potentially hazardous conditions.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Continuous Improvement',
          },
          {
            type: 'steps',
            items: [
              'Collect data from past incidents.',
              'Analyze incident response performance.',
              'Identify weaknesses.',
              'Implement corrective actions.',
              'Update procedures and tools.',
              'Measure whether improvements were successful.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Lessons Learned',
          },
          {
            type: 'list',
            items: [
              'Examines what worked and what failed.',
              'Identifies mistakes and successes.',
              'Improves future decision-making.',
              'Determines whether leadership responses were effective.',
              'Establishes clear next steps.',
            ],
          },
          {
            type: 'callout',
            title: 'Implement improvements',
            tone: 'warning',
            text: 'Lessons learned are only useful if the recommended improvements are actually implemented.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is a stakeholder?',
                options: [
                  'Only a member of the incident response team',
                  'Anyone who can affect or be affected by an incident',
                  'Only an external regulator',
                  'Only senior management',
                ],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of stakeholder management?',
                options: [
                  'Eliminate all communication',
                  'Prevent incident reporting',
                  'Identify stakeholder needs and communicate effectively',
                  'Replace the incident response plan',
                ],
                answer: 2,
              },
              {
                q: 'Which team typically manages press releases and media interviews?',
                options: ['Public Relations', 'Human Resources', 'IT Operations', 'Vulnerability Management'],
                answer: 0,
              },
              {
                q: 'What is incident declaration?',
                options: [
                  'Removing malware from a system',
                  'Restoring a backup',
                  'Collecting forensic evidence',
                  'Officially recognizing and documenting an event as an incident',
                ],
                answer: 3,
              },
              {
                q: 'What is escalation?',
                options: [
                  'Deleting an incident report',
                  'Notifying appropriate personnel based on the incident',
                  'Reimaging all affected systems',
                  'Closing an incident ticket immediately',
                ],
                answer: 1,
              },
              {
                q: 'An employee uses their authorized access to steal company data. What type of breach is this?',
                options: ['Accidental data breach', 'Device theft', 'Insider data exfiltration', 'Availability breach'],
                answer: 2,
              },
              {
                q: 'A company accidentally makes sensitive files publicly accessible due to a cloud misconfiguration. What type of breach is this?',
                options: ['Accidental data breach', 'Insider data exfiltration', 'Device theft', 'External DDoS'],
                answer: 0,
              },
              {
                q: 'According to the lesson, what is the GDPR breach notification timeline?',
                options: ['24 hours', '48 hours', '7 days', '72 hours'],
                answer: 3,
              },
              {
                q: 'What is the primary purpose of incident response reporting for leadership?',
                options: [
                  'Provide unnecessary technical details',
                  'Support informed risk management and decision-making',
                  'Replace all security controls',
                  'Eliminate stakeholder communication',
                ],
                answer: 1,
              },
              {
                q: 'What is an executive summary?',
                options: [
                  'A complete forensic investigation',
                  'A detailed list of every system log',
                  "A brief overview of a report's purpose, key points, and conclusion",
                  'A list of employee passwords',
                ],
                answer: 2,
              },
              {
                q: "Which of the following is part of the 5W's?",
                options: ['Who', 'Which software license', 'How much storage', 'Which programming language'],
                answer: 0,
              },
              {
                q: 'What does the scope of an incident describe?',
                options: [
                  "The incident response team's salary",
                  "The organization's annual budget",
                  'The number of security tools installed',
                  'The magnitude of the incident and resources needed',
                ],
                answer: 3,
              },
              {
                q: 'What is incident evidence?',
                options: [
                  'Only physical devices',
                  'Information collected during an investigation that helps explain the incident',
                  'Only employee interviews',
                  'Only malware files',
                ],
                answer: 1,
              },
              {
                q: 'What should incident response recommendations be?',
                options: [
                  'General and optional',
                  'Based only on opinions',
                  'Specific, actionable, and measurable',
                  'Unrelated to the incident',
                ],
                answer: 2,
              },
              {
                q: 'What is the purpose of root cause analysis?',
                options: [
                  'Identify the underlying cause of a problem',
                  'Increase alert volume',
                  'Delete all incident evidence',
                  'Reduce the number of stakeholders',
                ],
                answer: 0,
              },
              {
                q: 'What does Mean Time to Detect (MTTD) measure?',
                options: [
                  'Average time to restore a backup',
                  'Average time to respond after detection',
                  'Average time to remediate vulnerabilities',
                  "Average time between an incident's occurrence and detection",
                ],
                answer: 3,
              },
              {
                q: 'What does Mean Time to Respond measure?',
                options: [
                  'Time taken to create a report',
                  'Average time taken to respond to an incident',
                  'Time taken to identify stakeholders',
                  'Time taken to complete security training',
                ],
                answer: 1,
              },
              {
                q: 'What does Mean Time to Remediate measure?',
                options: [
                  'Time taken to detect an incident',
                  'Time taken to declare an incident',
                  'Average time taken to resolve an incident',
                  'Time taken to notify the media',
                ],
                answer: 2,
              },
              {
                q: 'What does alert volume represent?',
                options: [
                  'The total number of alerts generated by a monitoring or logging system',
                  'The number of employees in the organization',
                  'The number of incidents that were legally reported',
                  'The number of systems successfully recovered',
                ],
                answer: 0,
              },
              {
                q: 'What is the purpose of continuous improvement in incident response?',
                options: [
                  'Avoid reviewing past incidents',
                  'Reduce communication with stakeholders',
                  'Stop measuring response performance',
                  'Improve response capabilities through analysis, feedback, and corrective actions',
                ],
                answer: 3,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'Stakeholder = anyone affected by/able to affect incident; PR handles external comms.',
              'Incident declaration = officially recognize/document; Escalation = notify appropriate personnel.',
              'Suspected breaches may require notification; GDPR 72 hours (where applicable); HIPAA has 500+ media rule.',
              'Executive summary = brief decision-maker overview; 5Ws = Who/What/When/Where/Why.',
              'Impact = effects; Scope = magnitude/resources; Evidence = investigation info; RCA = underlying cause.',
              'MTTD detect, MTTR respond, Mean Time to Remediate resolve; lessons learned only useful if implemented.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Know stakeholder communication, declaration/escalation, breach types and notification rules, 5Ws/report components, RCA, MTTD/MTTR/Remediate, and continuous improvement.',
          },
        ],
      },
    ],
  },
  {
    id: 10,
    slug: 'malicious-activity-tools',
    title: 'Applying Tools to Identify Malicious Activity',
    subtitle:
      'Use packet capture, EDR, sandboxing, SIEM/SOAR, and analysis techniques to identify malicious behavior and investigate attacks.',
    objective: '1.3, 3.1',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'CAPTURE tcpdump/Wireshark/tshark/WinDump · -w write · -r read · -nn numeric',
      'EDR endpoint visibility/history · Sandbox isolates suspicious files',
      'SIEM aggregate/correlate/alert · SOAR automates playbooks/runbooks',
      'EMAIL SPF authorized senders · DKIM signature · DMARC failure handling',
    ],
    sections: [
      {
        id: 'capture-edr-analysis',
        title: 'Packet Capture, EDR, and Analysis Tools',
        blocks: [
          {
            type: 'table',
            headers: ['Tool', 'Key Purpose'],
            rows: [
              ['Wireshark', 'GUI-based packet capture and protocol analysis tool.'],
              ['tshark', 'Command-line version of Wireshark.'],
              ['tcpdump', 'Command-line packet capture tool commonly used on Linux.'],
              ['WinDump', 'Windows version of tcpdump.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Wireshark can capture/analyze packets, apply capture and display filters, follow TCP Stream to reconstruct sessions, and save/analyze PCAP/PCAPNG files.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important tcpdump Switches',
          },
          {
            type: 'table',
            headers: ['Switch', 'Purpose'],
            rows: [
              ['-n', 'Display numeric addresses without resolving hostnames.'],
              ['-nn', 'Display numeric addresses and ports.'],
              ['-e', 'Include Ethernet header.'],
              ['-v, -vv, -vvv', 'Increase output detail.'],
              ['-X', 'Display packet payload in hex and ASCII.'],
              ['-s 0', 'Capture the full packet.'],
              ['-w', 'Write packets to a file.'],
              ['-r', 'Read a capture file.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Common tcpdump filters: `host`, `src`/`dst`, `net`, `port`, `proto`. Example: `tcpdump -i eth0 -w capture.pcap`.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Endpoint Detection and Response (EDR)',
          },
          {
            type: 'paragraph',
            text: 'EDR provides real-time and historical endpoint visibility to detect, investigate, and respond to suspicious activity. Unlike traditional antivirus, EDR helps answer: “What happened on the endpoint?”',
          },
          {
            type: 'list',
            items: [
              'Components: centralized security monitoring platform, endpoint acquisition points, data analysis engine.',
              'Capabilities: malware detection, URL filtering, endpoint monitoring, incident investigation, orchestration, and detecting emerging threats.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Common Analysis Tools',
          },
          {
            type: 'table',
            headers: ['Tool', 'Purpose'],
            rows: [
              ['Whois', 'Retrieves domain/IP registration information.'],
              ['AbuseIPDB', 'Checks IP addresses for reported malicious activity.'],
              ['strings', 'Extracts readable characters from binary files.'],
              ['VirusTotal', 'Checks files and URLs using multiple antimalware scanners and blocklists.'],
              ['Sandbox', 'Executes suspicious files in an isolated environment for behavioral analysis.'],
            ],
          },
          {
            type: 'tip',
            text: 'A recently registered domain may be suspicious. Strings analysis may reveal URLs, IPs, malware-related text, or custom signature information.',
          },
        ],
      },
      {
        id: 'sandbox-siem-soar',
        title: 'Sandboxing, SIEM, and SOAR',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Malware Sandboxing',
          },
          {
            type: 'paragraph',
            text: 'Sandboxing isolates untrusted files in a controlled environment to observe behavior. It can monitor system changes, processes/services, network connections/DNS, system/API calls, file creation/deletion, memory activity, and environment snapshots.',
          },
          {
            type: 'callout',
            title: 'Isolation',
            tone: 'warning',
            text: 'Malware analysis systems should be isolated from the organization’s main network.',
          },
          {
            type: 'paragraph',
            text: 'Common sandbox platforms: Joe Sandbox, Hybrid Analysis, and Cuckoo Sandbox. Cuckoo Sandbox is open-source and can run on an organization’s own infrastructure.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SIEM',
          },
          {
            type: 'definition',
            term: 'SIEM',
            text: 'Security Information and Event Management collects, aggregates, and correlates security logs and events from multiple sources.',
          },
          {
            type: 'table',
            headers: ['Capability', 'Meaning'],
            rows: [
              ['Aggregation', 'Collects data from different systems.'],
              ['Correlation', 'Links related events.'],
              ['Alerting', 'Generates alerts for specified conditions.'],
              ['Visibility', 'Provides dashboards and centralized views.'],
              ['Compliance', 'Supports audit and compliance reporting.'],
              ['Data retention', 'Stores historical data for investigation and forensics.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'SOAR',
          },
          {
            type: 'definition',
            term: 'SOAR',
            text: 'Security Orchestration, Automation, and Response automates routine security tasks using playbooks.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Playbook', text: 'A checklist of actions for responding to a specific event.' },
              { term: 'Runbook', text: 'A highly automated workflow based on a playbook, with defined human decision points.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Case management helps analysts track, document, and manage incidents. Example: SOAR can submit an email attachment to VirusTotal, identify it as malicious, and create a detection signature.',
          },
        ],
      },
      {
        id: 'attack-frameworks',
        title: 'Attack Methodology Frameworks',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Cyber Kill Chain',
          },
          {
            type: 'steps',
            items: [
              'Reconnaissance — Gather information about the target.',
              'Weaponization — Prepare malicious code or an exploit.',
              'Delivery — Send the weaponized code to the target.',
              'Exploitation — Execute the code or exploit a vulnerability.',
              'Installation — Install malware or establish persistence.',
              'Command and Control (C2) — Establish communication with the attacker.',
              'Actions on Objectives — Achieve the attacker’s goal, such as data exfiltration.',
            ],
          },
          {
            type: 'tip',
            text: 'Detecting an attack early in the kill chain gives defenders more opportunities to stop it.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'MITRE ATT&CK',
          },
          {
            type: 'paragraph',
            text: 'MITRE ATT&CK is a database of known Tactics, Techniques, and Procedures (TTPs). Techniques have unique IDs, are organized into tactic categories, and help analysts identify/compare threat actor behavior. It does not define a fixed attack sequence.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Diamond Model of Intrusion Analysis',
          },
          {
            type: 'table',
            headers: ['Feature', 'Meaning'],
            rows: [
              ['Adversary', 'The person or group responsible.'],
              ['Capability', 'Tools and technical abilities used.'],
              ['Infrastructure', 'Resources used to conduct the attack.'],
              ['Victim', 'The targeted organization or individual.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Analysts can pivot between the four features to correlate indicators and investigate an intrusion.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'OSSTMM',
          },
          {
            type: 'paragraph',
            text: 'The Open Source Security Testing Methodology Manual provides a structured and repeatable approach to security testing, covering operational, physical, wireless, telecommunications, data network security, and compliance/reporting.',
          },
        ],
      },
      {
        id: 'email-commands-ueba',
        title: 'Email, Commands, and Abnormal Activity',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Email Header Analysis',
          },
          {
            type: 'table',
            headers: ['Field', 'Meaning'],
            rows: [
              ['Display From', 'Address displayed to the user.'],
              ['Envelope From', 'Return address used for rejected messages.'],
              ['Received From/By', 'Mail servers that processed the message.'],
            ],
          },
          {
            type: 'tip',
            text: 'The Display From address can be spoofed. Examine Received headers and authentication results to investigate the actual source.',
          },
          {
            type: 'paragraph',
            text: 'Suspicious email indicators: malicious scripts/objects, suspicious attachments, double extensions like `invoice.pdf.exe`, disguised links, missing/suspicious signatures, and unexpected sender info. Obtain attachment hashes to identify and search for other instances.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Email Authentication',
          },
          {
            type: 'table',
            headers: ['Technology', 'Purpose'],
            rows: [
              ['SPF', 'DNS TXT record identifying authorized email-sending hosts.'],
              ['DKIM', 'Uses cryptographic signatures to authenticate message headers and optionally verify message-body integrity.'],
              ['DMARC', 'Uses SPF and/or DKIM alignment and defines how authentication failures should be handled.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'DMARC policies may specify none/monitoring, quarantine, or reject. Cousin domains are look-alike domains used to impersonate legitimate organizations; SPF, DKIM, and DMARC do not prevent attackers from registering them.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Frequently Abused Commands',
          },
          {
            type: 'paragraph',
            text: 'Commands can be legitimate or malicious; investigate in context. Linux: `ssh`, `wget`, `curl`, `telnet`, `ftp`, `arp`/`ss`, `ip`/`ifconfig`, `whoami`, `netstat`. Windows: `netstat`, `ping`, `ipconfig`, `nslookup`, `tasklist`, `net`, `netsh`, `wmic`. PowerShell: `Invoke-WebRequest`, `DownloadString`, `Start-Process`, `Get-WMIObject`, `Get-Process`.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Reverse Shells and Abnormal Activity',
          },
          {
            type: 'definition',
            term: 'Reverse shell',
            text: 'A victim system connects back to the attacker’s system to establish shell access, often bypassing restrictions on incoming connections.',
          },
          {
            type: 'paragraph',
            text: 'Reverse shell commands are highly suspicious and indicate potential unauthorized access, but do not prove the shell successfully connected.',
          },
          {
            type: 'list',
            items: [
              'Suspicious account activity: logins outside normal hours, unauthorized system use, unauthorized account creation, unexpected group membership changes, impossible travel.',
              'Suspicious patterns: known malicious IPs/domains, unusual encrypted communication, abnormal DNS/ICMP, C2-associated ports, suspicious sequences of email → link → executable → outbound connection.',
            ],
          },
          {
            type: 'definition',
            term: 'UEBA',
            text: 'User and Entity Behavior Analytics compares user and machine activity against baselines to identify anomalies; often integrated with SIEM and uses AI/ML to reduce false positives.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which command-line tool is commonly used to capture network packets on Linux?',
                options: ['VirusTotal', 'tcpdump', 'Whois', 'UEBA'],
                answer: 1,
              },
              {
                q: 'Which tcpdump switch writes captured packets to a file?',
                options: ['-r', '-nn', '-w', '-e'],
                answer: 2,
              },
              {
                q: 'Which tool can reconstruct the contents of a TCP session using the Follow TCP Stream feature?',
                options: ['Wireshark', 'AbuseIPDB', 'Whois', 'strings'],
                answer: 0,
              },
              {
                q: 'What is the primary purpose of EDR?',
                options: [
                  'Replace all network firewalls',
                  'Provide endpoint visibility, detection, and response',
                  'Register domain names',
                  'Encrypt all email messages',
                ],
                answer: 1,
              },
              {
                q: 'Which tool is used to check IP addresses for reported malicious activity?',
                options: ['OSSTMM', 'Cuckoo Sandbox', 'AbuseIPDB', 'tcpdump'],
                answer: 2,
              },
              {
                q: 'What does the `strings` command do?',
                options: [
                  'Extracts readable characters from binary files',
                  'Captures network packets',
                  'Creates DNS records',
                  'Blocks malicious URLs',
                ],
                answer: 0,
              },
              {
                q: 'What is the main purpose of malware sandboxing?',
                options: ['Store email headers', 'Isolate and analyze suspicious files', 'Register domains', 'Create user accounts'],
                answer: 1,
              },
              {
                q: 'Which SIEM capability links related events from different systems?',
                options: ['Retention', 'Visibility', 'Correlation', 'Aggregation'],
                answer: 2,
              },
              {
                q: 'What is SOAR primarily designed to do?',
                options: [
                  'Automate routine security response tasks',
                  'Replace all endpoint operating systems',
                  'Register IP addresses',
                  'Capture only Ethernet packets',
                ],
                answer: 0,
              },
              {
                q: 'What is the second phase of the Cyber Kill Chain?',
                options: ['Delivery', 'Reconnaissance', 'Weaponization', 'Exploitation'],
                answer: 2,
              },
              {
                q: 'Which framework provides a database of known threat actor TTPs?',
                options: ['OSSTMM', 'MITRE ATT&CK', 'Diamond Model', 'Cyber Kill Chain'],
                answer: 1,
              },
              {
                q: 'Which four features are central to the Diamond Model?',
                options: [
                  'Detection, response, recovery, reporting',
                  'Reconnaissance, delivery, exploitation, installation',
                  'User, process, file, registry',
                  'Adversary, capability, infrastructure, victim',
                ],
                answer: 3,
              },
              {
                q: 'What is the primary purpose of OSSTMM?',
                options: [
                  'Provide a structured methodology for security testing',
                  'Authenticate email using cryptographic signatures',
                  'Analyze packet captures',
                  'Automate incident response',
                ],
                answer: 0,
              },
              {
                q: 'Which email header field identifies the mail servers that processed a message?',
                options: ['Display From', 'Subject', 'Received From/By', 'MIME-Version'],
                answer: 2,
              },
              {
                q: 'Which DNS record identifies hosts authorized to send email for a domain?',
                options: ['DKIM', 'SPF', 'DMARC', 'MX'],
                answer: 1,
              },
              {
                q: 'Which email authentication technology uses a cryptographic signature?',
                options: ['SPF', 'DMARC', 'Whois', 'DKIM'],
                answer: 3,
              },
              {
                q: 'Which technology specifies how SPF/DKIM authentication failures should be handled?',
                options: ['DMARC', 'FTP', 'ICMP', 'OSSTMM'],
                answer: 0,
              },
              {
                q: 'What is a reverse shell?',
                options: [
                  'A system blocking all outbound traffic',
                  'An attacker sending an email to a victim',
                  'A victim system connecting back to an attacker to establish shell access',
                  'A tool that captures packet headers',
                ],
                answer: 2,
              },
              {
                q: 'What does impossible travel indicate?',
                options: [
                  'A user has changed their password',
                  'Login locations that cannot realistically be reached within the recorded time',
                  'A computer has no network connection',
                  'A domain has expired',
                ],
                answer: 1,
              },
              {
                q: 'What is the main purpose of UEBA?',
                options: [
                  'Capture network packets',
                  'Authenticate email domains',
                  'Scan files using antivirus engines',
                  'Identify anomalous user and entity behavior against baselines',
                ],
                answer: 3,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'tcpdump/Wireshark capture packets; `-w` writes, `-r` reads, `-nn` numeric addresses/ports.',
              'EDR = endpoint visibility/investigation; Sandbox isolates suspicious files; Cuckoo is open-source.',
              'SIEM aggregates/correlates/alerts/retains; SOAR automates playbooks/runbooks.',
              'Kill Chain: Recon → Weaponization → Delivery → Exploitation → Installation → C2 → Actions on Objectives.',
              'MITRE ATT&CK = TTPs; Diamond Model = Adversary, Capability, Infrastructure, Victim; OSSTMM = security testing methodology.',
              'SPF authorized senders, DKIM cryptographic signature, DMARC failure handling; Display From can be spoofed.',
              'Reverse shell = victim connects back to attacker; UEBA detects baseline anomalies; investigate suspicious commands in context.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Focus on packet capture tools/switches, EDR vs. antivirus, sandboxing/SIEM/SOAR, Kill Chain/ATT&CK/Diamond/OSSTMM, email auth (SPF/DKIM/DMARC), reverse shells, and UEBA.',
          },
        ],
      },
    ],
  },
  {
    id: 11,
    slug: 'malicious-activity-analysis',
    title: 'Analyzing Potentially Malicious Activity',
    subtitle:
      'Identify network, host, and user attack indicators, and use vulnerability assessment tools to investigate suspicious activity.',
    objective: '2.2, 2.4',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'NET    DDoS/botnet/spikes · Beaconing to C2 · ARP poisoning · scan vs sweep',
      'HOST   CPU/memory in context · staging/ADS · lsass/scheduled tasks · priv esc',
      'EXFIL  HTTP/DNS/FTP/SSH/VPN/USB · unusual DNS TXT/MX/CNAME/NULL/TCP',
      'TOOLS  Nmap -sn/-sS/-sT/-sV/-sC · Nessus/OpenVAS/Qualys · Maltego/Recon-ng',
    ],
    sections: [
      {
        id: 'network-indicators',
        title: 'Network Attack Indicators',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Traffic Spikes and DDoS',
          },
          {
            type: 'paragraph',
            text: 'A traffic spike is a sudden increase in network traffic. DDoS attacks use botnets to overwhelm targets; worm activity can saturate switches/router interfaces; reflection/amplification attacks spoof victim IPs to generate large responses (DNS/NTP commonly abused). DDoS may distract IR teams from another attack.',
          },
          {
            type: 'list',
            items: [
              'Mitigation: analyze logs in real time, block suspicious traffic with black holes/sinkholes, use IP reputation/geolocation, and use cloud-based DDoS protection.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Beaconing and C&C',
          },
          {
            type: 'definition',
            term: 'Beaconing',
            text: 'Regular communication from an infected host to a command-and-control (C&C) server.',
          },
          {
            type: 'paragraph',
            text: 'Indicators include suspicious domains/IPs, timing, connection frequency, and packet size. Attackers may use DGAs and fast-flux DNS; random timing makes detection harder.',
          },
          {
            type: 'table',
            headers: ['C&C Channel', 'Notes'],
            rows: [
              ['IRC', 'Easy to detect; generally should be blocked.'],
              ['HTTP/HTTPS', 'Common; hard to distinguish malicious traffic, especially HTTPS.'],
              ['DNS', 'Commands in unusual, long, repeated, or fragmented queries.'],
              ['Social media', 'Commands hidden in profiles, messages, or hashtags.'],
              ['Media/document files', 'Commands embedded in metadata.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Irregular Communication and ARP Poisoning',
          },
          {
            type: 'paragraph',
            text: 'Compare traffic against normal baselines. Investigate unusual peer-to-peer communication, protocols, packet sizes, and timing.',
          },
          {
            type: 'definition',
            term: 'ARP spoofing/poisoning',
            text: 'Maps an IP address to an incorrect MAC address. Excessive ARP traffic may indicate poisoning; `arp -a` displays the local ARP cache.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Rogue Devices, Scans, and Shells',
          },
          {
            type: 'paragraph',
            text: 'Rogue devices include network taps, rogue WAPs, unauthorized servers/software, wired/wireless clients, VMs, and smart appliances/IoT. Detect via physical inspection, network mapping/host discovery, wireless monitoring, packet sniffing/traffic analysis, NAC, and IDS.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Scan', text: 'Probes a host, often to identify open ports and services.' },
              { term: 'Sweep', text: 'Probes a range of IP addresses to discover hosts.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Unauthorized scans should be investigated; sparse scanning may evade detection. Well-known ports 0–1023, registered 1024–49151, dynamic/private 49152–65535. A persistent unknown port or mismatched application protocol may indicate malicious activity.',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Shell', text: 'Attacker connects to a listening port on the compromised system.' },
              { term: 'Reverse shell', text: 'Compromised system connects back to the attacker; often exploits weak outbound filtering.' },
            ],
          },
        ],
      },
      {
        id: 'host-indicators',
        title: 'Host Attack Indicators',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'CPU, Memory, and File System',
          },
          {
            type: 'paragraph',
            text: 'High CPU or memory usage can indicate suspicious activity, but it is not proof of malware. Analyze individual processes and compare with normal behavior. Windows: Task Manager, Performance Monitor. Linux: `free` (memory), `top` (live process/resource), `htop` (enhanced).',
          },
          {
            type: 'paragraph',
            text: 'Data staging locations: temporary files/folders, user profiles, log files, Alternate Data Streams (ADS), Recycle Bin. Files may be compressed or encrypted before exfiltration.',
          },
          {
            type: 'table',
            headers: ['Command/Tool', 'Purpose'],
            rows: [
              ['dir /AH', 'Display hidden files (Windows).'],
              ['dir /Q', 'Display file ownership (Windows).'],
              ['dir /R', 'Display alternate data streams (Windows).'],
              ['lsof', 'Lists open files and related process/network information (Linux).'],
              ['df', 'Disk usage across mounted file systems (Linux).'],
              ['du', 'Disk usage by directory (Linux).'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Unauthorized Software and Changes',
          },
          {
            type: 'list',
            items: [
              'Known malware or unauthorized attack tools.',
              'Unexpected server software on workstations.',
              'New/modified scheduled tasks (Windows Event ID 4698 created/modified, 4700 enabled/disabled).',
              'Unexpected files/folders, deleted logs or temp files.',
              'Security-related registry changes.',
              'Unauthorized account or group changes.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Process Analysis',
          },
          {
            type: 'paragraph',
            text: 'Windows: Process Explorer/Process Monitor for detailed monitoring, `tasklist` lists processes, `taskkill` terminates, PE Explorer examines executable structure/DLLs/APIs. Critical processes: `System` (PID 4), `smss.exe`, `csrss.exe`, `wininit.exe`, `services.exe`, `lsass.exe` (security policies/logons/access tokens). Multiple copies or unexpected locations may indicate malware.',
          },
          {
            type: 'paragraph',
            text: 'Linux: `systemd` commonly PID 1, `pstree` shows parent-child relationships, `ps` lists process info, `ps -A`/`ps -e` lists all processes.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Privilege Escalation and Data Exfiltration',
          },
          {
            type: 'definition',
            term: 'Privilege escalation',
            text: 'Gives a user higher-level access than authorized. Monitor unauthorized sessions, repeated failed logons, new accounts, guest account usage, off-hours access, and changes to policies/permissions/group membership.',
          },
          {
            type: 'definition',
            term: 'Data exfiltration',
            text: 'Unauthorized transfer of sensitive information outside an organization.',
          },
          {
            type: 'paragraph',
            text: 'Common methods: HTTP/HTTPS file sharing, SQL injection/database web services, DNS tunneling, FTP/IM/P2P/email, SSH/VPN tunnels, USB/physical theft. Suspicious DNS indicators include unusual record types (TXT, MX, CNAME, NULL) or DNS over TCP from client workstations.',
          },
        ],
      },
      {
        id: 'vulnerability-tools',
        title: 'Vulnerability Assessment Tools',
        blocks: [
          {
            type: 'table',
            headers: ['Tool', 'Key Points'],
            rows: [
              ['Nessus', 'Commercial scanner; uses plug-ins; NASL for custom plug-ins; rescan after patching to verify remediation.'],
              ['OpenVAS', 'Open-source scanner maintained by Greenbone; designed for Linux.'],
              ['Qualys', 'Cloud-based vulnerability management; uses sensors/agents/appliances/VMs; supports network and web app scanning.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Nmap',
          },
          {
            type: 'paragraph',
            text: 'Open-source, cross-platform scanner for host discovery, port scanning, and fingerprinting.',
          },
          {
            type: 'table',
            headers: ['Option', 'Purpose'],
            rows: [
              ['-sn', 'Host discovery; skips port scanning.'],
              ['-sS', 'TCP SYN/half-open scan.'],
              ['-sT', 'TCP connect scan.'],
              ['-sN / -sF / -sX', 'TCP Null / FIN / Xmas scans.'],
              ['-sU', 'UDP scan.'],
              ['-p', 'Specify port or port range.'],
              ['-sV', 'Service/version detection.'],
              ['-A', 'OS detection and version discovery.'],
              ['-sC / --script', 'Run default scripts / specify scripts.'],
              ['-oN / -oX / -oG', 'Normal / XML / Grepable output.'],
            ],
          },
          {
            type: 'table',
            headers: ['Port State', 'Meaning'],
            rows: [
              ['Open', 'Application accepts connections.'],
              ['Closed', 'Port responds, but no application is listening.'],
              ['Filtered', 'Firewall/filter prevents reliable probing.'],
              ['Unfiltered', 'Port can be probed, but open/closed status is unknown.'],
              ['Open|Filtered', 'Cannot determine whether open or filtered.'],
              ['Closed|Filtered', 'Cannot determine whether closed or filtered.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Social Engineering and URL Obfuscation',
          },
          {
            type: 'pairs',
            items: [
              { term: 'Pretexting', text: 'Creating a false scenario to deceive a victim.' },
              { term: 'Baiting', text: 'Offering a reward or using curiosity to encourage an unsafe action.' },
              { term: 'Phishing', text: 'Malicious links or attachments delivered through messages.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'URL obfuscation: shorteners, QR codes, doppelganger domains, character swapping, URL encoding, Base64 encoding, redirects. Always inspect suspicious URLs without directly clicking them.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Additional Tools',
          },
          {
            type: 'table',
            headers: ['Tool', 'Purpose'],
            rows: [
              ['Angry IP Scanner', 'Quickly identifies network devices.'],
              ['Maltego', 'Visualizes relationships between entities using transforms.'],
              ['Metasploit', 'Exploits vulnerabilities to validate risk.'],
              ['Recon-ng', 'Web-based reconnaissance and external footprint collection.'],
            ],
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which type of malware commonly causes high volumes of traffic that saturate switches and router interfaces?',
                options: ['Trojan', 'Worm', 'Spyware', 'Rootkit'],
                answer: 1,
              },
              {
                q: 'What is beaconing?',
                options: [
                  'A host scanning a range of IP addresses',
                  'A server sending email to users',
                  'An infected host periodically communicating with a C&C server',
                  'A firewall blocking inbound traffic',
                ],
                answer: 2,
              },
              {
                q: 'Which attack uses a spoofed victim IP address to make multiple servers send traffic to the victim?',
                options: ['Reflection/amplification attack', 'ARP poisoning', 'Privilege escalation', 'Phishing'],
                answer: 0,
              },
              {
                q: 'Which technique can help detect suspicious beaconing activity?',
                options: [
                  'Checking only file extensions',
                  'Monitoring session metadata, timing, and packet sizes',
                  'Disabling all DNS traffic',
                  'Reviewing only CPU temperature',
                ],
                answer: 1,
              },
              {
                q: 'What is the purpose of a rogue device detection process?',
                options: [
                  'Identify and remove unauthorized devices',
                  'Increase network bandwidth',
                  'Automatically update all applications',
                  'Encrypt all network traffic',
                ],
                answer: 0,
              },
              {
                q: 'Which technology helps prevent unauthorized devices from connecting to a network through controlled network access?',
                options: ['URL encoding', '802.1x', 'NTP', 'FTP'],
                answer: 1,
              },
              {
                q: 'What is the difference between a scan and a sweep?',
                options: [
                  'A scan discovers users; a sweep discovers files',
                  'A scan targets a host; a sweep probes a range of IP addresses',
                  'A scan is always malicious; a sweep is always authorized',
                  'A scan examines memory; a sweep examines disk space',
                ],
                answer: 1,
              },
              {
                q: 'Which statement describes a reverse shell?',
                options: [
                  'The attacker connects to a listening port on the victim',
                  'The victim connects back to a listening port on the attacker',
                  'The victim blocks all outbound connections',
                  'The attacker scans only UDP ports',
                ],
                answer: 1,
              },
              {
                q: 'Which Linux command provides a live view of running processes and resource usage?',
                options: ['df', 'du', 'top', 'lsof'],
                answer: 2,
              },
              {
                q: 'Which Linux command lists files currently open by processes?',
                options: ['lsof', 'free', 'pstree', 'df'],
                answer: 0,
              },
              {
                q: 'Which Windows command switch displays alternate data streams?',
                options: ['dir /AH', 'dir /Q', 'dir /R', 'dir /S'],
                answer: 2,
              },
              {
                q: 'Which Windows event ID indicates that a scheduled task was created or modified?',
                options: ['4700', '4698', '4624', '4688'],
                answer: 1,
              },
              {
                q: 'Which Windows process is responsible for enforcing security policies and managing user logons?',
                options: ['csrss.exe', 'smss.exe', 'services.exe', 'lsass.exe'],
                answer: 3,
              },
              {
                q: 'What is privilege escalation?',
                options: [
                  'Reducing network bandwidth',
                  'Gaining higher-level access than the current account is authorized to have',
                  'Encrypting a file before transmission',
                  'Blocking a suspicious IP address',
                ],
                answer: 1,
              },
              {
                q: 'Which DNS activity may indicate possible data exfiltration from a client workstation?',
                options: [
                  'Normal A record queries over UDP',
                  'Requests for unusual record types or DNS over TCP',
                  'Normal DNS caching',
                  'A single successful DNS lookup',
                ],
                answer: 1,
              },
              {
                q: 'Which vulnerability scanner is open-source and maintained by Greenbone?',
                options: ['Nessus', 'Qualys', 'OpenVAS', 'Metasploit'],
                answer: 2,
              },
              {
                q: 'Which Nmap option skips port scanning and performs host discovery?',
                options: ['-sn', '-sS', '-sV', '-sU'],
                answer: 0,
              },
              {
                q: 'Which Nmap option performs service and version detection?',
                options: ['-sT', '-sV', '-sN', '-oX'],
                answer: 1,
              },
              {
                q: 'What does an Nmap port state of **filtered** generally mean?',
                options: [
                  'An application is accepting connections',
                  'The port is definitely closed',
                  'A firewall or filter prevents reliable probing',
                  'The port is using a standard protocol',
                ],
                answer: 2,
              },
              {
                q: 'Which tool is primarily used to visualize relationships among entities during an investigation?',
                options: ['Angry IP Scanner', 'Nmap', 'Recon-ng', 'Maltego'],
                answer: 3,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'DDoS uses botnets; worms saturate interfaces; reflection/amplification spoofs victim IPs.',
              'Beaconing = regular C2 communication; DGAs/fast-flux/random timing evade detection.',
              'ARP poisoning maps IP to wrong MAC; scan targets a host, sweep targets a range.',
              'Reverse shell: victim connects back to attacker; often bypasses weak outbound filtering.',
              'High CPU/memory is suspicious in context; dir /R shows ADS; lsof lists open files; df/du disk usage.',
              'Event 4698 task created/modified, 4700 enabled/disabled; lsass.exe handles logons/security policies.',
              'Nmap: -sn discovery, -sS SYN, -sT connect, -sV version, -sC default scripts; filtered = probing blocked.',
              'OpenVAS is Greenbone/open-source; Maltego visualizes relationships; Recon-ng web recon; rescan after remediation.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Focus on DDoS/beaconing/C2 channels, ARP poisoning, scan vs. sweep, reverse shells, host/process indicators, ADS/scheduled task event IDs, Nmap options/port states, and tool purposes (Nessus/OpenVAS/Qualys/Maltego/Recon-ng).',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    slug: 'application-vulnerability-assessment',
    title: 'Understanding Application Vulnerability Assessment',
    subtitle:
      'Analyze web application scanners, debuggers, and cloud assessment tools to identify and evaluate application vulnerabilities.',
    objective: '2.2',
    status: 'available',
    minutes: 20,
    cheatSheet: [
      'WEB    Burp/ZAP intercept proxy · Nikto CLI HTTP scan · Arachni forms/JS/JSON/XML',
      'DEBUG  Immunity Debugger (x86/x64/ARM) · GDB memory/stack/source',
      'CLOUD  ScoutSuite multi-cloud · Prowler AWS audit · Pacu AWS exploitation',
      'SAFE   Least privilege · check CSP acceptable use · shared responsibility',
    ],
    sections: [
      {
        id: 'web-app-scanners',
        title: 'Web Application Scanners',
        blocks: [
          {
            type: 'paragraph',
            text: 'Application vulnerability assessment identifies, classifies, and helps remediate weaknesses in applications and cloud environments. Specialized tools are important because general scanners may miss application-specific vulnerabilities.',
          },
          {
            type: 'table',
            headers: ['Tool', 'Main Purpose / Capabilities'],
            rows: [
              ['Burp Suite', 'Intercepting proxy for analyzing/manipulating web traffic; supports fuzzing, password attacks, injection attacks, and vulnerability scanning.'],
              ['OWASP ZAP', 'Open-source web application scanner with intercepting proxy, automated scanning, API testing, and plugins.'],
              ['Nikto', 'Command-line scanner that identifies HTTP server types, outdated software, configuration errors, and web vulnerabilities.'],
              ['Arachni', 'Open-source web scanner that tests forms, JavaScript, JSON, XML, and links for vulnerabilities.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Burp Suite',
          },
          {
            type: 'list',
            items: [
              '**Intercepting Proxy:** Captures communication between browser and web application.',
              '**Proxy Intercept:** Inspect and modify requests before forwarding.',
              '**Intruder:** Automates testing of different inputs to identify potentially vulnerable elements.',
              '**Community Edition:** Free but feature-restricted; **Professional:** subscription with advanced automated features.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'OWASP ZAP, Nikto, and Arachni',
          },
          {
            type: 'paragraph',
            text: 'OWASP ZAP is an open-source Burp alternative: intercepts/modifies requests and responses, active scanner for SQLi/XSS, API testing, add-ons/plugins, detailed reports/alerts.',
          },
          {
            type: 'paragraph',
            text: 'Nikto is a command-line web scanner that identifies HTTP server types, web apps, outdated software, and configuration problems. Basic command: `nikto -h`.',
          },
          {
            type: 'paragraph',
            text: 'Arachni is an open-source web scanner (CLI/GUI) that tests for SQLi, XSS, CSRF, directory traversal, and file inclusion. It categorizes findings as High/Medium/Low/Informational and reports affected location, input, HTTP request, and server response.',
          },
        ],
      },
      {
        id: 'debuggers',
        title: 'Application Debuggers',
        blocks: [
          {
            type: 'paragraph',
            text: 'Debuggers help analysts inspect how software operates internally. They are particularly useful for malware analysis and reverse engineering.',
          },
          {
            type: 'table',
            headers: ['Debugger', 'Important Capabilities'],
            rows: [
              ['Immunity Debugger', 'Memory analysis, breakpoints, process analysis, runtime patching, code tracing, and Python scripting. Supports x86, x64, and ARM.'],
              ['GNU Debugger (GDB)', 'Debugs C, C++, and Fortran programs; inspects memory, stack traces, and source code. Supports user-space and kernel-space debugging.'],
            ],
          },
          {
            type: 'tip',
            text: 'A scanner identifies vulnerabilities; a debugger examines program behavior and internal operations.',
          },
        ],
      },
      {
        id: 'cloud-assessment',
        title: 'Cloud Infrastructure Assessment Tools',
        blocks: [
          {
            type: 'paragraph',
            text: 'Cloud assessment tools identify vulnerabilities in cloud applications, infrastructure, and configurations. Cloud environments add complexity because security responsibilities are shared between the CSP and customer.',
          },
          {
            type: 'table',
            headers: ['Tool', 'Main Purpose'],
            rows: [
              ['ScoutSuite', 'Open-source cloud security auditing tool supporting AWS, Azure, and GCP.'],
              ['Prowler', 'Cloud auditing tool designed specifically for AWS.'],
              ['Pacu', 'AWS exploitation framework used to evaluate how cloud credentials, APIs, permissions, and services could be abused.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'ScoutSuite',
          },
          {
            type: 'list',
            items: [
              'Supports AWS, Azure, and GCP.',
              'Collects information through API calls.',
              'Identifies VMs, storage containers, IAM accounts, data, and firewall ACLs.',
              'Categorizes findings by severity and generates detailed HTML reports.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Prowler and Pacu',
          },
          {
            type: 'paragraph',
            text: 'Prowler is AWS-only: detects misconfigurations/weaknesses, weak passwords, unpatched systems, insecure protocols; supports CIS Benchmarks for AWS and regulatory compliance checks.',
          },
          {
            type: 'paragraph',
            text: 'Pacu is an AWS exploitation framework: tests how cloud access credentials and permissions could be abused, includes modules for exploiting APIs and VM instances, and helps penetration testers evaluate potential unauthorized access.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Important Cloud Assessment Considerations',
          },
          {
            type: 'list',
            items: [
              '**Least privilege:** Scanning account should have only permissions necessary for the assessment.',
              '**API access:** ScoutSuite and Prowler collect cloud configuration information using API access.',
              '**Provider permission:** Review CSP acceptable use policy before scanning. ScoutSuite/Prowler use API access and do not require permission per the lesson; Pacu is more likely to require approval.',
              '**Shared responsibility:** Security responsibilities are divided between customer and CSP; cloud is not automatically more secure than on-premises.',
            ],
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'Which tool is widely used as an intercepting proxy to analyze and manipulate web application traffic?',
                options: ['Nikto', 'Burp Suite', 'ScoutSuite', 'Prowler'],
                answer: 1,
              },
              {
                q: 'What is the primary purpose of an intercepting proxy?',
                options: [
                  'Encrypting cloud storage',
                  'Monitoring CPU usage',
                  'Capturing and modifying communication between a browser and web application',
                  'Managing user permissions',
                ],
                answer: 2,
              },
              {
                q: 'Which Burp Suite feature automates input testing to identify potentially vulnerable elements?',
                options: ['Intruder', 'Dashboard', 'Scanner report', 'Browser history'],
                answer: 0,
              },
              {
                q: 'Which statement correctly describes OWASP ZAP?',
                options: [
                  'It is an AWS-only exploitation framework.',
                  'It is a commercial debugger.',
                  'It is a command-line HTTP server scanner only.',
                  'It is an open-source web application testing tool.',
                ],
                answer: 3,
              },
              {
                q: 'Which tool is primarily a command-line web server vulnerability scanner?',
                options: ['GDB', 'Nikto', 'Immunity Debugger', 'Pacu'],
                answer: 1,
              },
              {
                q: 'Which command performs a basic Nikto scan?',
                options: ['nikto -h', 'nmap -sV', 'prowler -h', 'burp -scan'],
                answer: 0,
              },
              {
                q: 'Which scanner tests HTML forms, JavaScript forms, JSON, XML, and links?',
                options: ['ScoutSuite', 'Nikto', 'Arachni', 'Prowler'],
                answer: 2,
              },
              {
                q: 'Which tool is designed for reverse engineering and supports x86, x64, and ARM architectures?',
                options: ['Nikto', 'Prowler', 'OWASP ZAP', 'Immunity Debugger'],
                answer: 3,
              },
              {
                q: 'What does GNU Debugger (GDB) allow analysts to inspect?',
                options: [
                  'Cloud IAM policies only',
                  'Memory, stack traces, and application source code',
                  'HTTP server configurations only',
                  'Firewall ACLs only',
                ],
                answer: 1,
              },
              {
                q: 'What is the main purpose of application debuggers in malware analysis?',
                options: [
                  'To inspect how malware operates internally',
                  'To manage cloud accounts',
                  'To scan network ports',
                  'To generate compliance reports',
                ],
                answer: 0,
              },
              {
                q: 'Which cloud assessment tool supports AWS, Azure, and GCP?',
                options: ['Prowler', 'Pacu', 'ScoutSuite', 'Nikto'],
                answer: 2,
              },
              {
                q: 'Which cloud auditing tool is specifically designed for AWS?',
                options: ['ScoutSuite', 'Prowler', 'Arachni', 'Burp Suite'],
                answer: 1,
              },
              {
                q: 'Which tool is an AWS exploitation framework?',
                options: ['GDB', 'Nikto', 'ScoutSuite', 'Pacu'],
                answer: 3,
              },
              {
                q: 'How does ScoutSuite collect cloud platform information?',
                options: ['Through API calls', 'Through physical network cables', 'Through browser cookies only', 'Through email headers'],
                answer: 0,
              },
              {
                q: 'What type of report does ScoutSuite generate?',
                options: ['Audio report', 'CSV-only report', 'HTML report', 'Video report'],
                answer: 2,
              },
              {
                q: 'What is the principle of least privilege?',
                options: [
                  'Give every scanner administrator access.',
                  'Give accounts only the permissions necessary to perform their tasks.',
                  'Disable all cloud accounts.',
                  'Allow unrestricted access to cloud services.',
                ],
                answer: 1,
              },
              {
                q: 'Which tool can evaluate AWS infrastructure against CIS Benchmarks?',
                options: ['Prowler', 'Arachni', 'Immunity Debugger', 'Nikto'],
                answer: 0,
              },
              {
                q: 'Before scanning cloud hosts and services, what should an organization review?',
                options: [
                  "The application's color scheme",
                  'The operating system wallpaper',
                  "The browser's history",
                  "The cloud service provider's acceptable use policy",
                ],
                answer: 3,
              },
              {
                q: 'Which statement about cloud security is correct?',
                options: [
                  'Cloud infrastructure is always more secure than on-premises infrastructure.',
                  'Customers have no security responsibilities in cloud environments.',
                  'Security responsibilities are divided between the provider and customer.',
                  'Cloud environments do not require vulnerability assessments.',
                ],
                answer: 2,
              },
              {
                q: 'An analyst needs to inspect how a suspicious executable operates internally, including its memory and execution behavior. Which type of tool is most appropriate?',
                options: ['Cloud auditing tool', 'Application debugger', 'HTTP server scanner', 'Network discovery scanner'],
                answer: 1,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'Burp Suite = intercepting proxy/web testing; Burp Intruder automates input testing; ZAP is open-source alternative.',
              'Nikto = CLI HTTP/web server scanner (`nikto -h`); Arachni tests forms, JS, JSON, XML, links.',
              'Immunity Debugger supports x86/x64/ARM and reverse engineering; GDB inspects memory, stack traces, source.',
              'ScoutSuite = multi-cloud (AWS/Azure/GCP), API-based, HTML reports; Prowler = AWS-only audit/CIS; Pacu = AWS exploitation framework.',
              'Least privilege for scan accounts; review CSP acceptable use policy; shared responsibility - cloud not automatically more secure.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Know tool-purpose distinctions: Burp/ZAP/Nikto/Arachni, Immunity Debugger vs. GDB, ScoutSuite vs. Prowler vs. Pacu, and cloud assessment considerations (least privilege, API access, CSP permission, shared responsibility).',
          },
        ],
      },
    ],
  },
  {
    id: 13,
    slug: 'scripting-analysis-concepts',
    title: 'Exploring Scripting Tools and Analysis Concepts',
    subtitle:
      'Use Bash, PowerShell, Python, Regex, JSON/XML, and SIEM/log analysis to automate tasks and identify malicious activity.',
    objective: '1.2, 1.3',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'BASH   $VAR retrieves · > overwrite · >> append · single quotes literal',
      'PS     Verb-Noun cmdlets · .ps1 · Event 4625 failed logon · Set-ExecutionPolicy',
      'REGEX  \\d digit · \\w word · \\s whitespace · ^ start · $ end',
      'SIEM   Baseline normal · auth.log · port 4444/Netcat suspicious backdoor',
    ],
    sections: [
      {
        id: 'scripting-basics',
        title: 'Scripting Languages and Bash',
        blocks: [
          {
            type: 'paragraph',
            text: 'Scripting languages are interpreted at runtime. They automate repetitive tasks, manage systems, search/analyze logs, perform security assessments, collect network information, and automate penetration-testing activities. Scripts can be used by both defenders and attackers.',
          },
          {
            type: 'table',
            headers: ['Shell', 'Description'],
            rows: [
              ['sh', 'Bourne Shell; simple, lightweight.'],
              ['bash', 'Bourne Again Shell; improved and widely used.'],
              ['ksh', 'Korn Shell; common on UNIX systems such as IBM AIX.'],
              ['csh', 'C Shell; associated with proprietary UNIX such as Solaris.'],
              ['tcsh', 'Improved version of C Shell.'],
              ['zsh', 'Z Shell; extends Bash functionality and supports plugins.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Common Linux Commands',
          },
          {
            type: 'table',
            headers: ['Command', 'Purpose'],
            rows: [
              ['cat / tail / head', 'Display file contents / last 10 lines / first 10 lines.'],
              ['touch / mkdir', 'Create empty file / create directory.'],
              ['cp / mv / rm', 'Copy / move or rename / remove files or directories.'],
              ['file / ls', 'Identify file types / list directory contents.'],
              ['locate / find', 'Search files using database / search filesystem.'],
              ['wget / curl', 'Retrieve HTTP content / retrieve content with more options.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Administrative commands to monitor: `vi/vim`, `nano`, `su`, `sudo`, `useradd`, `usermod`, `chmod`, `chown`, `mkfifo` (named pipe).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Bash Variables, Arithmetic, and Logic',
          },
          {
            type: 'paragraph',
            text: 'Variables store reusable values: `SERVER=10.0.2.26`; `$SERVER` retrieves it; `export` makes it available in the current shell environment. `$` means retrieve the value of a variable.',
          },
          {
            type: 'paragraph',
            text: 'Arithmetic operators: `+ - * / %` (modulus). Bash can use `expr` and backticks for arithmetic. Boolean operators: `== != -eq -ne -gt -lt -ge -le`. Remember: `=` assigns, `==` compares.',
          },
          {
            type: 'paragraph',
            text: 'If/else supports `if`, `elif`, `else`; comparisons are enclosed in square brackets with spaces. While loops repeat commands until a condition is met (example: guess loop until CTRL+C).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Quotes and Redirection',
          },
          {
            type: 'table',
            headers: ['Syntax', 'Purpose'],
            rows: [
              ["Single quotes ' '", 'Treat enclosed content as literal text.'],
              ['Double quotes " "', 'Preserve text while allowing variable and command substitution.'],
              ['Backticks ` `', 'Execute a command and substitute its output.'],
              ['>', 'Redirect output and overwrite destination file.'],
              ['>>', 'Append output to end of file.'],
              ['|', 'Pipe output into another command.'],
            ],
          },
          {
            type: 'tip',
            text: 'Single quotes prevent command substitution; double quotes allow it. `>` overwrites; `>>` appends.',
          },
        ],
      },
      {
        id: 'powershell-python',
        title: 'PowerShell, WMIC, and Python',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Windows PowerShell',
          },
          {
            type: 'paragraph',
            text: 'PowerShell provides advanced Windows command-line and scripting capabilities. It uses cmdlets with Verb-Noun naming, `.ps1` scripts, supports automation/admin tasks, and can access Windows logs and system information.',
          },
          {
            type: 'table',
            headers: ['Cmdlet', 'Purpose'],
            rows: [
              ['Get-Help', 'Displays help information.'],
              ['Invoke-Command', 'Executes commands.'],
              ['New-Item / Set-Content / Get-Content', 'Create item / write content / read content.'],
              ['Get-EventLog', 'Retrieves event log information.'],
              ['Set-ExecutionPolicy', 'Changes script execution policy.'],
            ],
          },
          {
            type: 'callout',
            title: 'Important PowerShell points',
            tone: 'warning',
            text: 'Event ID 4625 identifies failed logon attempts in the Windows Security log. Set-ExecutionPolicy changes script execution policy and should be monitored because it can weaken security controls.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'WMIC and Python',
          },
          {
            type: 'paragraph',
            text: 'WMIC (Windows Management Instrumentation Command-Line) is used for Windows administration/automation, queries hardware/software/OS/services, can execute commands remotely on authenticated hosts, and can be abused by attackers for remote execution.',
          },
          {
            type: 'paragraph',
            text: 'Python is an interpreted, high-level language with `.py` scripts and a required runtime. It supports many libraries and is used for log analysis, network traffic analysis, malware detection, system monitoring, reconnaissance, and exploitation.',
          },
        ],
      },
      {
        id: 'regex-json-xml',
        title: 'Regular Expressions, JSON, and XML',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Regular Expressions (Regex)',
          },
          {
            type: 'paragraph',
            text: 'Regex matches patterns in text when the exact value is unknown but its format is predictable (credit cards, phone numbers, emails, log patterns, search/replace).',
          },
          {
            type: 'table',
            headers: ['Symbol', 'Meaning'],
            rows: [
              ['.', 'Matches any character.'],
              ['* / ?', 'Zero or more / zero or one occurrence.'],
              ['[ABC] / [A-Z]', 'One character from set / range.'],
              ['\\w / \\d / \\s', 'Word character / digit / whitespace.'],
              ['^ / $', 'Beginning / end of a string.'],
              ['{1,3}', 'Quantifier: between one and three occurrences.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Example: `\\d{3}[-.\\s]\\d{3}[-.\\s]\\d{4}` matches phone numbers with three digits, separator, three digits, separator, four digits. Regex is pattern matching, not simply searching for an exact known value.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'JSON and XML',
          },
          {
            type: 'table',
            headers: ['JSON', 'XML'],
            rows: [
              ['Uses key/value pairs.', 'Uses opening and closing tags.'],
              ['Uses {} and [] for arrays.', 'Uses custom tags.'],
              ['Simpler syntax.', 'More verbose syntax.'],
              ['Object-oriented data format.', 'Markup language.'],
              ['Supports strings, objects, numbers, arrays, Boolean, null.', 'Primarily designed to transfer data.'],
            ],
          },
          {
            type: 'callout',
            title: 'Security consideration',
            tone: 'warning',
            text: 'Both JSON and XML can transmit sensitive information such as usernames, passwords, and PII. Input validation and transport encryption are important protections.',
          },
        ],
      },
      {
        id: 'malicious-activity-analysis',
        title: 'Identifying Malicious Activity Through Analysis',
        blocks: [
          {
            type: 'paragraph',
            text: 'Security analysts identify malicious activity by looking for unusual patterns and anomalies. Methods include network traffic analysis, log monitoring, user activity monitoring, malware analysis, SIEM analysis, endpoint protection, and IDS/IPS monitoring.',
          },
          {
            type: 'definition',
            term: 'Anomalous activity',
            text: 'Behavior that differs from normal system behavior. An anomaly does not automatically mean an attack.',
          },
          {
            type: 'table',
            headers: ['Indicator', 'Possible Explanation'],
            rows: [
              ['Unusual network traffic', 'Data exfiltration or legitimate traffic spike.'],
              ['High CPU or memory usage', 'Malware, resource-intensive apps, or hardware issues.'],
              ['Suspicious user behavior', 'Unauthorized access or configuration changes.'],
              ['Unexpected system crashes', 'Malware, software bugs, or hardware failure.'],
            ],
          },
          {
            type: 'definition',
            term: 'Baseline',
            text: 'A representation of normal system, network, and user behavior. Compare current activity against baselines to identify anomalies.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Accounts, Output, and Service Interruption',
          },
          {
            type: 'paragraph',
            text: 'Unexpected account creation may indicate unauthorized access, privilege escalation, backdoor creation, insider threats, or attempts to hide activity. Ghost accounts conceal activity. Context is important.',
          },
          {
            type: 'paragraph',
            text: 'Unexpected outbound communication can indicate data exfiltration, C2, backdoors, or secondary malware. Look for unusual traffic, unknown files/processes, unexpected app communication, suspicious IPs, unusual protocols, large external transfers, off-hours communication, suspicious/recently registered domains, and encrypted/obfuscated communication.',
          },
          {
            type: 'paragraph',
            text: 'Service interruption may be caused by DoS attacks, ransomware, exploited vulnerabilities, or insider threats. Application logs help detect unauthorized access, repeated login attempts, configuration changes, unusual behavior, incident sources, and audit activity.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SIEM Investigation Example (Wazuh)',
          },
          {
            type: 'steps',
            items: [
              'Identify suspicious activity: spike in auth failures/unusual alerts in dashboard.',
              'Confirm failed logins: check `/var/log/auth.log`, filter for failed password (repeated attempts against user `tux`).',
              'Investigate further: SIEM correlates events showing successful password attack and additional suspicious activity/MITRE ATT&CK techniques.',
              'Identify new account: search auth log for new user; discover `hax0r`.',
              'Identify backdoor: suspicious activity on port 4444 (commonly Metasploit); `netstat`/`ss` shows Netcat backdoor.',
            ],
          },
          {
            type: 'tip',
            text: 'A combination of failed logins, successful authentication, unexpected account creation, and suspicious network connections can indicate a successful compromise.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What distinguishes scripting languages from compiled programming languages according to the lesson?',
                options: [
                  'They require no runtime environment.',
                  'They are interpreted at runtime.',
                  'They always run faster than compiled programs.',
                  'They cannot interact with operating systems.',
                ],
                answer: 1,
              },
              {
                q: 'Which command displays the last 10 lines of a file?',
                options: ['head', 'cat', 'tail', 'touch'],
                answer: 2,
              },
              {
                q: 'Which command executes another command with elevated privileges?',
                options: ['sudo', 'chmod', 'useradd', 'locate'],
                answer: 0,
              },
              {
                q: 'In Bash, what does `$SERVER` represent?',
                options: [
                  'A command to create a server.',
                  'A variable declaration.',
                  'A directory named SERVER.',
                  'The value stored in the SERVER variable.',
                ],
                answer: 3,
              },
              {
                q: 'Which operator represents greater than in Bash comparisons?',
                options: ['-lt', '-gt', '-eq', '-ne'],
                answer: 1,
              },
              {
                q: 'What is the purpose of a while loop?',
                options: [
                  'To delete files automatically.',
                  'To compare two variables once.',
                  'To repeatedly execute commands until a condition is met.',
                  'To redirect output to a file.',
                ],
                answer: 2,
              },
              {
                q: 'Which quotation type treats enclosed content as literal text?',
                options: ['Single quotes', 'Double quotes', 'Backticks', 'Parentheses'],
                answer: 0,
              },
              {
                q: 'What is the difference between `>` and `>>`?',
                options: [
                  'Both append output.',
                  'Both overwrite files.',
                  '`>` reads files, while `>>` deletes files.',
                  '`>` overwrites, while `>>` appends.',
                ],
                answer: 3,
              },
              {
                q: 'Which statement correctly describes PowerShell?',
                options: [
                  'It only supports Linux systems.',
                  'It uses Verb-Noun cmdlets and `.ps1` scripts.',
                  'It is a compiled programming language.',
                  'It cannot access Windows event logs.',
                ],
                answer: 1,
              },
              {
                q: 'What does Windows Security Event ID 4625 represent?',
                options: ['Successful login.', 'New user creation.', 'Failed logon attempt.', 'Firewall disabled.'],
                answer: 2,
              },
              {
                q: 'Which Windows tool can be abused to execute commands remotely on authenticated hosts?',
                options: ['WMIC', 'Nano', 'GDB', 'Nikto'],
                answer: 0,
              },
              {
                q: 'What is the primary purpose of regular expressions?',
                options: [
                  'Encrypting network traffic.',
                  'Managing user permissions.',
                  'Creating virtual machines.',
                  'Matching patterns in text and data.',
                ],
                answer: 3,
              },
              {
                q: 'Which regex symbol represents a digit?',
                options: ['\\w', '\\d', '\\s', '^'],
                answer: 1,
              },
              {
                q: 'What does the `$` symbol represent in regular expressions?',
                options: ['Beginning of a string.', 'Any digit.', 'End of a string.', 'Any whitespace.'],
                answer: 2,
              },
              {
                q: 'Which statement correctly describes JSON?',
                options: [
                  'It uses key/value pairs, curly brackets, and arrays.',
                  'It requires opening and closing tags.',
                  'It is exclusively used for database encryption.',
                  'It is a compiled programming language.',
                ],
                answer: 0,
              },
              {
                q: 'What is the primary difference between JSON and XML?',
                options: [
                  'JSON cannot transfer data.',
                  'XML only works with JavaScript.',
                  'JSON requires opening and closing tags.',
                  'JSON uses key/value pairs, while XML uses tags.',
                ],
                answer: 3,
              },
              {
                q: 'What is a baseline in security monitoring?',
                options: [
                  'A list of known malicious IP addresses.',
                  'A representation of normal expected behavior.',
                  'A collection of compromised accounts.',
                  'A record of all blocked connections.',
                ],
                answer: 1,
              },
              {
                q: 'Why might an attacker create a new user account after compromising a system?',
                options: [
                  'To improve system performance.',
                  'To update the operating system.',
                  'To maintain access or establish a backdoor.',
                  'To reduce network traffic.',
                ],
                answer: 2,
              },
              {
                q: 'In the Wazuh investigation example, what did the discovery of port 4444 and Netcat indicate?',
                options: [
                  'A suspicious backdoor connection.',
                  'A normal software update.',
                  'A DNS configuration issue.',
                  'A legitimate database connection.',
                ],
                answer: 0,
              },
              {
                q: 'Which sequence best describes the attack demonstrated in the Wazuh example?',
                options: [
                  'New account creation → failed login → firewall update → system recovery.',
                  'Netcat connection → successful login → password attack → account removal.',
                  'Service interruption → software update → new account → successful backup.',
                  'Password attack → successful access → new account creation → Netcat backdoor.',
                ],
                answer: 3,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'Bash: $VAR retrieves value; = assigns, == compares; -gt/-lt/-eq compare; > overwrites, >> appends.',
              'Single quotes literal; double quotes allow variable/command substitution; backticks execute command.',
              'PowerShell: Verb-Noun cmdlets, .ps1 scripts, Event ID 4625 failed logon, Set-ExecutionPolicy changes script policy.',
              'WMIC can be abused for remote execution; Python .py interpreted with many security libraries.',
              'Regex: \\d digit, \\w word, \\s whitespace, ^ start, $ end; JSON key/value pairs, XML tags.',
              'Baseline = normal behavior; ghost account hides activity; auth.log for Linux auth; port 4444/Netcat suspicious backdoor.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Focus on Bash operators/quotes/redirection, PowerShell cmdlets/Event 4625/Set-ExecutionPolicy, Regex symbols, JSON vs. XML, and recognizing compromise via logs/SIEM (failed logins, new account, suspicious port/backdoor).',
          },
        ],
      },
    ],
  },
  {
    id: 14,
    slug: 'application-security-mitigation',
    title: 'Understanding Application Security and Attack Mitigation Best Practices',
    subtitle:
      'Apply secure development practices and identify mitigations for overflow, injection, web, session, and application-layer attacks.',
    objective: '2.4',
    status: 'available',
    minutes: 30,
    cheatSheet: [
      'SSDLC  Security in every stage · server-side validation always',
      'INJECT SQLi = parameterized queries · IDOR = authz check · XXE/XML bomb harden parser',
      'WEB    XSS encode/sanitize · traversal block ../ · RFI remote/LFI local file',
      'SESSION Random IDs · HTTPS/secure cookies · timeout · anti-CSRF token · new ID after auth',
    ],
    sections: [
      {
        id: 'secure-development',
        title: 'Secure Software Development Practices',
        blocks: [
          {
            type: 'paragraph',
            text: 'SSDLC integrates security into every stage of software development, from design to deployment. Unlike traditional SDLC, it ensures applications are both functional and secure through continuous security testing and monitoring.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'OWASP Testing Guide',
          },
          {
            type: 'list',
            items: [
              'Information gathering.',
              'Configuration and deployment management.',
              'Identity management.',
              'Input validation.',
              'Error handling and logging.',
              'Cryptography.',
              'Business logic.',
              'Client-side testing.',
              'Web services.',
              'Mobile security.',
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Authentication Attacks and Protections',
          },
          {
            type: 'table',
            headers: ['Attack', 'Explanation'],
            rows: [
              ['On-path attack', 'Attacker intercepts communication between two endpoints.'],
              ['Password spraying', 'Tries a small number of common passwords against multiple accounts.'],
              ['Credential stuffing', 'Uses stolen username/password combinations against other services.'],
              ['Broken authentication', 'Application fails to properly protect authentication or user sessions.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Protections: strong password policies, account lockouts, MFA, HTTPS/VPN encryption, secure password reset, secure credential storage, and protection against session hijacking.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Secure Coding Practices',
          },
          {
            type: 'table',
            headers: ['Practice', 'Purpose'],
            rows: [
              ['Input validation', 'Checks user input before processing; must happen server-side.'],
              ['Normalization / Sanitization', 'Converts input to consistent format / removes or neutralizes unsafe input.'],
              ['Output encoding', 'Ensures user input is treated as data, not executable code.'],
              ['Parameterized queries', 'Separates SQL commands from user-provided values.'],
              ['Data protection', 'Protects sensitive information through encryption and secure storage.'],
              ['Secure session IDs / cookies', 'Random, long, unpredictable IDs; HTTPS-only and secure cookie settings.'],
              ['Session timeouts / Access controls', 'Ends inactive sessions; restricts access to authorized users.'],
            ],
          },
          {
            type: 'callout',
            title: 'Server-side validation',
            tone: 'warning',
            text: 'Client-side input validation can be bypassed. Always perform input validation on the server.',
          },
        ],
      },
      {
        id: 'overflow-injection',
        title: 'Overflow and Injection Attacks',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Overflow Attacks',
          },
          {
            type: 'table',
            headers: ['Attack', 'Explanation', 'Mitigation'],
            rows: [
              ['Buffer overflow', 'Writes more data into a buffer than it can hold, overwriting adjacent memory.', 'Input validation, safe coding, ASLR.'],
              ['Heap overflow', 'Overwrites data in dynamically allocated memory.', 'Safe memory management and validation.'],
              ['Stack overflow', 'Exceeds the memory available in the stack.', 'Safe programming and ASLR.'],
              ['Integer overflow', 'Number exceeds max value its data type can store, potentially wrapping around.', 'Range checking and type-safe libraries.'],
              ['Heartbleed', 'OpenSSL vulnerability exposing up to 64 KB of server memory through malformed heartbeat requests.', 'Patch OpenSSL and replace potentially compromised certificates.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Stack stores temporary function data/local variables/return addresses; heap stores dynamically allocated memory/larger objects. Memory leak = allocated memory not released. ASLR randomizes memory locations. Least privilege limits damage. C/C++ unsafe functions like `strcpy` require careful handling.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'SQL Injection and Prompt Injection',
          },
          {
            type: 'paragraph',
            text: 'SQL injection inserts SQL commands into application input to manipulate database queries. Common targets: URL parameters, form fields, cookies, POST data, HTTP headers. Example: `\' OR 1=1--` (`1=1` always true, `--` comments out remaining SQL). Mitigation: parameterized queries and server-side input validation.',
          },
          {
            type: 'paragraph',
            text: 'Prompt injection manipulates an AI chatbot/language model through malicious input, causing inappropriate responses, information leakage, or unauthorized actions (example: Microsoft’s Tay).',
          },
          {
            type: 'heading',
            level: 3,
            text: 'IDOR and XML Attacks',
          },
          {
            type: 'definition',
            term: 'IDOR (Insecure Direct Object Reference)',
            text: 'Attacker changes a parameter referencing an object they are not authorized to access (e.g., `acctname=bob` to `acctname=alice`). Mitigation: enforce authorization checks for every requested resource.',
          },
          {
            type: 'table',
            headers: ['XML Attack', 'Explanation', 'Mitigation'],
            rows: [
              ['XML Bomb (Billion Laughs)', 'Expands XML entities exponentially, consuming memory and potentially crashing system.', 'Validate XML input and securely configure XML parsers.'],
              ['XXE (XML External Entity)', 'Uses XML entities to request local or external resources, such as a server’s password file.', 'Validate XML input and securely configure XML parsers.'],
            ],
          },
        ],
      },
      {
        id: 'web-session-attacks',
        title: 'Web and Session Attacks',
        blocks: [
          {
            type: 'heading',
            level: 3,
            text: 'Directory Traversal and XSS',
          },
          {
            type: 'paragraph',
            text: 'Directory traversal allows access to files outside the intended web directory using sequences like `../../`; URL encoding can hide characters (`%2E%2E%2F`) and expose sensitive files like Linux `/etc/passwd`. Mitigate by validating input, restricting file access to approved directories, blocking traversal sequences, and avoiding user-supplied file paths directly.',
          },
          {
            type: 'table',
            headers: ['XSS Type', 'Explanation'],
            rows: [
              ['Reflected XSS', 'Malicious script is returned by the server in response to a request, often through a crafted link.'],
              ['Persistent/Stored XSS', 'Malicious script is stored in the application (e.g., database) and executes for future visitors.'],
            ],
          },
          {
            type: 'paragraph',
            text: 'XSS mitigation: input validation, sanitization, and context-appropriate output encoding.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'File Inclusion',
          },
          {
            type: 'pairs',
            items: [
              { term: 'RFI (Remote File Inclusion)', text: 'Attacker forces an application to include a malicious file hosted remotely.' },
              { term: 'LFI (Local File Inclusion)', text: 'Attacker forces an application to include or execute a file already present on the server.' },
            ],
          },
          {
            type: 'paragraph',
            text: 'Mitigation: validate file paths and restrict applications to approved files and locations.',
          },
          {
            type: 'heading',
            level: 3,
            text: 'Session Attacks',
          },
          {
            type: 'paragraph',
            text: 'HTTP is stateless, so websites use cookies and sessions. Session cookies are stored in memory and removed when browser closes; persistent cookies remain until deleted/expired.',
          },
          {
            type: 'table',
            headers: ['Attack', 'Explanation', 'Protection'],
            rows: [
              ['Session hijacking', 'Attacker steals or takes over an existing session ID.', 'HTTPS, secure cookies, new session IDs.'],
              ['Session prediction', 'Attacker predicts future session tokens.', 'Random, unpredictable session tokens.'],
              ['CSRF/XSRF', 'Tricks an authenticated user’s browser into performing an unwanted action.', 'Unique, unpredictable anti-CSRF tokens.'],
              ['Cookie poisoning', 'Attacker modifies cookie contents to exploit an application.', 'Validate/protect cookie contents; encrypt sensitive cookie data.'],
              ['Session fixation', 'Attacker makes a victim use a session ID known to the attacker.', 'Generate a new session ID after authentication.'],
            ],
          },
        ],
      },
      {
        id: 'other-vulnerabilities',
        title: 'Other Application Vulnerabilities and Mitigation Controls',
        blocks: [
          {
            type: 'table',
            headers: ['Vulnerability', 'Explanation', 'Mitigation'],
            rows: [
              ['Broken access control', 'Application fails to enforce permissions correctly, allowing unauthorized access/modification.', 'Proper authorization checks and regular security testing.'],
              ['SSRF', 'Attacker manipulates a web app into sending unauthorized requests to internal/external systems.', 'Validate input, allow only trusted hosts, block unauthorized outbound requests, firewalls/segmentation, secure coding.'],
              ['Data poisoning', 'Attacker manipulates AI/ML training data, causing inaccurate/biased/unreliable results.', 'Data validation, diversity, anomaly detection, robust models, regular testing/auditing.'],
            ],
          },
          {
            type: 'heading',
            level: 3,
            text: 'Implementing Controls to Prevent Attacks',
          },
          {
            type: 'list',
            items: [
              'Apply security throughout the development lifecycle.',
              'Validate and sanitize input.',
              'Use encryption and proper key management.',
              'Enforce authentication and access controls.',
              'Patch and maintain applications.',
              'Perform regular security testing.',
              'Train developers and users.',
              'Review application security regularly.',
            ],
          },
          {
            type: 'callout',
            title: 'End-of-life applications',
            tone: 'warning',
            text: 'End-of-life applications no longer receive vendor security patches, making patching unavailable. They should be replaced or isolated with appropriate compensating controls.',
          },
        ],
      },
      {
        id: 'practice-questions',
        title: 'Practice Questions',
        blocks: [
          {
            type: 'paragraph',
            text: 'Work through the questions without looking at the notes. Pick an answer to check it instantly.',
          },
          {
            type: 'quiz',
            questions: [
              {
                q: 'What is the main difference between SSDLC and traditional SDLC?',
                options: [
                  'SSDLC focuses only on application performance.',
                  'SSDLC integrates security throughout development.',
                  'SSDLC removes the testing stage.',
                  'SSDLC focuses only on user requirements.',
                ],
                answer: 1,
              },
              {
                q: 'An attacker tries a few common passwords against many different user accounts. What is this attack?',
                options: ['Credential stuffing', 'Session hijacking', 'Password spraying', 'Brute-force encryption'],
                answer: 2,
              },
              {
                q: 'Which security control must always be implemented on the server side?',
                options: ['Input validation', 'User interface validation', 'Browser-side formatting', 'Client-side error messages'],
                answer: 0,
              },
              {
                q: 'What is the purpose of output encoding?',
                options: [
                  'Encrypt database passwords.',
                  'Randomize session identifiers.',
                  'Prevent unauthorized network access.',
                  'Ensure user input is treated as data rather than executable code.',
                ],
                answer: 3,
              },
              {
                q: 'Which technique is most effective against SQL injection?',
                options: ['Disabling cookies', 'Parameterized queries', 'Increasing session timeouts', 'Using stronger Wi-Fi encryption'],
                answer: 1,
              },
              {
                q: 'What does ASLR do?',
                options: [
                  'Randomizes memory locations to make exploitation harder.',
                  'Encrypts all application files.',
                  'Blocks SQL queries.',
                  'Prevents password spraying.',
                ],
                answer: 0,
              },
              {
                q: 'Which vulnerability allows an attacker to read up to 64 KB of server memory through a malformed heartbeat request?',
                options: ['Heartbleed', 'SQL injection', 'Integer overflow', 'Directory traversal'],
                answer: 0,
              },
              {
                q: 'What happens during an integer overflow?',
                options: [
                  "A user accesses another user's account.",
                  'A server sends unauthorized HTTP requests.',
                  'A number exceeds the maximum value its data type can store.',
                  'A script executes in a browser.',
                ],
                answer: 2,
              },
              {
                q: "An attacker injects `' OR 1=1--` into a login form. What type of attack is this?",
                options: ['XXE', 'SQL injection', 'CSRF', 'SSRF'],
                answer: 1,
              },
              {
                q: "An attacker changes `acctname=bob` to `acctname=alice` and accesses Alice's information. What vulnerability is being exploited?",
                options: ['Buffer overflow', 'Prompt injection', 'Insecure direct object reference', 'Session prediction'],
                answer: 2,
              },
              {
                q: 'Which XML attack uses exponential entity expansion to consume system memory?',
                options: ['XXE', 'XML Bomb', 'XSS', 'RFI'],
                answer: 1,
              },
              {
                q: "Which XML attack can request a server's local password file?",
                options: ['XML Bomb', 'SQL injection', 'Stored XSS', 'XXE'],
                answer: 3,
              },
              {
                q: 'An attacker uses `../../etc/passwd` to access a server file. What is this attack?',
                options: ['Directory traversal', 'Credential stuffing', 'Session fixation', 'Data poisoning'],
                answer: 0,
              },
              {
                q: "Malicious JavaScript is stored in a website's comment section and executes whenever future visitors view the page. What is this?",
                options: ['Reflected XSS', 'Stored XSS', 'CSRF', 'SSRF'],
                answer: 1,
              },
              {
                q: 'What is the difference between RFI and LFI?',
                options: [
                  'RFI targets databases; LFI targets cookies.',
                  'RFI steals sessions; LFI predicts sessions.',
                  'RFI includes a remote file; LFI includes a local file.',
                  'RFI targets memory; LFI targets network traffic.',
                ],
                answer: 2,
              },
              {
                q: 'An attacker predicts a future valid session token to take over a session. What is this attack?',
                options: ['Cookie poisoning', 'Session hijacking', 'CSRF', 'Session prediction'],
                answer: 3,
              },
              {
                q: 'What is the primary purpose of an anti-CSRF token?',
                options: [
                  'Prevent SQL injection.',
                  "Verify that a request was legitimately generated through the user's application session.",
                  'Encrypt database records.',
                  'Prevent buffer overflows.',
                ],
                answer: 1,
              },
              {
                q: 'An attacker manipulates a vulnerable web application into sending requests to internal systems. What is this attack?',
                options: ['SSRF', 'XSS', 'RFI', 'Password spraying'],
                answer: 0,
              },
              {
                q: 'What is the primary goal of a data poisoning attack?',
                options: [
                  'Steal session cookies.',
                  'Overflow application memory.',
                  'Corrupt AI/ML training data to influence model results.',
                  'Access unauthorized server files.',
                ],
                answer: 2,
              },
              {
                q: 'Which combination provides the best protection against session-related attacks?',
                options: [
                  'Short passwords and permanent sessions.',
                  'Client-side validation only.',
                  'Shared session IDs between users.',
                  'Random session IDs, secure cookies, HTTPS, and session timeouts.',
                ],
                answer: 3,
              },
            ],
          },
          {
            type: 'remember',
            items: [
              'SSDLC = security throughout lifecycle; OWASP Testing Guide = structured web app testing.',
              'Password spraying = few passwords/many accounts; Credential stuffing = stolen creds reused; On-path = intercepts communication.',
              'Server-side validation always; output encoding treats input as data; parameterized queries prevent SQLi.',
              'Buffer/heap/stack/integer overflow distinctions; Heartbleed leaks up to 64 KB; ASLR randomizes memory.',
              'IDOR = change object reference + missing authz check; XML Bomb = entity expansion; XXE = external/local resource request.',
              'Directory traversal uses ../; Reflected XSS returned in response; Stored XSS persisted; RFI remote file, LFI local file.',
              'Session hijacking steals existing ID; prediction guesses future token; CSRF uses anti-CSRF token; fixation = new ID after auth.',
              'SSRF makes server send unauthorized requests; data poisoning corrupts ML training data; EOL apps replace/isolate.',
            ],
          },
          {
            type: 'callout',
            title: 'Exam priority',
            tone: 'success',
            text: 'Distinguish attack types (SQLi, XSS, CSRF, SSRF, XXE, IDOR, traversal, session attacks, overflows) and match each to its primary mitigation.',
          },
        ],
      },
    ],
  },
]
