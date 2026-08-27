const CHAPTER_DATA = {
  rq: [
    {
      num: "1.1",
      q: "What is meant by the CIA triad?",
      a: `<p>The CIA triad is the set of three core objectives at the heart of computer security: <b>Confidentiality</b>, <b>Integrity</b>, and <b>Availability</b>.</p>
      <ul>
        <li><b>Confidentiality</b> — preserving authorized restrictions on information access and disclosure, including protecting personal privacy and proprietary information. A loss of confidentiality is the unauthorized disclosure of information.</li>
        <li><b>Integrity</b> — guarding against improper modification or destruction of information, including ensuring information non-repudiation and authenticity. A loss of integrity is the unauthorized modification or destruction of information.</li>
        <li><b>Availability</b> — ensuring timely and reliable access to and use of information. A loss of availability is the disruption of access to, or use of, an information system.</li>
      </ul>`
    },
    {
      num: "1.2",
      q: "What is the difference between data integrity and system integrity?",
      a: `<p><b>Data integrity</b> assures that information and programs are changed only in a specified and authorized manner.</p>
      <p><b>System integrity</b> assures that a system performs its intended function in an unimpaired manner, free from deliberate or inadvertent unauthorized manipulation of the system.</p>`
    },
    {
      num: "1.3",
      q: "List and briefly define the kinds of threat consequences and the types of threat actions which cause these consequences.",
      a: `<p>Four threat consequences, each with the threat actions (attacks) that cause it (based on RFC 4949):</p>
      <ul>
        <li><b>Unauthorized Disclosure</b> — an entity gains access to data it is not authorized for. Caused by: <b>Exposure</b> (sensitive data directly released to an unauthorized entity), <b>Interception</b> (an unauthorized entity directly accesses data in transit), <b>Inference</b> (indirectly deducing sensitive data by reasoning from communication characteristics/by-products), <b>Intrusion</b> (gaining access by circumventing a system's security protections).</li>
        <li><b>Deception</b> — an authorized entity receives false data and believes it to be true. Caused by: <b>Masquerade</b> (posing as an authorized entity), <b>Falsification</b> (false data deceive an authorized entity), <b>Repudiation</b> (falsely denying responsibility for an act).</li>
        <li><b>Disruption</b> — interrupts or prevents correct operation of system services/functions. Caused by: <b>Incapacitation</b> (disabling a system component), <b>Corruption</b> (adversely modifying system functions or data), <b>Obstruction</b> (interrupting delivery of services by hindering operation).</li>
        <li><b>Usurpation</b> — an unauthorized entity gains control of system services/functions. Caused by: <b>Misappropriation</b> (assuming unauthorized control of a system resource), <b>Misuse</b> (causing a component to perform a function detrimental to security).</li>
      </ul>`
    },
    {
      num: "1.4",
      q: "List and briefly define the fundamental security design principles.",
      a: `<ul>
        <li><b>Economy of mechanism</b> — keep security mechanisms as simple and small as possible.</li>
        <li><b>Fail-safe defaults</b> — default access decision should be denial, with access granted only under specific conditions.</li>
        <li><b>Complete mediation</b> — every access to every object must be checked for authority.</li>
        <li><b>Open design</b> — security should not depend on secrecy of the design/implementation.</li>
        <li><b>Separation of privilege</b> — require multiple, independent conditions to grant access.</li>
        <li><b>Least privilege</b> — every process/user should operate with the minimum privileges needed.</li>
        <li><b>Least common mechanism</b> — minimize the functions/mechanisms shared by more than one user.</li>
        <li><b>Psychological acceptability</b> — security mechanisms should not add undue difficulty to normal use.</li>
        <li><b>Isolation</b> — separate public-access systems, sensitive processes/data, and security mechanisms from one another.</li>
        <li><b>Encapsulation</b> — a specific form of isolation based on object-oriented functionality.</li>
        <li><b>Modularity</b> — develop security functions as standalone, well-defined, reusable modules.</li>
        <li><b>Layering</b> — use multiple, overlapping protection approaches (defense in depth).</li>
        <li><b>Least astonishment</b> — a program or interface should always behave in the way the user expects.</li>
      </ul>`
    },
    {
      num: "1.5",
      q: "What is a security policy? What are the actions involved when implementing a security policy?",
      a: `<p>A <b>security policy</b> is a formal statement of the rules by which people who are given access to an organization's technology and information assets must abide.</p>
      <p>Implementing a security policy involves four complementary courses of action:</p>
      <ul>
        <li><b>Prevention</b> — ideal, but not always achievable: preventing attackers from violating the policy.</li>
        <li><b>Detection</b> — detecting and reporting violation attempts, useful both when prevention fails and when an attack is underway.</li>
        <li><b>Response</b> — halting, containing, and recovering from an attack, per an incident response plan.</li>
        <li><b>Recovery</b> — e.g. use of backup plans, to restore normal operation.</li>
      </ul>`
    },
    {
      num: "1.6",
      q: "Differentiate between a network attack surface and a software attack surface.",
      a: `<p>The <b>network attack surface</b> refers to vulnerabilities over an enterprise network, wide-area network, or the Internet — including network protocol vulnerabilities (e.g. those used for denial-of-service attacks), disruption of communication links, and various forms of intruder attacks.</p>
      <p>The <b>software attack surface</b> refers to vulnerabilities in application, utility, or operating system code — with particular focus on Web server software.</p>`
    }
  ],
  mcq: [
    {
      q: "Which of the following is NOT one of the three objectives in the classic CIA triad?",
      options: ["Confidentiality", "Integrity", "Availability", "Accountability"],
      correct: 3,
      explain: "The CIA triad is Confidentiality, Integrity, and Availability. Authenticity and accountability are often cited as additional concepts beyond the triad, not part of it."
    },
    {
      q: "According to FIPS 199, a loss of integrity is defined as:",
      options: [
        "Unauthorized disclosure of information",
        "Unauthorized modification or destruction of information",
        "Disruption of access to an information system",
        "Failure to verify a user's identity"
      ],
      correct: 1,
      explain: "Integrity means guarding against improper information modification or destruction. A loss of integrity is unauthorized modification or destruction of information."
    },
    {
      q: "Which fundamental security design principle states that access should be denied by default unless explicit permission has been granted?",
      options: ["Complete mediation", "Fail-safe defaults", "Open design", "Least common mechanism"],
      correct: 1,
      explain: "Fail-safe defaults means the default access decision should be denial, with access granted only under specific, explicitly permitted conditions."
    },
    {
      q: "The principle requiring that every access to every object be checked for authority, every single time, is called:",
      options: ["Least privilege", "Complete mediation", "Separation of privilege", "Isolation"],
      correct: 1,
      explain: "Complete mediation requires checking authority on every access attempt, not just the first — this rules out caching access decisions without re-validation."
    },
    {
      q: "\u201cEconomy of mechanism\u201d as a security design principle primarily advocates for:",
      options: [
        "Minimizing shared resources among users",
        "Keeping security mechanisms as simple and small as possible so they can be verified",
        "Hiding the internal workings of a system from attackers",
        "Requiring two independent credentials to grant access"
      ],
      correct: 1,
      explain: "Economy of mechanism keeps the design small and simple enough to be thoroughly tested, verified, and reasoned about — reducing the trusted computing base."
    },
    {
      q: "A phishing email that tricks an employee into revealing their password targets which attack surface?",
      options: ["Network attack surface", "Software attack surface", "Human attack surface", "Physical attack surface"],
      correct: 2,
      explain: "Social engineering exploits people rather than code or protocols, placing it squarely in the human attack surface."
    },
    {
      q: "In an attack tree, a node whose child sub-goals must ALL be accomplished for the parent goal to succeed is a(n):",
      options: ["OR node", "Leaf node", "AND node", "Root node"],
      correct: 2,
      explain: "AND nodes require every child sub-goal to be achieved together; OR nodes need only one child to succeed."
    },
    {
      q: "An attacker who intercepts and reads unencrypted network traffic without altering it is carrying out what type of attack?",
      options: ["An active attack", "A passive attack", "An availability attack", "An integrity attack"],
      correct: 1,
      explain: "Passive attacks (eavesdropping, traffic analysis) attempt to learn information without affecting system resources; active attacks involve modifying the data stream or creating a false one."
    },
    {
      q: "Which of these best distinguishes a \u201cvulnerability\u201d from a \u201cthreat\u201d?",
      options: [
        "A vulnerability is the attacker; a threat is the flaw",
        "A vulnerability is a flaw or weakness that could be exploited; a threat is the potential for that exploitation",
        "They are synonyms in computer security terminology",
        "A threat can only exist after an attack has actually occurred"
      ],
      correct: 1,
      explain: "A vulnerability is a weakness in the system itself; a threat is the potential circumstance or capability that could exploit that weakness, regardless of whether it ever does."
    },
    {
      q: "Alongside security policy and security implementation, which is the third leg of a comprehensive computer security strategy?",
      options: ["Standards", "Assurance and evaluation", "Risk transfer", "Incident response"],
      correct: 1,
      explain: "The three legs are security policy, security implementation, and assurance and evaluation — the confidence that the implemented measures actually satisfy the policy."
    }
  ]
};
