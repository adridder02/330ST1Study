const CHAPTER_DATA = {
  rq: [
    {
      num: "5.1",
      q: "Define the terms database, database management system, and query language.",
      a: `<p>A <b>database</b> is a structured collection of data stored for use by one or more applications, containing not just the data but also the relationships between data items and groups of data items.</p>
      <p>A <b>database management system (DBMS)</b> is a suite of programs for constructing and maintaining the database, and for offering ad hoc query facilities to multiple users and applications.</p>
      <p>A <b>query language</b> provides a uniform interface to the database for users and applications.</p>`
    },
    {
      num: "5.2",
      q: "What is a relational database and what are its principal ingredients?",
      a: `<p>A relational database is a collection of tables (also called relations), each a two-dimensional structure of rows and columns similar to a spreadsheet — with individual values in one table used to link it to another.</p>
      <p><b>Principal ingredients:</b> tables made up of rows and columns; ideally at least one column (the primary key) whose value is unique per row, serving as an identifier; relationships between tables are formed by matching key values (e.g. a foreign key in one table referencing a primary key in another).</p>`
    },
    {
      num: "5.3",
      q: "What is an SQL injection attack?",
      a: `<p>An SQL injection (SQLi) attack involves inserting malicious SQL statements into an application's input fields or parameters. When the application incorrectly filters string literal escape characters, or does not strongly type user input, this crafted input gets executed as part of the application's own database query — letting the attacker extract or manipulate the underlying data. A typical technique is to prematurely terminate the intended string and append a new SQL command, e.g. ending the injected text with a comment marker so anything the application appends afterward is ignored.</p>`
    },
    {
      num: "5.4",
      q: "What are the implications of an SQL injection attack?",
      a: `<p>A successful SQL injection attack can let the attacker read, extract, modify, or destroy data far beyond what the application intended — for example, dumping an entire credit-card table, or issuing a command like <code>DROP TABLE</code> to destroy a table outright. It can compromise the confidentiality, integrity, and even availability of the database, and depending on the query being manipulated, may also allow the attacker to bypass application authentication entirely.</p>`
    },
    {
      num: "5.5",
      q: "List the categories for grouping different types of SQLi attacks.",
      a: `<p>SQLi attack types can be grouped into three main categories:</p>
      <ul>
        <li><b>Inband</b> — uses the same communication channel to both inject the SQL code and retrieve the results, with data presented directly in the application's own response (e.g. tautologies, illegal/logically incorrect queries, UNION queries, piggybacked queries).</li>
        <li><b>Inferential</b> — no direct transfer of data occurs; the attacker reconstructs information by sending crafted requests and observing the application's behavior or responses.</li>
        <li><b>Out-of-band</b> — uses a different channel than the one used to inject the attack (e.g. DNS or HTTP requests) to retrieve the results.</li>
      </ul>`
    },
    {
      num: "5.6",
      q: "Why is RBAC considered fit for database access control?",
      a: `<p>A database typically supports many different applications at once, and an individual user may use several of them to perform a variety of tasks, each requiring its own specific set of privileges. It would be poor administrative practice to simply grant users all the access rights they might ever need across every task. RBAC eases this administrative burden and improves security: roles can be defined per task with exactly the access rights that task needs, and users are assigned only the roles relevant to what they actually do.</p>`
    },
    {
      num: "5.7",
      q: "State the different levels at which encryption can be applied to a database.",
      a: `<p>Encryption can be applied to a database at several levels of granularity: the <b>entire database</b>, the <b>record level</b> (encrypting selected records), the <b>attribute/column level</b> (encrypting selected columns), or the individual <b>field level</b>.</p>`
    },
    {
      num: "5.8",
      q: "List and briefly define four data center availability tiers.",
      a: `<p>As defined by the TIA-942 standard:</p>
      <ul>
        <li><b>Tier 1 (Basic)</b> — 99.671% availability.</li>
        <li><b>Tier 2 (Redundant components)</b> — 99.741% availability.</li>
        <li><b>Tier 3 (Concurrently maintainable)</b> — 99.982% availability.</li>
        <li><b>Tier 4 (Fault tolerant)</b> — 99.995% availability.</li>
      </ul>
      <p>For each successive tier, TIA-942 describes more demanding architectural, security, electrical, mechanical, and telecommunications recommendations.</p>`
    }
  ],
  mcq: [
    {
      q: "A SQL injection attack is fundamentally possible because:",
      options: [
        "The database server is physically insecure",
        "User-supplied input is concatenated directly into a SQL query without separating code from data",
        "The network connection to the database is unencrypted",
        "The database uses a relational model"
      ],
      correct: 1,
      explain: "SQLi exploits the mixing of untrusted data into the query's own syntax; parameterized queries fix this by strictly separating the two."
    },
    {
      q: "Which of the following is the most robust structural defense against SQL injection?",
      options: [
        "Blacklisting dangerous keywords in user input",
        "Parameterized queries / prepared statements that bind input strictly as data",
        "Increasing the database's password complexity requirements",
        "Encrypting the entire database"
      ],
      correct: 1,
      explain: "Blacklists are easy to bypass and encryption doesn't address the injection vector at all; parameterization removes the vulnerability structurally."
    },
    {
      q: "In a SQL injection \u201ctautology\u201d attack, the attacker's goal is typically to:",
      options: [
        "Delete the entire database",
        "Make a WHERE clause always evaluate to true, returning all rows",
        "Slow down the server with excessive queries",
        "Bypass network firewalls"
      ],
      correct: 1,
      explain: "A tautology such as `' OR '1'='1` forces every row to satisfy the condition, often bypassing a login check or dumping a whole table."
    },
    {
      q: "A \u201cpiggybacked query\u201d SQL injection attack works by:",
      options: [
        "Guessing the administrator's password",
        "Appending an entirely separate, additional SQL statement to the intended query",
        "Encrypting the query to hide it from logs",
        "Modifying the database schema through a GUI tool"
      ],
      correct: 1,
      explain: "Piggybacking uses a statement terminator to smuggle in an extra, unrelated statement that the database will also execute."
    },
    {
      q: "The \u201cinference problem\u201d in database security refers to:",
      options: [
        "A user directly bypassing a login screen",
        "Deducing confidential information from a series of individually authorized queries",
        "A hardware failure causing data loss",
        "An attacker guessing an encryption key"
      ],
      correct: 1,
      explain: "Inference lets a user combine legitimate query results to derive data they were never directly granted access to."
    },
    {
      q: "The SQL commands GRANT and REVOKE are primarily used to implement:",
      options: [
        "Encryption of stored data",
        "Database access control (discretionary access rights)",
        "Database backup scheduling",
        "Query optimization"
      ],
      correct: 1,
      explain: "GRANT and REVOKE assign and withdraw privileges on database objects, forming SQL's DAC mechanism."
    },
    {
      q: "Restricting a user's access to only certain rows or columns of a base table is most directly achieved in SQL by:",
      options: [
        "Changing the table's primary key",
        "Granting access to a view rather than the underlying base table",
        "Encrypting the whole database",
        "Renaming the columns"
      ],
      correct: 1,
      explain: "A view can expose only a filtered/projected subset of a base table, giving row- and column-level granularity via ordinary GRANT statements."
    },
    {
      q: "Which of the following is a physical/environmental data center control rather than a logical one?",
      options: ["SQL GRANT statement", "Parameterized query", "Redundant power via UPS and backup generators", "Column-level encryption"],
      correct: 2,
      explain: "Redundant power is a physical/environmental measure; the other options are all logical/database-level controls."
    },
    {
      q: "Encrypting a database \u201cat rest\u201d mainly protects against which scenario?",
      options: [
        "An authenticated user running an authorized query",
        "Theft of the physical storage media or backup files",
        "A SQL injection attack through the web application",
        "Slow query performance"
      ],
      correct: 1,
      explain: "At-rest encryption is only meaningful when data is accessed outside the running, authenticated DBMS session — e.g. a stolen disk."
    },
    {
      q: "Which of the following best distinguishes an \u201cillegal/logically incorrect query\u201d SQL injection technique from a tautology attack?",
      options: [
        "It relies on triggering database error messages to learn about the schema, rather than forcing a query to always return true",
        "It requires physical access to the server",
        "It only works on encrypted databases",
        "It cannot be automated"
      ],
      correct: 0,
      explain: "This technique deliberately provokes error messages that leak schema/structural information, unlike a tautology attack which manipulates a WHERE clause to always match."
    }
  ]
};
