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

  // The remaining 13 lessons are placeholders. Replace `status: 'coming'`
  // with 'available' and add sections as you write each summary.
  {
    id: 2,
    slug: 'threat-intelligence',
    title: 'Threat Intelligence & Analysis',
    subtitle: 'Gather, analyze and apply threat intelligence to anticipate attacks.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 3,
    slug: 'vulnerability-scanning',
    title: 'Vulnerability Scanning & Assessment',
    subtitle: 'Run, interpret and validate vulnerability scans.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 4,
    slug: 'siem',
    title: 'Security Information & Event Management',
    subtitle: 'Collect, correlate and visualize security data with SIEM tools.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 5,
    slug: 'log-analysis',
    title: 'Log Analysis & Alerting',
    subtitle: 'Analyze logs and tune alerts to detect meaningful activity.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 6,
    slug: 'incident-response-fundamentals',
    title: 'Incident Response Fundamentals',
    subtitle: 'Understand the incident response lifecycle and team roles.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 7,
    slug: 'incident-detection-analysis',
    title: 'Incident Detection & Analysis',
    subtitle: 'Detect, scope and triage security incidents.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 8,
    slug: 'containment-eradication-recovery',
    title: 'Containment, Eradication & Recovery',
    subtitle: 'Contain threats, remove root causes and restore operations.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 9,
    slug: 'threat-hunting',
    title: 'Threat Hunting',
    subtitle: 'Proactively search for threats that evade automated detection.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 10,
    slug: 'digital-forensics',
    title: 'Digital Forensics Fundamentals',
    subtitle: 'Collect, preserve and analyze digital evidence.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 11,
    slug: 'risk-management-governance',
    title: 'Risk Management & Governance',
    subtitle: 'Assess, treat and communicate organizational risk.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 12,
    slug: 'compliance-frameworks',
    title: 'Compliance & Frameworks',
    subtitle: 'Navigate laws, regulations and security frameworks.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 13,
    slug: 'cloud-security',
    title: 'Cloud & Virtualization Security',
    subtitle: 'Secure cloud workloads, identities and virtual infrastructure.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
  {
    id: 14,
    slug: 'secure-development-automation',
    title: 'Secure Development & Automation',
    subtitle: 'Integrate security into software delivery and automation.',
    status: 'coming',
    minutes: 0,
    sections: [],
  },
]
