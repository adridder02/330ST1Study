const FLASHCARD_DECKS = {
  ch1: {
    label: "Ch 1 · Overview",
    cards: [
      { term: "Computer Security", def: "Measures &amp; controls ensuring confidentiality, integrity, and availability of information system assets (hardware, software, firmware, information)." },
      { term: "CIA Triad", def: "Confidentiality, Integrity, Availability — the core security objectives (FIPS 199)." },
      { term: "Confidentiality", def: "Preserving authorized restrictions on access/disclosure. A loss of confidentiality is unauthorized disclosure." },
      { term: "Integrity", def: "Guarding against improper modification/destruction. A loss of integrity is unauthorized modification or destruction." },
      { term: "Availability", def: "Ensuring timely, reliable access. A loss of availability is disruption of access." },
      { term: "Authenticity / Accountability", def: "Extended concepts beyond CIA — genuineness of origin; ability to trace actions to a responsible entity." },
      { term: "Vulnerability vs Threat vs Attack", def: "A flaw that could be exploited &rarr; the potential for exploitation &rarr; the actual deliberate attempt." },
      { term: "Passive vs Active Attack", def: "Passive: eavesdropping/traffic analysis, no alteration. Active: modifies the data stream or creates a false one." },
      { term: "Attack Surface", def: "Network, software, and human categories — the reachable, exploitable points of entry into a system." },
      { term: "Attack Tree", def: "Root = attacker's goal. AND node = all children required. OR node = any one child suffices." },
      { term: "12 Design Principles", def: "Economy of mechanism, fail-safe defaults, complete mediation, open design, separation of privilege, least privilege, least common mechanism, psychological acceptability, isolation, encapsulation, modularity, layering, least astonishment." },
      { term: "Security Strategy", def: "Policy (the rules) + Implementation (prevention/detection/response/recovery) + Assurance &amp; Evaluation (confidence the controls work)." }
    ]
  },
  ch2: {
    label: "Ch 2 · Cryptographic Tools",
    cards: [
      { term: "Symmetric Encryption", def: "One shared secret key used for both encryption and decryption; fast, used for bulk data." },
      { term: "Public-Key Encryption", def: "Key pair (public + private); solves the problem of pre-sharing a secret key. Slower, used for exchange/signatures." },
      { term: "Cryptanalysis vs Brute Force", def: "Exploits the algorithm's structure to deduce plaintext/key, vs exhaustively trying every possible key." },
      { term: "Hash Function", def: "One-way, fixed-length digest. Properties: preimage resistant, second-preimage resistant, collision resistant." },
      { term: "MAC", def: "A keyed hash — message + secret key &rarr; fixed tag. Provides authentication, not non-repudiation." },
      { term: "Digital Signature", def: "Hash encrypted with the sender's private key. Provides authentication, integrity, AND non-repudiation." },
      { term: "Key Management", def: "Secure generation, distribution, storage, and revocation of keys; public-key crypto can bootstrap symmetric key exchange." },
      { term: "TRNG vs PRNG", def: "True RNG: nondeterministic physical source. Pseudo RNG: deterministic algorithm from a seed — the seed must stay secret." },
      { term: "Nonce", def: "A random/time-varying value used only once, to prevent replay attacks." },
      { term: "Data-at-Rest Encryption", def: "Protects stored data (e.g. full-disk encryption); the key itself becomes the new thing to protect." }
    ]
  },
  ch3: {
    label: "Ch 3 · User Authentication",
    cards: [
      { term: "4 Authentication Factors", def: "Something you know (password), have (token), are (static biometric), do (dynamic biometric)." },
      { term: "Password Hashing + Salt", def: "One-way hash of password+salt stored, not plaintext. Salt defeats precomputed dictionary/rainbow-table attacks across accounts." },
      { term: "Memory Card vs Smart Card", def: "Memory card: passive data storage only. Smart card: embedded processor, can do on-card processing (e.g. PIN check)." },
      { term: "FMR / FNMR", def: "False Match Rate: impostor wrongly accepted. False Nonmatch Rate: genuine user wrongly rejected." },
      { term: "Crossover Error Rate", def: "The threshold point where FMR = FNMR; lower = more accurate biometric system." },
      { term: "Replay Attack", def: "A captured authentication exchange retransmitted later. Countered with nonces, timestamps, or one-time passwords." },
      { term: "Client Attack vs Host Attack", def: "Client: targets the user's own device (e.g. keylogger). Host: targets the server/credential store (e.g. stolen password file)." },
      { term: "Multi-Factor Authentication", def: "Combines distinct factor categories — two passwords is not MFA." }
    ]
  },
  ch4: {
    label: "Ch 4 · Access Control",
    cards: [
      { term: "Subject / Object / Access Right", def: "Who accesses / what is accessed / what they're allowed to do. Rows/columns/cells of the access control matrix." },
      { term: "ACL vs Capability", def: "ACL: per-object list of who can access it. Capability: per-subject list of what they can access." },
      { term: "DAC", def: "Discretionary Access Control — the resource owner decides who gets access." },
      { term: "UNIX Permissions", def: "Owner / Group / Other &times; Read / Write / Execute (rwx), e.g. -rwxr-xr--." },
      { term: "RBAC", def: "Role-Based Access Control — permissions assigned to roles, users assigned to roles." },
      { term: "ABAC", def: "Attribute-Based Access Control — policy evaluates subject/object/environment attributes dynamically." },
      { term: "Separation of Duty", def: "No single person holds enough combined privilege to complete a sensitive process alone." },
      { term: "ICAM", def: "Identity, Credential, and Access Management — establishing identity, issuing/revoking credentials, and controlling access." },
      { term: "Trust Framework", def: "Agreed rules letting one party rely on identity assertions issued by another party." }
    ]
  },
  ch5: {
    label: "Ch 5 · Database &amp; Data Center Security",
    cards: [
      { term: "SQL Injection", def: "Untrusted input concatenated directly into SQL syntax, altering the query's meaning." },
      { term: "Parameterized Queries", def: "Binds user input strictly as data, separate from SQL code — the structural fix for SQLi." },
      { term: "Tautology Attack", def: "Injects an always-true condition (e.g. ' OR '1'='1) into a WHERE clause." },
      { term: "Piggybacked Query", def: "Appends an extra, separate SQL statement after the intended one via a statement terminator." },
      { term: "Illegal/Logically Incorrect Query", def: "Deliberately triggers database error messages to leak schema information." },
      { term: "Inference Problem", def: "Deducing restricted data by combining the results of individually-authorized (often aggregate) queries." },
      { term: "GRANT / REVOKE", def: "SQL's DAC mechanism for assigning and withdrawing privileges on database objects." },
      { term: "Views", def: "Virtual tables used to enforce row-level or column-level restrictions via ordinary GRANT statements." },
      { term: "Database Encryption", def: "Protects data at rest (e.g. stolen disks); does not restrict what an authenticated session can query." },
      { term: "Data Center Security", def: "Redundant power, HVAC/fire suppression, physical access control, redundant connectivity." },
      { term: "TIA-942 Tiers", def: "Tier 1 Basic (99.671%), Tier 2 Redundant components (99.741%), Tier 3 Concurrently maintainable (99.982%), Tier 4 Fault tolerant (99.995%)." }
    ]
  }
};
