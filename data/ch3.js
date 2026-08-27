const CHAPTER_DATA = {
  rq: [
    {
      num: "3.1",
      q: "In general terms, what are four means of authenticating a user's identity?",
      a: `<ul>
        <li><b>Something the individual knows</b> — e.g. a password, PIN, or answers to a prearranged set of questions.</li>
        <li><b>Something the individual possesses (a token)</b> — e.g. an electronic keycard, smart card, or physical key.</li>
        <li><b>Something the individual is (static biometrics)</b> — e.g. recognition by fingerprint, retina, or face.</li>
        <li><b>Something the individual does (dynamic biometrics)</b> — e.g. recognition by voice pattern, handwriting characteristics, or typing rhythm.</li>
      </ul>`
    },
    {
      num: "3.2",
      q: "List and briefly describe the principal threats to the secrecy of passwords.",
      a: `<ul>
        <li><b>Offline dictionary attack</b> — the attacker obtains the system password file and compares the password hashes against hashes of commonly used passwords.</li>
        <li><b>Specific account attack</b> — the attacker targets one specific account, submitting password guesses until the correct one is found.</li>
        <li><b>Popular password attack</b> — a popular/common password is tried against a wide range of user IDs.</li>
        <li><b>Password guessing against a single user</b> — the attacker gathers personal information about the account holder to guess their password.</li>
        <li><b>Workstation hijacking</b> — the attacker waits until a logged-in workstation is left unattended.</li>
        <li><b>Exploiting user mistakes</b> — e.g. written-down or shared passwords, or unchanged default admin passwords.</li>
        <li><b>Exploiting multiple password use</b> — attacks become more effective when the same or similar password is reused across multiple devices/services.</li>
        <li><b>Electronic monitoring</b> — a password transmitted across a network is vulnerable to eavesdropping.</li>
      </ul>`
    },
    {
      num: "3.3",
      q: "What is the significance of a shadow password file?",
      a: `<p>A shadow password file keeps the hashed passwords in a separate file from the general user ID/account information file, with much more restrictive read access. This helps ensure that an ordinary user or attacker who can read the general account file still cannot read the password hashes, making it much harder to mount an offline dictionary or brute-force attack against the hashes.</p>`
    },
    {
      num: "3.4",
      q: "Explain how the proactive password checker approach can improve password security.",
      a: `<p>A proactive password checker lets a user select their own password, but at the time of selection the system checks whether the chosen password is allowable — e.g. against rule enforcement (minimum length, required character classes) or against a large dictionary of disallowed/weak passwords — and rejects it if not.</p>
      <p>This aims to guide users toward passwords that are still memorable but drawn from a large enough space that they are unlikely to be found via a dictionary attack, striking a balance between usability and security (unlike simply relying on user education, or purely reactive after-the-fact password cracking).</p>`
    },
    {
      num: "3.5",
      q: "How can we classify the authentication protocols used with smart tokens?",
      a: `<p>Into three categories:</p>
      <ul>
        <li><b>Static</b> — the user authenticates themselves to the token, and the token then authenticates the user to the computer (similar to how a memory token operates).</li>
        <li><b>Dynamic password generator</b> — the token generates a unique password periodically (e.g. every minute), which is then entered into the system, either manually or electronically.</li>
        <li><b>Challenge-response</b> — the computer system generates a challenge (e.g. a random number), and the smart token computes and returns a response based on it (e.g. by encrypting the challenge with the token's private key).</li>
      </ul>`
    },
    {
      num: "3.6",
      q: "List and briefly describe the principal physical characteristics used for biometric identification.",
      a: `<ul>
        <li><b>Facial characteristics</b> — relative location and shape of key features (eyes, nose, lips, chin), or a thermogram from an infrared camera.</li>
        <li><b>Fingerprints</b> — the pattern of ridges and furrows on the fingertip, believed unique across the population.</li>
        <li><b>Hand geometry</b> — shape, and the lengths and widths, of the fingers and hand.</li>
        <li><b>Retinal pattern</b> — the unique pattern formed by veins beneath the retinal surface.</li>
        <li><b>Iris</b> — the unique detailed structure of the iris.</li>
        <li><b>Signature</b> — an individual's unique handwriting style, though it varies somewhat sample to sample.</li>
        <li><b>Voice</b> — patterns tied to physical/anatomical vocal characteristics, though also with sample-to-sample variation.</li>
      </ul>`
    },
    {
      num: "3.7",
      q: "In the context of biometric user authentication, explain the terms enrollment, verification, and identification.",
      a: `<p><b>Enrollment</b> is analogous to assigning a password: the user presents a name (and typically a password/PIN), while the system captures their biometric characteristic, digitizes it, and extracts/stores it as the user's <i>template</i>.</p>
      <p><b>Verification</b> (analogous to logging in with a token + PIN) is 1-to-1 matching: the user claims an identity, presents their biometric, and the system compares it only against that one stored template to confirm a match.</p>
      <p><b>Identification</b> is 1-to-many matching: the user presents no claimed identity, only their biometric, and the system compares it against the entire set of stored templates to determine (or fail to determine) who they are.</p>`
    },
    {
      num: "3.8",
      q: "How does remote user authentication differ from local authentication? Which one raises more security threats?",
      a: `<p><b>Local authentication</b> occurs when a user accesses a system that is physically present, such as a stand-alone office PC or an ATM. <b>Remote user authentication</b> takes place over the Internet, a network, or a communications link.</p>
      <p>Remote authentication raises additional security threats — for example, an eavesdropper may be able to capture a transmitted password, or an adversary may replay a captured authentication sequence — so <b>remote authentication raises more security threats</b> than local authentication.</p>`
    },
    {
      num: "3.9",
      q: "What is a Trojan horse attack?",
      a: `<p>In the context of authentication, a Trojan horse attack involves installing a rogue client program, or a fake/compromised biometric capture device, on the user's system to covertly capture their credentials (password, token response, or biometric data) as they are entered. It is countered by authenticating the client software or capture device itself, within a trusted security perimeter.</p>`
    }
  ],
  mcq: [
    {
      q: "Which authentication factor category does a fingerprint scan belong to?",
      options: ["Something you know", "Something you have", "Something you are", "Something you do"],
      correct: 2,
      explain: "A fingerprint is a static (physical) biometric — \u201csomething you are.\u201d Keystroke dynamics or signature style would be \u201csomething you do.\u201d"
    },
    {
      q: "The main purpose of adding a random \u201csalt\u201d to a password before hashing is to:",
      options: [
        "Make the password longer",
        "Prevent precomputed dictionary/rainbow-table attacks across many accounts at once",
        "Encrypt the password reversibly",
        "Allow the password to be recovered if forgotten"
      ],
      correct: 1,
      explain: "A salt forces an attacker to recompute a dictionary attack separately for each account, since identical passwords hash differently once salted."
    },
    {
      q: "A smart card differs from a simple memory card primarily because it:",
      options: [
        "Is cheaper to produce",
        "Contains an embedded microprocessor capable of on-card processing",
        "Cannot be lost or stolen",
        "Stores no data at all"
      ],
      correct: 1,
      explain: "The embedded processor lets a smart card perform operations like PIN verification or cryptographic challenge-response without exposing its secret."
    },
    {
      q: "In biometric authentication, the point where the False Match Rate equals the False Nonmatch Rate is called the:",
      options: ["Threshold limit", "Crossover error rate", "Enrollment rate", "Verification ceiling"],
      correct: 1,
      explain: "The crossover (equal) error rate is a common single-number measure of biometric accuracy — lower is better."
    },
    {
      q: "Loosening a biometric system's matching threshold (making it easier to accept a match) generally:",
      options: [
        "Decreases both FMR and FNMR",
        "Increases FMR and decreases FNMR",
        "Increases FNMR and decreases FMR",
        "Has no effect on either rate"
      ],
      correct: 1,
      explain: "A looser threshold accepts more matches overall, which lets in more impostors (higher FMR) but rejects fewer genuine users (lower FNMR)."
    },
    {
      q: "A replay attack against an authentication protocol is best countered by:",
      options: [
        "Using a longer password",
        "Including a nonce or timestamp so a captured exchange cannot be reused",
        "Storing passwords in plaintext",
        "Disabling password expiration policies"
      ],
      correct: 1,
      explain: "A nonce or timestamp lets the verifier detect and reject re-transmitted (stale) authentication exchanges."
    },
    {
      q: "Which of the following is an example of a \u201cclient attack\u201d on user authentication, as opposed to a host attack?",
      options: [
        "Stealing a hashed password file from the server",
        "A keylogger capturing keystrokes on the user's own device",
        "Cracking the server's hashing algorithm",
        "A brute-force attack against the server's login API"
      ],
      correct: 1,
      explain: "Client attacks target the end user's own device or behavior; the other three options all target the server/host side."
    },
    {
      q: "Which biometric characteristic is classified as a \u201cdynamic\u201d (behavioral) biometric rather than a static/physical one?",
      options: ["Iris pattern", "Fingerprint", "Keystroke dynamics", "Facial geometry"],
      correct: 2,
      explain: "Keystroke dynamics is a behavioral trait (something you do); the other three are static physical characteristics."
    },
    {
      q: "What is the primary weakness of relying solely on knowledge-based authentication (e.g. passwords)?",
      options: [
        "It requires special hardware",
        "It can be guessed, stolen, shared, or forgotten, since it depends only on a secret the user knows",
        "It cannot be implemented on remote systems",
        "It always requires biometric enrollment"
      ],
      correct: 1,
      explain: "Because the secret is just information, it can be captured, guessed, or given away without the legitimate user's device or body ever being involved."
    },
    {
      q: "Two-factor authentication typically combines:",
      options: [
        "Two things the user knows, such as a password and a PIN",
        "Two different categories of authentication factor, e.g. something you know plus something you have",
        "Two biometric scans of the same trait",
        "Two usernames for the same account"
      ],
      correct: 1,
      explain: "Genuine multi-factor authentication draws from distinct factor categories, since combining two instances of the same category doesn't meaningfully raise security."
    }
  ]
};
