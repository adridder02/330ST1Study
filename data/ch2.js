const CHAPTER_DATA = {
  rq: [
    {
      num: "2.1",
      q: "How is cryptanalysis different from brute-force attack?",
      a: `<p><b>Cryptanalysis</b> relies on the nature of the algorithm itself, plus perhaps some general characteristics of the plaintext, or even a few sample plaintext-ciphertext pairs, to deduce the plaintext or the specific key used.</p>
      <p>A <b>brute-force attack</b> instead tries every possible key on a piece of ciphertext until an intelligible translation into plaintext is obtained — on average, half of all possible keys must be tried before success.</p>`
    },
    {
      num: "2.2",
      q: "List and briefly explain the different approaches to attacking a symmetric encryption scheme.",
      a: `<p>The two general approaches are:</p>
      <ul>
        <li><b>Cryptanalysis</b> — exploits the characteristics of the algorithm to attempt to deduce a specific plaintext or the key being used.</li>
        <li><b>Brute-force attack</b> — the attacker tries every possible key on a piece of ciphertext until an intelligible translation into plaintext is obtained.</li>
      </ul>`
    },
    {
      num: "2.3",
      q: "What are the two principal requirements for the secure use of symmetric encryption?",
      a: `<ol>
        <li>A strong encryption algorithm — one where an opponent who knows the algorithm and has access to one or more ciphertexts is unable to decipher the ciphertext or work out the key.</li>
        <li>Sender and receiver must have obtained copies of the secret key in a secure fashion, and must keep that key secure.</li>
      </ol>`
    },
    {
      num: "2.4",
      q: "List the two important aspects of data authentication.",
      a: `<p>(1) Verifying that the contents of the message have not been altered, and (2) verifying that the source is authentic — i.e. that the message genuinely came from the party it claims to be from. (Verifying a message's timeliness and sequence relative to other messages may also be included, falling under the broader category of data integrity.)</p>`
    },
    {
      num: "2.5",
      q: "What is a one-way hash function?",
      a: `<p>A one-way (secure) hash function produces a fixed-length "fingerprint" of a file, message, or other block of data. <code>H(x)</code> is easy to compute for any given <code>x</code>, but given an output value <code>h</code> it is computationally infeasible to find an <code>x</code> such that <code>H(x) = h</code>. It is important not only for message authentication but also for digital signatures.</p>`
    },
    {
      num: "2.6",
      q: "Briefly describe the three schemes for message authentication using a hash function.",
      a: `<ol>
        <li>A hash code is computed from the source message, encrypted using symmetric encryption and a secret key, and appended to the message. At the receiver, the hash code is recomputed, the incoming code is decrypted with the same key, and the two are compared.</li>
        <li>The same procedure, but using public-key encryption: the sender encrypts the hash code with their own private key, and the receiver decrypts it with the sender's public key.</li>
        <li>A secret value is appended to the message, and a hash code is calculated over the message plus the secret value; the message (without the secret value) and the hash code are transmitted. The receiver appends the same secret value and recomputes the hash to compare.</li>
      </ol>`
    },
    {
      num: "2.7",
      q: "What properties must a hash function have to be useful for message authentication?",
      a: `<ol>
        <li>Can be applied to a block of data of any size.</li>
        <li>Produces a fixed-length output.</li>
        <li><code>H(x)</code> is relatively easy to compute for any given <code>x</code>.</li>
        <li>For any given value <code>h</code>, it is computationally infeasible to find <code>x</code> such that <code>H(x) = h</code> (one-way/preimage resistance).</li>
        <li>For any given block <code>x</code>, it is computationally infeasible to find <code>y \u2260 x</code> with <code>H(y) = H(x)</code> (second preimage resistance).</li>
        <li>It is computationally infeasible to find any pair <code>(x, y)</code> such that <code>H(x) = H(y)</code> (collision resistance).</li>
      </ol>`
    },
    {
      num: "2.8",
      q: "What are the principal ingredients of a public-key cryptosystem?",
      a: `<p>Plaintext, encryption algorithm, public and private keys (a matched pair, where either key can be used for encryption with the other used for decryption), ciphertext, and decryption algorithm.</p>`
    },
    {
      num: "2.9",
      q: "List and briefly define three uses of a public-key cryptosystem.",
      a: `<ul>
        <li><b>Encryption/decryption</b> — the sender encrypts a message with the recipient's public key.</li>
        <li><b>Digital signature</b> — the sender "signs" a message with their own private key, achieved by applying a cryptographic algorithm to the message (or a hash of it).</li>
        <li><b>Key exchange</b> — the two sides cooperate to exchange a session key, using one or both parties' private/public keys in some protocol.</li>
      </ul>`
    },
    {
      num: "2.10",
      q: "What advantage might elliptic curve cryptography (ECC) have over RSA?",
      a: `<p>ECC appears to offer equal security to RSA for a far smaller key (bit) size, which reduces processing overhead.</p>`
    },
    {
      num: "2.11",
      q: "Do digital signatures provide confidentiality?",
      a: `<p>No. A digital signature provides authentication, integrity, and non-repudiation of the signed data, but it does not by itself encrypt or hide the message contents — so it does not provide confidentiality (unless combined separately with encryption).</p>`
    },
    {
      num: "2.12",
      q: "What is a public-key certificate?",
      a: `<p>A public-key certificate consists of a public key plus a User ID of the key's owner, with the whole block signed by a trusted third party — typically a certificate authority (CA) trusted by the user community, such as a government agency or financial institution.</p>`
    },
    {
      num: "2.13",
      q: "What are three different ways in which random numbers are used in cryptography?",
      a: `<ul>
        <li>Generation of keys for public-key algorithms such as RSA (and other public-key algorithms).</li>
        <li>Generation of a stream key for a symmetric stream cipher.</li>
        <li>Generation of a symmetric key for use as a temporary session key, e.g. in creating a digital envelope, or for handshaking in key-distribution scenarios (such as Kerberos) to prevent replay attacks.</li>
      </ul>`
    }
  ],
  mcq: [
    {
      q: "In symmetric encryption, what must be true for two parties to communicate securely?",
      options: [
        "Both must know each other's public key",
        "Both must share the same secret key",
        "Only the sender needs to know the key",
        "The receiver generates a new key for every message automatically"
      ],
      correct: 1,
      explain: "Symmetric encryption uses one shared secret key for both encryption and decryption, so both parties must possess it."
    },
    {
      q: "Which property must a secure cryptographic hash function satisfy?",
      options: [
        "It must be reversible given enough computing power",
        "It should be computationally infeasible to find two different inputs that produce the same output",
        "Its output length should grow with the input length",
        "It must use a secret key"
      ],
      correct: 1,
      explain: "This is collision resistance. Hash output length is fixed regardless of input size, hash functions are one-way (not reversible), and plain hash functions (unlike MACs) don't require a secret key."
    },
    {
      q: "A digital signature primarily provides which security service that a simple MAC cannot?",
      options: ["Confidentiality", "Availability", "Non-repudiation", "Access control"],
      correct: 2,
      explain: "Because only the signer holds the private key used to create the signature, they cannot later deny having signed the message — a property a shared-key MAC cannot provide."
    },
    {
      q: "Public-key cryptography mainly solves which limitation of symmetric-key cryptography?",
      options: [
        "Slow encryption speed",
        "The need to securely distribute a shared secret key in advance",
        "Limited key length",
        "Vulnerability to brute-force attacks"
      ],
      correct: 1,
      explain: "Public-key cryptography removes the need for both parties to pre-share a secret, since each party's public key can be distributed openly."
    },
    {
      q: "A brute-force attack against an encryption scheme involves:",
      options: [
        "Exploiting mathematical weaknesses in the algorithm's internal structure",
        "Trying every possible key until intelligible plaintext is produced",
        "Guessing the plaintext purely from surrounding context",
        "Intercepting the key during a key-exchange handshake"
      ],
      correct: 1,
      explain: "Brute force exhaustively tries the key space; cryptanalysis (option A) is the alternative approach that exploits algorithmic structure."
    },
    {
      q: "What distinguishes a message authentication code (MAC) from a plain hash function?",
      options: [
        "A MAC takes only the message as input",
        "A MAC takes the message plus a secret key as input to produce a fixed-size tag",
        "A MAC is used only for encryption",
        "A MAC never produces a fixed-size output"
      ],
      correct: 1,
      explain: "A MAC is keyed: it combines the message with a secret key to produce a tag, so only someone holding the key can generate or verify it."
    },
    {
      q: "The main risk of using a low-quality pseudorandom number generator to produce cryptographic keys is:",
      options: [
        "Slower encryption speed",
        "Keys may be predictable, letting an attacker reconstruct them",
        "Larger ciphertext size",
        "Increased memory usage"
      ],
      correct: 1,
      explain: "A weak PRNG can produce output that is statistically or structurally predictable, undermining the secrecy of any key derived from it."
    },
    {
      q: "In a typical digital signature scheme, the sender encrypts the message's hash using:",
      options: ["The receiver's public key", "The receiver's private key", "The sender's private key", "A shared symmetric key"],
      correct: 2,
      explain: "The signer uses their own private key so that anyone with the corresponding public key can verify it was genuinely them."
    },
    {
      q: "\u201cPreimage resistance\u201d of a hash function means:",
      options: [
        "It is infeasible to find any x such that H(x) = h, for a given output h",
        "It is infeasible to find two inputs with the same hash",
        "The hash function always outputs the same length regardless of algorithm",
        "The hash can be reversed using the signer's private key"
      ],
      correct: 0,
      explain: "Preimage (one-way) resistance is about not being able to invert the function to recover an input from its output; collision resistance (option B) is a separate property."
    },
    {
      q: "Which of the following is a practical use of symmetric encryption for data at rest?",
      options: [
        "Digitally signing an email",
        "Full-disk or file encryption to protect data if a device is lost or stolen",
        "Establishing a TLS session key during a handshake",
        "Generating a certificate authority's key pair"
      ],
      correct: 1,
      explain: "Data at rest (stored data) is typically protected with symmetric encryption for speed; the other options involve signatures or key exchange, which use public-key cryptography."
    }
  ]
};
