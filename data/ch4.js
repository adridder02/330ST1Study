const CHAPTER_DATA = {
  rq: [
    {
      num: "4.1",
      q: "What is the difference between authentication and authorization?",
      a: `<p><b>Authentication</b> is the process of verifying that a user (or other system entity) is who or what it claims to be.</p>
      <p><b>Authorization</b> (access control) is the process of granting or denying an already-authenticated entity specific rights to access particular resources — it governs what an authenticated entity is allowed to do, not who they are.</p>`
    },
    {
      num: "4.2",
      q: "How does RBAC relate to DAC and MAC?",
      a: `<p>RBAC controls access based on the roles that users have within the system and rules stating what accesses are allowed to users in given roles. RBAC itself is policy-neutral with respect to DAC/MAC: it <b>may be implemented with either a discretionary or a mandatory mechanism</b> — e.g. role assignment could be left to a resource owner's discretion (DAC-style), or centrally and rigidly controlled (MAC-style) — so RBAC can be layered on top of, or combined with, either underlying model.</p>`
    },
    {
      num: "4.3",
      q: "List and define the three classes of subject in an access control system.",
      a: `<ul>
        <li><b>Owner</b> — may be the creator of a resource (e.g. a file); for system resources, ownership may belong to a system administrator, and for project resources, to a project administrator.</li>
        <li><b>Group</b> — a named group of users may also be granted access rights, such that membership in the group alone is sufficient to exercise them; a user may belong to multiple groups.</li>
        <li><b>World</b> — the least amount of access, granted to users who can access the system but are not in the owner or group categories for this resource.</li>
      </ul>`
    },
    {
      num: "4.4",
      q: "List and briefly explain the three basic elements of access control.",
      a: `<ul>
        <li><b>Subject</b> — an entity capable of accessing objects (generally equated with the concept of a process).</li>
        <li><b>Object</b> — anything to which access is controlled, e.g. files, portions of files, programs, or segments of memory.</li>
        <li><b>Access right</b> — describes the way in which a subject may access an object, e.g. read, write, execute.</li>
      </ul>`
    },
    {
      num: "4.5",
      q: "What is ABAC?",
      a: `<p>Attribute-Based Access Control (ABAC) controls access based on attributes of the user, the resource being accessed, and current environmental conditions — allowing authorizations that express conditions on properties of both the resource and the subject (and context), rather than relying on a fixed identity or role.</p>`
    },
    {
      num: "4.6",
      q: "What is the difference between an access control list and a capability ticket?",
      a: `<p>For each object, an <b>access control list</b> lists the users (subjects) and their permitted access rights to that specific object — it is organized per-object. A <b>capability ticket</b> instead specifies, for a given user (subject), the objects and operations they are authorized for — it is organized per-subject, effectively the transpose of an ACL.</p>`
    },
    {
      num: "4.7",
      q: "List some of the main types of access control.",
      a: `<p>Discretionary Access Control (DAC), Mandatory Access Control (MAC), Role-Based Access Control (RBAC), and Attribute-Based Access Control (ABAC). These four policies are not mutually exclusive — an access control mechanism can employ two or even all of them to cover different classes of system resources.</p>`
    },
    {
      num: "4.8",
      q: "Briefly define the four RBAC models of Figure 4.8a.",
      a: `<ul>
        <li><b>RBAC0</b> — contains the minimum functionality for an RBAC system (the base model).</li>
        <li><b>RBAC1</b> — includes RBAC0's functionality and adds role hierarchies, which enable one role to inherit permissions from another.</li>
        <li><b>RBAC2</b> — includes RBAC0 and adds constraints, which restrict the ways in which the components of an RBAC system may be configured.</li>
        <li><b>RBAC3</b> — the consolidated model, containing the functionality of RBAC0, RBAC1, and RBAC2 together.</li>
      </ul>`
    },
    {
      num: "4.9",
      q: "What is meant by mutually exclusive roles in the RBAC3 model?",
      a: `<p>Mutually exclusive roles are a constraint over a defined set of roles such that a user can be assigned to only one role within that set — being assigned one role prevents the user from also being assigned to any other role in the same set. This is typically used to enforce separation of duty.</p>`
    },
    {
      num: "4.10",
      q: "Describe three types of role hierarchy / RBAC constraints.",
      a: `<ul>
        <li><b>Mutually exclusive roles</b> — a user can be assigned to only one role within a defined set of roles.</li>
        <li><b>Cardinality</b> — sets a maximum with respect to roles, e.g. the maximum number of users that may be assigned to a role, or the maximum number of roles a single user can activate in one session.</li>
        <li><b>Prerequisite roles</b> — a user can only be assigned to a particular role if they are already assigned to some other specified (prerequisite) role.</li>
      </ul>`
    },
    {
      num: "4.11",
      q: "In the NIST RBAC model, what is the difference between SSD and DSD?",
      a: `<p><b>SSD (Static Separation of Duty)</b> defines a set of mutually exclusive roles such that if a user is assigned to one role in the set, they may not be assigned to any other role in that same set — enforced at role-assignment time.</p>
      <p><b>DSD (Dynamic Separation of Duty)</b> instead limits the availability of permissions by placing constraints on which roles can be <i>activated</i> within, or across, a user's sessions — a user may hold multiple, potentially conflicting roles overall, but cannot activate more than one from the same exclusive set within a single session.</p>`
    }
  ],
  mcq: [
    {
      q: "In an access control matrix, what do the rows and columns typically represent, respectively?",
      options: ["Objects and subjects", "Subjects and objects", "Rights and subjects", "Objects and rights"],
      correct: 1,
      explain: "Rows are subjects (who is accessing), columns are objects (what's being accessed), and each cell lists the granted rights."
    },
    {
      q: "Under DAC, who typically has the authority to grant access rights to a file?",
      options: [
        "A central security administrator only",
        "The system kernel automatically",
        "The owner of the resource, at their discretion",
        "Any authenticated user"
      ],
      correct: 2,
      explain: "\u201cDiscretionary\u201d refers to the resource owner's discretion over granting or revoking access to others."
    },
    {
      q: "In standard UNIX file permissions, which three user classes are defined?",
      options: ["Admin, User, Guest", "Owner, Group, Other", "Root, Sudo, Public", "Reader, Writer, Executor"],
      correct: 1,
      explain: "UNIX defines Owner, Group, and Other, each with read/write/execute permissions."
    },
    {
      q: "RBAC assigns permissions to:",
      options: ["Individual users directly", "Roles, which are in turn assigned to users", "IP addresses", "File owners only"],
      correct: 1,
      explain: "The defining feature of RBAC is the indirection through roles: permissions attach to roles, and users are assigned to those roles."
    },
    {
      q: "Which access control model bases decisions on evaluating characteristics of the subject, object, and environment against policy rules, rather than a fixed role assignment?",
      options: ["DAC", "MAC", "RBAC", "ABAC"],
      correct: 3,
      explain: "ABAC (Attribute-Based Access Control) evaluates dynamic attributes and context rather than a static role-to-permission mapping."
    },
    {
      q: "\u201cSeparation of duty\u201d as an access control constraint primarily aims to:",
      options: [
        "Speed up authentication",
        "Prevent a single individual from having enough privilege to commit fraud alone",
        "Reduce the total number of roles in a system",
        "Simplify password policies"
      ],
      correct: 1,
      explain: "It requires collusion between at least two people to complete sensitive combined actions, reducing insider-fraud risk."
    },
    {
      q: "A capability-based implementation of an access control matrix is organized by:",
      options: [
        "Object, listing which subjects may access it",
        "Subject, listing which objects and rights that subject holds",
        "Neither subject nor object",
        "Time of access only"
      ],
      correct: 1,
      explain: "Capabilities are the mirror image of access control lists: ACLs are organized per-object, capabilities are organized per-subject."
    },
    {
      q: "In an ICAM framework, credential management primarily deals with:",
      options: [
        "Establishing a person's unique digital identity",
        "Issuing, maintaining, and revoking the tokens/certificates used to authenticate an identity",
        "Defining organizational roles",
        "Encrypting stored data"
      ],
      correct: 1,
      explain: "Credential management is about the lifecycle of the authentication credential itself, separate from establishing the underlying identity."
    },
    {
      q: "A \u201ctrust framework\u201d in access control is best described as:",
      options: [
        "A single organization's internal password policy",
        "A set of agreed rules and standards enabling one party to rely on identity/credential assertions issued by another party",
        "A biometric matching algorithm",
        "A firewall configuration standard"
      ],
      correct: 1,
      explain: "Trust frameworks let organizations accept identity assertions from external identity providers under agreed rules, rather than re-verifying identity themselves."
    },
    {
      q: "Which of the following illustrates a mandatory control that overrides resource-owner discretion, distinguishing MAC-style enforcement from DAC?",
      options: [
        "A file owner choosing to share a document with a colleague",
        "A system enforcing that \u201cTop Secret\u201d data cannot be read by a user with only \u201cSecret\u201d clearance, regardless of the file owner's wishes",
        "A user creating their own password",
        "A group being renamed by an administrator"
      ],
      correct: 1,
      explain: "Mandatory access control enforces a system-wide policy that no individual owner can override, unlike DAC where the owner's discretion governs access."
    }
  ]
};
