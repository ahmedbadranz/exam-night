import type { Subject } from '../types'

export const web: Subject = {
  id: 'web',
  name: 'Web Technology',
  nameAr: 'تقنيات الويب',
  code: 'WEB',
  tagline: 'HTTP, HTML, CSS, JavaScript and the DOM.',
  taglineAr: 'HTTP و HTML و CSS و JavaScript والـ DOM.',
  description:
    'How the web works from the ground up: application-layer protocols, URLs and DNS, HTML structure and forms, CSS selectors and the box model, then JavaScript and DOM manipulation — with exam-style questions and explanations.',
  descriptionAr:
    'إزاي الويب بيشتغل من الصفر: بروتوكولات الـ application layer والـ URLs والـ DNS وبنية HTML والفورم والـ CSS selectors والـ box model وبعدها JavaScript والـ DOM — مع أسئلة على نمط الامتحان وشرح لكل إجابة.',
  color: '#0e7490',
  soft: '#e2f3f7',
  icon: 'globe',
  status: 'ready',
  chapters: [
    /* ============================================================
       CHAPTER 1 — Web Fundamentals and HTML Basics
       ============================================================ */
    {
      id: 'c1',
      number: 1,
      title: 'Web Fundamentals and HTML Basics',
      subtitle: 'HTTP, DNS, URLs, document structure and core HTML tags',
      summary: `
# Web Fundamentals and HTML Basics

## 1. The application layer

The **application layer** is the layer closest to the end user. It acts as the **interface** between applications and the underlying network.

Application-layer protocols are implemented on **both** the source and the destination device, and they define how programs exchange data.

Key protocols:

| Protocol | Purpose |
|---|---|
| **HTTP / HTTPS** | Transfer hypermedia documents such as HTML between browsers and servers |
| **DNS** | Translate user-friendly domain names into IP addresses |
| **FTP** | File transfer |
| **SMTP / IMAP / POP3** | Sending and receiving email |

**HTTPS** is HTTP secured with **TLS/SSL** (encryption, integrity, authentication). It normally uses port **443**; HTTP uses port **80**.

## 2. DNS and domain names

**Domain names** exist to make server addresses **user-friendly**. Humans remember google.com; computers route by **IP address**.

- **DNS (Domain Name System)** is the "phone book" of the internet: it maps a domain name to an IP address.
- A **domain name** is read right to left: top-level domain (.com, .org, .edu, .eg), then the registered domain, then subdomains.

## 3. Anatomy of a URL

A **URL (Uniform Resource Locator)** is the address of a unique resource on the web.

Example: https://www.example.com/courses/html/page.html?id=5

| Part | Example | Meaning |
|---|---|---|
| **Scheme** | https | The protocol the browser must use |
| **Subdomain** | www | A subdivision of the domain |
| **Domain name** | example | The registered owner name |
| **Top-level domain (TLD)** | .com | The category of registration |
| **Path** | /courses/html/page.html | Exact location of the resource |
| **Query string** | ?id=5 | Extra parameters sent to the server |

Common TLDs: .com (commercial), .org (organisation), .edu (education), .gov (government), .net (network).

## 4. What HTML is

**HTML = HyperText Markup Language.** It is a **markup** language, not a programming language: it **describes the structure and meaning** of content using **tags**.

An HTML **element** usually has:

    <tagname attribute="value">content</tagname>

- **Opening tag** — tagname in angle brackets.
- **Closing tag** — same name with a forward slash.
- **Attribute** — extra information in the opening tag (name="value").
- **Content** — text or nested elements.

Some elements are **empty** (void) and have no closing tag: br, hr, img, input, meta, link.

## 5. Document structure

    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>My Page</title>
        <link rel="stylesheet" href="style.css">
      </head>
      <body>
        <h1>Hello</h1>
        <p>Welcome to my page.</p>
      </body>
    </html>

| Part | Role |
|---|---|
| **DOCTYPE** | Tells the browser to use standards mode (HTML5) |
| **html** | Root element |
| **head** | Metadata not shown in the page: title, charset, links, scripts |
| **title** | Text shown in the browser tab |
| **body** | Everything visible in the page |

## 6. Core text and structure tags

| Tag | Purpose |
|---|---|
| **h1–h6** | Headings, h1 is the most important |
| **p** | Paragraph |
| **br** | Line break (empty element) |
| **hr** | Horizontal rule (empty element) |
| **strong** | Important text (bold, semantic) |
| **em** | Emphasised text (italic, semantic) |
| **div** | Generic block container |
| **span** | Generic inline container |
| **a** | Anchor / hyperlink |
| **img** | Image (empty element) |
| **ul / ol / li** | Unordered / ordered list and list items |

### The anchor tag

    <a href="https://example.com">Click here</a>

- **href** is the most important attribute: it gives the link destination.
- The **link text** is what the reader sees and clicks.
- Default browser styling: unvisited links are **blue and underlined**; visited links are **purple**.

### Images

    <img src="logo.png" alt="Company logo" width="120">

- **src** — the image path.
- **alt** — alternative text shown if the image fails and read by screen readers (accessibility).

## 7. Block vs inline elements

- **Block** elements start on a new line and take the full available width: div, p, h1, ul, table.
- **Inline** elements flow within text and take only the space they need: span, a, strong, em, img.

## 8. The link tag and external resources

    <link rel="stylesheet" type="text/css" href="css/style.css">

The **link** element (in the head) creates a relationship between the current document and an external resource — most commonly a stylesheet.

## 9. The HTTP request/response cycle

HTTP is a **request/response** protocol and it is **stateless**: each request is independent, and the server does not remember the previous one by default.

**A request** contains:

- a **method** (verb),
- a **path** and query string,
- **headers** (metadata such as \`Host\`, \`User-Agent\`, \`Accept\`),
- an optional **body** (used by POST/PUT).

**A response** contains:

- a **status code**,
- **headers** (content type, length, caching),
- a **body** (the HTML, CSS, JSON, image…).

Common methods:

| Method | Purpose | Safe? | Idempotent? |
|---|---|---|---|
| **GET** | Retrieve a resource | yes | yes |
| **HEAD** | Same as GET but headers only | yes | yes |
| **POST** | Submit data, create a resource | no | **no** |
| **PUT** | Replace a resource entirely | no | yes |
| **PATCH** | Partially update a resource | no | no (not guaranteed) |
| **DELETE** | Remove a resource | no | yes |

**Safe** means "does not change server state". **Idempotent** means "sending it twice has the same effect as once". Repeating a GET or DELETE is harmless, but repeating a POST can create two orders — which is why browsers warn before resubmitting a form.

Status code families:

| Range | Meaning | Examples |
|---|---|---|
| **1xx** | Informational | 100 Continue |
| **2xx** | Success | **200 OK**, 201 Created, 204 No Content |
| **3xx** | Redirection | 301 Moved Permanently, 302 Found, 304 Not Modified |
| **4xx** | Client error | **404 Not Found**, 400 Bad Request, 401 Unauthorized, 403 Forbidden |
| **5xx** | Server error | **500 Internal Server Error**, 503 Service Unavailable |

The distinction that matters: **4xx means the request is wrong; 5xx means the server failed**. \`401\` is "not authenticated" (who are you?), \`403\` is "authenticated but not allowed" (I know you, you still can't).

Because HTTP is stateless, logins are kept with **cookies** (small key-value tokens the server sets and the browser sends back), **sessions** on the server, or **tokens** such as JWT.

## 10. DNS resolution, step by step

Typing \`www.example.com\` triggers a lookup that usually takes milliseconds because of caching:

1. **Browser cache** — has this domain been resolved recently?
2. **OS cache / hosts file** — the operating system checks its own cache (and \`hosts\` can override DNS entirely).
3. **Recursive resolver** (often the ISP's) — if it does not know, it does the legwork.
4. **Root server** — replies "ask the \`.com\` TLD server".
5. **TLD server** — replies "ask example.com's **authoritative** name server".
6. **Authoritative server** — returns the actual **A record** (IPv4) or **AAAA record** (IPv6).
7. The resolver **caches** the answer for its **TTL** and returns the IP to the browser.

The browser then opens a **TCP connection** to that IP (port 80 or 443), performs the **TLS handshake** for HTTPS, sends the HTTP request, and receives the response.

Record types worth knowing:

| Record | Meaning |
|---|---|
| **A** | domain → IPv4 address |
| **AAAA** | domain → IPv6 address |
| **CNAME** | alias to another domain name |
| **MX** | mail server for the domain |
| **NS** | authoritative name server |
| **TXT** | arbitrary text (verification, SPF) |

A **TTL** (time to live) controls how long a cached record stays valid. A short TTL lets you change servers quickly; a long TTL reduces lookup traffic but slows propagation.

## 11. URLs, worked

Dissect \`https://store.example.co.uk:8443/items/list.html?cat=books&page=2#reviews\`:

| Part | Value |
|---|---|
| Scheme | \`https\` |
| Host | \`store.example.co.uk\` |
| Port | \`8443\` (default 443 omitted normally) |
| Path | \`/items/list.html\` |
| Query string | \`cat=books&page=2\` |
| Fragment | \`#reviews\` |

Points that exams test:

- The **fragment** (\`#reviews\`) is handled by the **browser**; it is **never sent to the server**.
- The **query string** starts with \`?\`; multiple parameters are separated by \`&\`.
- **\`co.uk\`** is a two-part public suffix; \`example\` is the registered domain and \`store\` is the subdomain.
- A **relative** URL \`../img/logo.png\` is resolved against the current document's location; an **absolute** URL contains the scheme and host.
- Special characters in a query must be **percent-encoded**: a space becomes \`%20\`, \`&\` inside a value becomes \`%26\`.

## 12. From HTML text to a rendered page

The browser does not "run" HTML; it **parses** it into a tree.

1. **Parse** the markup into the **DOM** (Document Object Model) — a tree of element nodes.
2. **Fetch** external resources: CSS blocks rendering, scripts may block parsing.
3. **Build the CSSOM** from the stylesheets.
4. **Combine DOM + CSSOM** into a **render tree** (only visible elements).
5. **Layout (reflow)** — compute the position and size of each box.
6. **Paint** — fill pixels.
7. **Composite** — combine layers on the GPU.

A \`<script>\` without \`defer\` or \`async\` **blocks parsing** while it downloads and executes, because the script might call \`document.write\`. \`defer\` runs scripts in order **after** parsing; \`async\` runs them as soon as they arrive, **out of order**. This is why performance advice says "put scripts at the end of the body or use \`defer\`".

**Semantic HTML** (\`header\`, \`nav\`, \`main\`, \`article\`, \`section\`, \`footer\`) does not change the visual result by itself, but it gives the page **meaning** for screen readers and search engines. A page built from twenty \`<div>\`s can look identical and be far worse for accessibility and SEO.

\`alt\` text is **required for accessibility**: a screen reader reads it, and it displays when the image fails. Purely decorative images should use \`alt=""\` so they are skipped.

## 13. Exam traps

- HTML is a **markup** language, not a programming language — it has no variables, loops or logic.
- **HTTPS = HTTP + TLS**, port **443**; plain HTTP uses **80**. HTTPS is not a different application-layer protocol in the sense of FTP.
- DNS maps **names to IP addresses**, not the reverse only; a reverse lookup needs a PTR record.
- The **fragment** is not sent to the server; the **query string** is.
- **4xx = client error, 5xx = server error**; \`401 ≠ 403\`.
- **POST is not idempotent**, so refreshing can duplicate a purchase. GET should never change state.
- \`<br>\` is a **line break**, not a paragraph; \`<hr>\` is a thematic break, not a decorative line you should use for spacing.
- \`strong\`/\`em\` are **semantic**; \`b\`/\`i\` are presentational. Prefer the semantic ones.
- **\`img\` needs \`alt\`**; it is a void element with no closing tag.
- \`link\` goes in the **head**; \`a\` goes in the **body**. They are different elements.
- Block elements start on a **new line**; inline elements flow in text.
`,
      keyTerms: [
        { term: 'Application layer', definition: 'The network layer closest to the user, providing protocols that applications use to exchange data.' },
        { term: 'HTTP', definition: 'The application-layer protocol for transferring hypermedia documents such as HTML between browsers and servers.' },
        { term: 'HTTPS', definition: 'HTTP secured with TLS/SSL encryption, normally on port 443.' },
        { term: 'DNS', definition: 'Domain Name System — translates domain names into IP addresses.' },
        { term: 'URL', definition: 'Uniform Resource Locator — the address of a unique resource on the web.' },
        { term: 'TLD', definition: 'Top-level domain such as .com, .org, .edu or .eg.' },
        { term: 'HTML', definition: 'HyperText Markup Language — describes the structure and meaning of web content with tags.' },
        { term: 'Tag', definition: 'Markup that defines an element, usually with an opening and a closing tag.' },
        { term: 'Attribute', definition: 'Extra information inside an opening tag, written as name="value".' },
        { term: 'Empty element', definition: 'An element with no content or closing tag, such as br, hr, img or input.' },
        { term: 'DOCTYPE', definition: 'Declaration that tells the browser which HTML version and rendering mode to use.' },
        { term: 'Anchor tag', definition: 'The a element, which creates a hyperlink using the href attribute.' },
      ],
      formulas: [
        { label: 'Element form', expr: '<tag attribute="value">content</tag>' },
        { label: 'Anchor', expr: '<a href="url">link text</a>' },
        { label: 'Image', expr: '<img src="path" alt="text">' },
        { label: 'HTTP port', expr: '80 (HTTPS: 443)' },
      ],
      hintsAr: [
        { title: 'HTTP و HTTPS', body: 'HTTP بينقل صفحات HTML بين المتصفح والسيرفر. HTTPS هو نفس البروتوكول لكن مشفّر بـ TLS/SSL، وبيكون على بورت 443 بدل 80.' },
        { title: 'أجزاء الـ URL', body: 'Scheme (https) ثم subdomain (www) ثم domain (example) ثم TLD (.com) ثم path ثم query string. لو السؤال بيسأل عن نوع الدومين، .com تجاري و .edu تعليمي و .gov حكومي.' },
        { title: 'Empty elements', body: 'العناصر الفارغة مالهاش closing tag: br و hr و img و input و meta و link. أي عنصر تاني زي p أو h1 أو div لازم يتقفل.' },
      ],
      questions: [
        {
          id: 'web-c1-q1',
          type: 'mcq',
          prompt: 'The application layer is best described as:',
          options: [
            'The layer that routes packets between networks',
            'The layer closest to the end user, interfacing applications with the network',
            'The physical cabling layer',
            'The layer that encrypts all traffic',
          ],
          answer: 1,
          explanation: 'The application layer is closest to the user and provides protocols that applications use to exchange data.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q2',
          type: 'mcq',
          prompt: 'HTTP is an application-layer protocol designed mainly for:',
          options: [
            'Sending email',
            'Transferring hypermedia documents such as HTML',
            'Assigning IP addresses',
            'Compressing images',
          ],
          answer: 1,
          explanation: 'HTTP transfers hypermedia documents between browsers and web servers.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q3',
          type: 'mcq',
          prompt: 'The main purpose of DNS is to:',
          options: [
            'Encrypt web traffic',
            'Translate domain names into IP addresses',
            'Store HTML files',
            'Compress data before transmission',
          ],
          answer: 1,
          explanation: 'DNS is the internet phone book: it maps user-friendly domain names to numeric IP addresses.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q4',
          type: 'mcq',
          prompt: 'In the URL https://www.example.com/page.html, "https" is the:',
          options: ['Domain name', 'Subdomain', 'Scheme', 'Path'],
          answer: 2,
          explanation: 'The scheme is the first part of the URL and indicates the protocol to use.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q5',
          type: 'mcq',
          prompt: 'In the same URL, ".com" is the:',
          options: ['Subdomain', 'Top-level domain', 'File path', 'Query string'],
          answer: 1,
          explanation: '.com is the top-level domain, indicating the category of registration (commercial).',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q6',
          type: 'mcq',
          prompt: 'HTML stands for:',
          options: [
            'HyperText Markup Language',
            'High-Level Text Machine Language',
            'Hyperlink and Text Management Language',
            'Home Tool Markup Language',
          ],
          answer: 0,
          explanation: 'HTML = HyperText Markup Language. It is a markup language describing structure, not a programming language.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q7',
          type: 'mcq',
          prompt: 'Which element contains metadata such as the title and linked stylesheets?',
          options: ['body', 'head', 'main', 'footer'],
          answer: 1,
          explanation: 'The head holds metadata not rendered in the page body: title, charset, links and scripts.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q8',
          type: 'mcq',
          prompt: 'Which element shows text in the browser tab?',
          options: ['h1', 'title', 'header', 'meta'],
          answer: 1,
          explanation: 'The title element in the head supplies the tab and bookmark label.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q9',
          type: 'mcq',
          prompt: 'Which of the following is an empty (void) element?',
          options: ['<p>', '<div>', '<img>', '<h1>'],
          answer: 2,
          explanation: 'img has no content or closing tag; its source is given by the src attribute.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q10',
          type: 'mcq',
          prompt: 'Which attribute of the anchor tag specifies the link destination?',
          options: ['src', 'href', 'alt', 'target'],
          answer: 1,
          explanation: 'href holds the URL the link points to; the link text is what the user clicks.',
          difficulty: 'easy',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q11',
          type: 'mcq',
          prompt: 'By default, an unvisited link appears:',
          options: [
            'Green and bold',
            'Blue and underlined',
            'Black and italic',
            'Red and struck through',
          ],
          answer: 1,
          explanation: 'Browsers default to blue underlined unvisited links and purple visited links.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q12',
          type: 'mcq',
          prompt: 'The alt attribute of an image is important because it:',
          options: [
            'Sets the image size',
            'Provides alternative text for accessibility and when the image fails',
            'Changes the image colour',
            'Links the image to a page',
          ],
          answer: 1,
          explanation: 'alt text is read by screen readers and displayed if the image cannot load.',
          difficulty: 'easy',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q13',
          type: 'mcq',
          prompt: 'Which element is used to link an external CSS file?',
          options: ['<style>', '<script>', '<link>', '<meta>'],
          answer: 2,
          explanation: 'The link element in the head creates a relationship with an external resource such as a stylesheet.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q14',
          type: 'mcq',
          prompt: 'Which is a block-level element?',
          options: ['span', 'a', 'strong', 'div'],
          answer: 3,
          explanation: 'div is block-level and starts on a new line; span, a and strong are inline.',
          difficulty: 'medium',
          source: 'Lecture 2',
        },
        {
          id: 'web-c1-q15',
          type: 'tf',
          prompt: 'HTML is a programming language.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'HTML is a markup language that describes structure; it has no logic, loops or variables.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q16',
          type: 'tf',
          prompt: 'HTTPS is the encrypted version of HTTP.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'HTTPS wraps HTTP in TLS/SSL, providing encryption, integrity and authentication.',
          difficulty: 'easy',
          source: 'Lecture 1',
        },
        {
          id: 'web-c1-q17',
          type: 'tf',
          prompt: 'The DOCTYPE declaration tells the browser which HTML version and rendering mode to use.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'In HTML5 the short <!DOCTYPE html> switches the browser to standards mode.',
          difficulty: 'medium',
          source: 'Lecture 1',
        },
      ],
      flashcards: [
        { id: 'web-c1-f1', front: 'What does HTTP do?', back: 'Transfers hypermedia documents such as HTML between browsers and web servers.' },
        { id: 'web-c1-f2', front: 'What does DNS do?', back: 'Translates domain names into IP addresses.' },
        { id: 'web-c1-f3', front: 'Parts of a URL?', back: 'Scheme, subdomain, domain name, top-level domain, path and query string.' },
        { id: 'web-c1-f4', front: 'HTML stands for?', back: 'HyperText Markup Language — a markup language, not a programming language.' },
        { id: 'web-c1-f5', front: 'Role of head vs body?', back: 'head holds metadata (title, charset, links); body holds visible content.' },
        { id: 'web-c1-f6', front: 'Which attribute links an anchor?', back: 'href — it gives the destination URL.' },
        { id: 'web-c1-f7', front: 'Which elements are empty?', back: 'br, hr, img, input, meta, link — no content and no closing tag.' },
        { id: 'web-c1-f8', front: 'Block vs inline?', back: 'Block starts on a new line and fills width (div, p). Inline flows in text (span, a, strong).' },
        { id: 'web-c1-f9', front: 'Default link colours?', back: 'Unvisited: blue and underlined. Visited: purple.' },
      ],
    },

    /* ============================================================
       CHAPTER 2 — HTML Tables, Forms and Media
       ============================================================ */
    {
      id: 'c2',
      number: 2,
      title: 'HTML Tables, Forms and Media',
      subtitle: 'Table structure, form controls, input types and semantic HTML',
      summary: `
# HTML Tables, Forms and Media

## 1. Tables

A table is built **one row at a time** with the **tr** element.

| Tag | Purpose |
|---|---|
| **table** | The table container |
| **tr** | Table row |
| **td** | Data cell |
| **th** | Header cell (bold and centred by default) |
| **caption** | Table caption/title |
| **thead** | Header section |
| **tbody** | Main body section |
| **tfoot** | Footer section |

### Spanning cells

- **colspan="n"** — merge **n columns** into one cell.
- **rowspan="n"** — merge **n rows** into one cell.

### Spacing attributes

- **cellpadding** — space **inside** a cell, between the border and the content.
- **cellspacing** — space **between** adjacent cells.

> **Memory hook:** **padding** is inside, **spacing** is between.

## 2. Forms

A form collects user input and sends it to a server.

    <form action="/submit" method="post">
      ...
    </form>

| Attribute | Meaning |
|---|---|
| **action** | The URL that receives the data |
| **method** | **GET** (data in the URL, visible, limited) or **POST** (data in the request body, not shown in the URL) |
| **name** | Identifies the form data |
| **target** | Where to display the response |

**GET vs POST**

| GET | POST |
|---|---|
| Data appended to the URL | Data in the request body |
| Visible and bookmarkable | Not visible in the URL |
| Limited length | No practical length limit |
| Should not be used for passwords | Suitable for sensitive or large data |

## 3. Form controls

| Element | Purpose |
|---|---|
| **input** | Generic control; behaviour depends on type |
| **textarea** | Multi-line text |
| **select / option** | Dropdown list |
| **button** | Clickable button |
| **label** | Caption tied to a control (for attribute) |
| **fieldset / legend** | Group controls with a caption |

Common **input types**:

- **text** — single-line text
- **password** — masked characters
- **email** — validates an email format
- **number** — numeric input with min/max/step
- **checkbox** — multiple independent choices
- **radio** — exactly one choice per group (same **name** groups them)
- **file** — upload a file
- **submit** — submit the form
- **reset** — reset the fields
- **date**, **color**, **range**, **hidden**

**Radio vs checkbox:** radio buttons in the same **name** group are mutually exclusive; checkboxes allow several selections.

## 4. Input attributes

| Attribute | Meaning |
|---|---|
| **name** | Key sent with the value |
| **value** | Default or current value |
| **placeholder** | Hint shown inside an empty field |
| **required** | Field must be filled before submitting |
| **readonly** | Cannot be edited but is submitted |
| **disabled** | Cannot be edited and is not submitted |
| **maxlength / minlength** | Limits on characters |
| **min / max / step** | Limits for numeric and date inputs |

> **Exam trap:** **readonly** values are sent with the form; **disabled** values are not.

## 5. Semantic HTML

Semantic elements describe **meaning**, not just appearance:

| Element | Meaning |
|---|---|
| **header** | Introductory content or navigation |
| **nav** | Navigation links |
| **main** | The dominant content of the page |
| **section** | A thematic grouping |
| **article** | Self-contained content |
| **aside** | Tangential content (sidebar) |
| **footer** | Footer of a page or section |
| **figure / figcaption** | Media with a caption |

Benefits: better **accessibility**, better **SEO**, and clearer code.

## 6. Media elements

- **audio** — embeds sound, with controls and source.
- **video** — embeds video, with controls, width/height and source.
- **source** — specifies alternative media files.
- **iframe** — embeds another document (for example a map or video player).
- **canvas** — drawing surface controlled by JavaScript.

## 7. Lists

- **ul** — unordered (bulleted) list.
- **ol** — ordered (numbered) list.
- **dl / dt / dd** — description list, term and definition.

All list items use **li** (except description lists, which use dt and dd).

## 8. Table layout, worked

A table is a grid; \`colspan\` and \`rowspan\` make a cell occupy more than one grid slot. The skill is counting so that **every row has the same number of columns**.

    <table border="1">
      <caption>Course schedule</caption>
      <tr>
        <th rowspan="2">Day</th>
        <th colspan="3">Morning</th>
      </tr>
      <tr>
        <th>8–10</th><th>10–12</th><th>12–2</th>
      </tr>
      <tr>
        <td>Sat</td><td>Math</td><td>Web</td><td>—</td>
      </tr>
      <tr>
        <td>Sun</td><td>QA</td><td colspan="2">Lab</td>
      </tr>
    </table>

Grid check:

| Row | Cells | Slots used |
|---|---|---|
| 1 | \`Day\` (rowspan=2) + \`Morning\` (colspan=3) | 1 + 3 = **4** |
| 2 | three \`th\` | **3** (the Day cell continues from row 1) |
| 3 | four \`td\` | **4** |
| 4 | \`Sun\`, \`QA\`, \`Lab\` (colspan=2) | 1 + 1 + 2 = **4** |

So the table has **4 columns**, with row 1's \`Morning\` spanning columns 2–4 and row 2 leaving column 1 occupied by the rowspan.

Why tables are the wrong tool for layout: a table is **semantic tabular data**. Using nested tables to position a page breaks screen-reader navigation, makes responsive design painful, and was replaced by CSS layout. Use tables for data, CSS for layout.

## 9. How a form is submitted, worked

Given:

    <form action="/register" method="post">
      <input name="user" value="ali">
      <input type="password" name="pass" value="1234">
      <input type="checkbox" name="lang" value="en" checked>
      <input type="checkbox" name="lang" value="ar">
    </form>

Pressing submit sends a request to \`/register\` with these **name=value** pairs:

    user=ali&pass=1234&lang=en

Two details decide many marks:

- Only controls **with a \`name\`** are submitted. A missing \`name\` means the value is lost.
- Only **checked** checkboxes/radios are submitted; unchecked ones send nothing at all.
- For \`<select multiple>\`, several values share the same name.
- A **submit button**'s value is sent only if that button was used; \`reset\` sends nothing and submits nothing.

The encoding differs by form type:

| Enctype | Use |
|---|---|
| \`application/x-www-form-urlencoded\` (default) | text data, spaces become \`+\` or \`%20\` |
| \`multipart/form-data\` | **required** for file uploads |
| \`text/plain\` | debugging only, not for real use |

With **GET**, the same pairs go into the URL: \`/register?user=ali&pass=1234&lang=en\`. The password is now visible in history and logs — which is exactly why GET is wrong for credentials.

## 10. Constraint validation, worked

HTML5 can validate before the request leaves the browser:

    <input type="email" name="mail" required>
    <input type="number" name="age" min="18" max="60" step="1">
    <input type="text" name="user" minlength="3" maxlength="12" pattern="[A-Za-z]+">
    <input type="url" name="site">
    <input type="date" name="dob" min="2000-01-01">

- \`required\` blocks an empty field.
- \`type="email"\` rejects a malformed address; \`type="url"\` rejects a non-URL.
- \`min\`/\`max\`/\`step\` restrict numeric and date values.
- \`pattern\` applies a **regular expression** to the whole value.
- \`maxlength\` prevents typing beyond the limit; \`minlength\` blocks too-short values on submit.

**Client-side validation is a convenience, never a security control.** Anyone can remove the attributes with developer tools or send a request with \`curl\`. The server must validate everything again — the browser check only improves the user experience.

\`novalidate\` on the form disables this built-in validation; \`formnovalidate\` does it for one submit button.

## 11. Accessible forms

A form that cannot be operated by keyboard or screen reader is broken, not just inconvenient.

- \`<label for="email">Email</label><input id="email">\` — the \`for\` matches the input's \`id\`, so clicking the label focuses the field and the screen reader announces the name.
- Wrapping the input inside the label also works and needs no \`for\`/\`id\` pair.
- \`<fieldset>\` + \`<legend>\` group related controls (for example a set of radio buttons) and give the group a name.
- **Placeholder is not a label**: it disappears when typing and is not reliably announced.
- Keep a logical **tab order**; do not use \`tabindex\` values greater than 0.
- Errors should be described in **text**, not by colour alone.

## 12. Media, iframe and canvas

**audio / video** accept multiple \`<source>\` children so the browser can pick a format it supports:

    <video controls width="480" poster="cover.jpg">
      <source src="clip.mp4" type="video/mp4">
      <source src="clip.webm" type="video/webm">
      Your browser does not support video.
    </video>

- \`controls\` shows the play/pause UI; without it the user sees nothing to click.
- \`poster\` is the still image shown before playback.
- Fallback text between the tags appears only if the element is unsupported.
- \`autoplay\` is often **blocked** by browsers unless the video is muted.

**iframe** embeds another HTML document in a rectangular region. It is used for maps, payment widgets and video embeds. Risks: the embedded page can be slow or malicious, so use \`sandbox\` and \`allow\` to restrict it, and be aware that cross-origin pages cannot be scripted by the parent (same-origin policy).

**canvas** is a **bitmap** drawing surface with no DOM inside it: JavaScript draws pixels, and the result is not accessible or selectable text. **SVG**, by contrast, is vector-based and its shapes are real DOM elements that can be styled and read.

## 13. Exam traps

- **\`colspan\` merges columns (horizontal); \`rowspan\` merges rows (vertical).** Do not swap them.
- \`cellpadding\` is **inside** the cell; \`cellspacing\` is **between** cells.
- \`th\` is bold and centred **by default**, but it is not just styling — it marks a **header** for accessibility.
- Only controls with a **\`name\`** are submitted; unchecked boxes send nothing.
- **File uploads require \`method="post"\` and \`enctype="multipart/form-data"\`.**
- **GET puts data in the URL**; POST puts it in the body. GET must not be used for passwords.
- **\`readonly\` is submitted; \`disabled\` is not.**
- Radio buttons need the **same \`name\`** to form one group; different names create independent groups.
- **Client-side validation is not security**; always validate on the server.
- \`placeholder\` is a hint, **not** a replacement for \`<label>\`.
- \`<iframe>\` embeds a whole document; \`<canvas>\` is a JS-drawn bitmap with no accessible text.
- Tables are for **data**, not page layout.
`,
      keyTerms: [
        { term: 'tr', definition: 'Table row element.' },
        { term: 'td / th', definition: 'Table data cell / table header cell.' },
        { term: 'colspan', definition: 'Attribute that merges a cell across several columns.' },
        { term: 'rowspan', definition: 'Attribute that merges a cell across several rows.' },
        { term: 'cellpadding', definition: 'Space between a cell border and its content.' },
        { term: 'cellspacing', definition: 'Space between adjacent table cells.' },
        { term: 'form action', definition: 'The URL that receives the submitted form data.' },
        { term: 'GET', definition: 'Form method that appends data to the URL; visible and length-limited.' },
        { term: 'POST', definition: 'Form method that sends data in the request body; not visible in the URL.' },
        { term: 'Radio button', definition: 'An input type where only one option per name group can be selected.' },
        { term: 'Checkbox', definition: 'An input type allowing multiple independent selections.' },
        { term: 'label', definition: 'Caption associated with a form control, improving accessibility.' },
        { term: 'readonly vs disabled', definition: 'Readonly values are submitted; disabled values are not.' },
        { term: 'Semantic HTML', definition: 'Elements such as header, nav, main and article that describe meaning.' },
      ],
      formulas: [
        { label: 'Table row', expr: '<tr><td>...</td></tr>' },
        { label: 'Merge columns', expr: 'colspan="n"' },
        { label: 'Merge rows', expr: 'rowspan="n"' },
        { label: 'Form', expr: '<form action="url" method="post">' },
        { label: 'Radio group', expr: 'same name attribute' },
      ],
      hintsAr: [
        { title: 'padding ولا spacing؟', body: 'cellpadding = المسافة جوه الخلية بين الحدود والمحتوى. cellspacing = المسافة بين الخلايا نفسها. افتكرها: padding جوه، spacing بين.' },
        { title: 'colspan و rowspan', body: 'colspan بندمج أعمدة (خلية واحدة بعرض أكتر من عمود). rowspan بندمج صفوف (خلية واحدة بطول أكتر من صف).' },
        { title: 'GET و POST', body: 'GET بيحط البيانات في الـ URL (ظاهرة ومحدودة الطول). POST بيحطها في جسم الطلب (مش ظاهرة ومناسبة للبيانات الحساسة والكبيرة).' },
        { title: 'radio و checkbox', body: 'الـ radio في نفس مجموعة الـ name بيسمح باختيار واحد بس. الـ checkbox بيسمح بأكتر من اختيار. و readonly بيتبعت مع الفورم، لكن disabled مبيتبعتش.' },
      ],
      questions: [
        {
          id: 'web-c2-q1',
          type: 'mcq',
          prompt: 'Which element creates a table row?',
          options: ['td', 'tr', 'th', 'table'],
          answer: 1,
          explanation: 'tr defines a table row; td and th define cells inside the row.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q2',
          type: 'mcq',
          prompt: 'Which element creates a table header cell?',
          options: ['td', 'th', 'tr', 'caption'],
          answer: 1,
          explanation: 'th marks a header cell, displayed bold and centred by default.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q3',
          type: 'mcq',
          prompt: 'The colspan attribute is used to:',
          options: [
            'Merge rows into one cell',
            'Merge columns into one cell',
            'Set the table border',
            'Add space between cells',
          ],
          answer: 1,
          explanation: 'colspan extends a cell across several columns; rowspan extends it across rows.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q4',
          type: 'mcq',
          prompt: 'The cellspacing attribute defines:',
          options: [
            'Space between a cell border and its content',
            'Space between adjacent cells',
            'The table width',
            'The font size of cells',
          ],
          answer: 1,
          explanation: 'cellspacing is the gap between cells; cellpadding is the space inside a cell.',
          difficulty: 'medium',
          source: 'Lecture 3',
          hintAr: 'cellspacing = بين الخلايا. cellpadding = جوه الخلية بين الحدود والمحتوى. متلخبطهمش.',
        },
        {
          id: 'web-c2-q5',
          type: 'mcq',
          prompt: 'Which form method appends data to the URL?',
          options: ['POST', 'GET', 'PUT', 'DELETE'],
          answer: 1,
          explanation: 'GET places the data in the query string of the URL, making it visible and length-limited.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q6',
          type: 'mcq',
          prompt: 'Which form method should be used for sending a password?',
          options: ['GET', 'POST', 'HEAD', 'TRACE'],
          answer: 1,
          explanation: 'POST keeps data out of the URL and browser history, which is essential for sensitive information.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q7',
          type: 'mcq',
          prompt: 'Which input type masks the characters typed by the user?',
          options: ['text', 'password', 'email', 'hidden'],
          answer: 1,
          explanation: 'The password input type displays dots or asterisks instead of the actual characters.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q8',
          type: 'mcq',
          prompt: 'To allow exactly one choice among several options, you should use:',
          options: ['Checkboxes with different names', 'Radio buttons with the same name', 'A text input', 'A submit button'],
          answer: 1,
          explanation: 'Radio buttons sharing the same name form one group where only a single option can be selected.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q9',
          type: 'mcq',
          prompt: 'Which element provides a multi-line text input?',
          options: ['input type="text"', 'textarea', 'select', 'label'],
          answer: 1,
          explanation: 'textarea allows multiple lines; a text input is single-line.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q10',
          type: 'mcq',
          prompt: 'Which element creates a dropdown list?',
          options: ['select', 'textarea', 'input type="radio"', 'fieldset'],
          answer: 0,
          explanation: 'select contains option elements and renders as a dropdown or list box.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q11',
          type: 'mcq',
          prompt: 'A form control with the disabled attribute:',
          options: [
            'Is submitted but cannot be edited',
            'Is not submitted with the form',
            'Is submitted with a null value',
            'Behaves exactly like readonly',
          ],
          answer: 1,
          explanation: 'Disabled controls are skipped when the form is submitted; readonly controls are still submitted.',
          difficulty: 'hard',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q12',
          type: 'mcq',
          prompt: 'Which element groups related form controls with a caption?',
          options: ['label', 'fieldset with legend', 'div with title', 'form with name'],
          answer: 1,
          explanation: 'fieldset groups controls and legend supplies the group caption.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q13',
          type: 'mcq',
          prompt: 'Which semantic element represents the dominant content of a page?',
          options: ['aside', 'main', 'footer', 'nav'],
          answer: 1,
          explanation: 'main wraps the primary content; nav is navigation, aside is tangential and footer is closing content.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q14',
          type: 'mcq',
          prompt: 'Which element embeds an external document inside the current page?',
          options: ['iframe', 'canvas', 'video', 'source'],
          answer: 0,
          explanation: 'iframe creates an inline frame that loads another HTML document.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q15',
          type: 'tf',
          prompt: 'The cellpadding attribute sets the space between adjacent cells.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'cellpadding is the space inside a cell; cellspacing is the space between cells.',
          difficulty: 'medium',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q16',
          type: 'tf',
          prompt: 'POST sends form data in the request body rather than the URL.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'POST keeps data out of the URL, so it is not visible in the address bar or history.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
        {
          id: 'web-c2-q17',
          type: 'tf',
          prompt: 'Semantic HTML improves accessibility and SEO.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Elements such as header, nav, main and article communicate structure to assistive technologies and search engines.',
          difficulty: 'easy',
          source: 'Lecture 3',
        },
      ],
      flashcards: [
        { id: 'web-c2-f1', front: 'Table structure tags?', back: 'table, tr (row), td (data), th (header), caption, thead, tbody, tfoot.' },
        { id: 'web-c2-f2', front: 'colspan vs rowspan?', back: 'colspan merges columns; rowspan merges rows.' },
        { id: 'web-c2-f3', front: 'cellpadding vs cellspacing?', back: 'cellpadding = space inside a cell; cellspacing = space between cells.' },
        { id: 'web-c2-f4', front: 'GET vs POST?', back: 'GET puts data in the URL (visible, limited). POST puts data in the body (hidden, suitable for sensitive data).' },
        { id: 'web-c2-f5', front: 'Radio vs checkbox?', back: 'Radio: one choice per name group. Checkbox: multiple independent choices.' },
        { id: 'web-c2-f6', front: 'readonly vs disabled?', back: 'Readonly is submitted; disabled is not submitted.' },
        { id: 'web-c2-f7', front: 'Which element makes a dropdown?', back: 'select with option children.' },
        { id: 'web-c2-f8', front: 'Semantic elements?', back: 'header, nav, main, section, article, aside, footer, figure.' },
        { id: 'web-c2-f9', front: 'How do you group form controls?', back: 'fieldset with a legend caption.' },
      ],
    },

    /* ============================================================
       CHAPTER 3 — CSS
       ============================================================ */
    {
      id: 'c3',
      number: 3,
      title: 'CSS — Cascading Style Sheets',
      subtitle: 'Selectors, the box model, specificity, layout and responsive design',
      summary: `
# CSS — Cascading Style Sheets

## 1. What CSS is

CSS handles the **look and feel** of a web page: colours, fonts, spacing, layout, backgrounds and effects.

**Advantages**

- **Saves time** — write once, reuse across many pages.
- **Faster pages** — less repeated markup.
- **Easy maintenance** — one change updates every page.
- **More styling power** than HTML attributes.
- **Multi-device compatibility** — the same HTML can be styled for screen, print and mobile.
- **Web standards** — HTML presentation attributes are deprecated in favour of CSS.

## 2. Three ways to add CSS

| Type | Where | Scope | Priority |
|---|---|---|---|
| **Inline** | style attribute on an element | One element | Highest (without !important) |
| **Internal** | style element in the head | One page | Medium |
| **External** | link to a .css file | Whole site | Lowest, but best practice |

    <h1 style="color: blue;">Inline</h1>

    <style> h1 { color: blue; } </style>

    <link rel="stylesheet" href="style.css">

External CSS is preferred because it separates content from presentation and is cached by the browser.

## 3. CSS syntax

    selector {
      property: value;
    }

Example:

    p {
      color: #333;
      font-size: 16px;
    }

## 4. Selectors

| Selector | Example | Selects |
|---|---|---|
| **Element (type)** | p | All p elements |
| **Class** | .card | All elements with class="card" |
| **ID** | #header | The single element with id="header" |
| **Universal** | * | Every element |
| **Grouping** | h1, h2, p | All listed elements |
| **Descendant** | div p | p inside div (any depth) |
| **Child** | div > p | p that is a direct child of div |
| **Adjacent sibling** | h1 + p | The p immediately after an h1 |
| **Attribute** | input[type="text"] | Inputs with that attribute |
| **Pseudo-class** | a:hover | Links while hovered |
| **Pseudo-element** | p::first-line | The first line of a paragraph |

- A **class** can be reused on many elements (written .name).
- An **id** must be unique on the page (written #name).

## 5. Specificity and the cascade

When rules conflict, the browser applies, in order:

1. **Importance** — !important wins.
2. **Specificity** — inline > id > class/attribute/pseudo-class > element.
3. **Source order** — the later rule wins when specificity is equal.

Specificity is often written as a triple:

    inline = (1,0,0,0)   id = (0,1,0,0)   class = (0,0,1,0)   element = (0,0,0,1)

**Inheritance:** some properties (colour, font) inherit from parent to child; layout properties (margin, border) do not.

## 6. The box model

Every element is a box made of four layers, from inside out:

    content → padding → border → margin

| Layer | Meaning |
|---|---|
| **Content** | The text or image |
| **Padding** | Space **inside** the border, around the content |
| **Border** | The edge around padding |
| **Margin** | Space **outside** the border, between elements |

**box-sizing:**

- **content-box** (default) — width applies to content only; padding and border add to the total.
- **border-box** — width includes padding and border; much easier for layout.

Total width with content-box:

    total = width + padding-left + padding-right + border-left + border-right

## 7. Display and positioning

- **display: block** — starts on a new line, full width.
- **display: inline** — flows in text, width/height ignored.
- **display: inline-block** — flows inline but accepts width and height.
- **display: none** — removes the element from layout.
- **visibility: hidden** — hides it but keeps its space.

**position:**

| Value | Behaviour |
|---|---|
| **static** | Default normal flow |
| **relative** | Offset from its normal position; space is kept |
| **absolute** | Positioned relative to the nearest positioned ancestor |
| **fixed** | Positioned relative to the viewport; stays on scroll |
| **sticky** | Relative until a scroll threshold, then fixed |

## 8. Flexbox and Grid

- **Flexbox** (display: flex) — one-dimensional layout along a main axis. Key properties: justify-content, align-items, flex-direction, gap.
- **CSS Grid** (display: grid) — two-dimensional layout with rows and columns. Key properties: grid-template-columns, grid-template-rows, gap.

## 9. Responsive design

- **Media queries** apply styles at certain screen sizes:

    @media (max-width: 768px) { ... }

- **Mobile-first** — design for small screens first, then enhance upward.
- **Relative units** — %, em, rem, vw, vh instead of fixed pixels.
- **Flexible images** — max-width: 100%.

## 10. Colours and units

- Colour formats: named, **hex** (#ff0000), **rgb()**, **rgba()**, **hsl()**.
- Units: **px** (absolute), **%**, **em** (relative to parent font), **rem** (relative to root font), **vw/vh** (viewport).

## 11. Specificity, worked

Compute the winner for an element \`<p id="intro" class="lead">\`:

| Rule | Specificity | Score |
|---|---|---|
| \`p { color: black }\` | (0,0,1) | 1 |
| \`.lead { color: blue }\` | (0,1,0) | 10 |
| \`#intro { color: green }\` | (1,0,0) | 100 |
| \`p.lead { color: red }\` | (0,1,1) | 11 |
| \`body p.lead { color: orange }\` | (0,1,2) | 12 |

The **id rule wins** → green. Adding more element selectors (\`body p.lead\`) never beats an id, because specificity is compared **column by column**, not as a sum: 100 > 12 even though the losing rule has more parts.

Inline styles beat every selector (\`1,0,0,0\`). A single \`!important\` beats all normal declarations, and \`!important\` declarations are then compared among themselves by specificity.

**Practical advice:** keep specificity low. Style with classes, avoid ids for styling, and avoid \`!important\` — it forces the next developer to escalate with another \`!important\`.

**Inheritance vs specificity.** Text properties such as \`color\`, \`font-family\` and \`line-height\` **inherit**; box properties such as \`margin\`, \`padding\` and \`border\` do **not**. An inherited value loses to any rule that directly targets the element, even a low-specificity one.

## 12. The box model, worked

Given:

    .box {
      width: 300px;
      padding: 20px;
      border: 5px solid black;
      margin: 10px;
      box-sizing: content-box;
    }

With the default \`content-box\`:

    rendered width  = 300 + 20 + 20 + 5 + 5 = 350px
    rendered height = height + same padding and border
    space on page   = 350 + 10 + 10 = 370px

With \`box-sizing: border-box\`:

    rendered width = 300px  (padding and border included)
    content width  = 300 − 40 − 10 = 250px

This is why the universal reset is popular:

    *, *::before, *::after { box-sizing: border-box; }

It makes \`width: 100%\` actually mean 100%, instead of 100% plus padding plus border, which overflows the parent.

**Vertical margin collapse** is a related trap: adjacent vertical margins do not add, they **collapse** to the larger one. A \`margin-bottom: 20px\` paragraph followed by a \`margin-top: 30px\` paragraph has a 30px gap, not 50px.

## 13. Flexbox and Grid, worked

**Flexbox** distributes items along one axis:

    .nav {
      display: flex;
      justify-content: space-between;  /* main axis */
      align-items: center;             /* cross axis */
      gap: 16px;
    }

- \`justify-content\` works on the **main axis**; \`align-items\` on the **cross axis**.
- \`flex-direction: row\` (default) makes the main axis horizontal; \`column\` makes it vertical, and then the two properties swap roles.
- \`flex: 1\` makes items grow to fill the free space equally.
- \`gap\` replaces margin hacks between items.

**Grid** controls rows and columns at the same time:

    .gallery {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }

\`repeat(3, 1fr)\` creates three equal columns; \`1fr\` is one fraction of the free space. A responsive gallery often needs no media query:

    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

Each column is at least 200px and shares the remaining space; the browser fits as many as possible per row.

Rule of thumb: **one dimension → Flexbox; two dimensions → Grid.** Using Grid for a simple row of buttons is fine but heavier than needed; using Flexbox for a full page layout with aligned rows and columns is painful.

## 14. Responsive design, worked

A mobile-first stylesheet starts with the small layout and enhances upward:

    .cards { display: grid; grid-template-columns: 1fr; gap: 16px; }

    @media (min-width: 600px) {
      .cards { grid-template-columns: repeat(2, 1fr); }
    }

    @media (min-width: 1000px) {
      .cards { grid-template-columns: repeat(3, 1fr); }
    }

- **Mobile-first** uses \`min-width\` queries; desktop-first uses \`max-width\`. Mixing the two produces gaps and surprises.
- The \`<meta name="viewport" content="width=device-width, initial-scale=1">\` tag is **required**; without it phones pretend to be 980px wide and everything shrinks.
- \`rem\` is relative to the **root** font size, so it respects the user's browser setting. \`em\` is relative to the **parent**, so it **compounds**: nested \`1.2em\` can snowball. Prefer \`rem\` for typography.
- \`max-width: 100%\` on images prevents overflow; \`height: auto\` keeps the aspect ratio.
- Use **relative units** (\`%\`, \`rem\`, \`vw\`) for widths and spacing so layouts adapt.

**Which breakpoint?** Choose where the *content* breaks, not where a particular phone sits. Device-specific breakpoints age badly.

## 15. Exam traps

- **Inline CSS beats internal and external** (without \`!important\`); external is still the best practice for maintenance.
- **Class is reusable; id must be unique** on the page.
- Specificity is compared **column by column**, not by adding the numbers up.
- **Inherited properties lose to any direct rule.** \`color\` inherits; \`margin\` does not.
- With \`content-box\`, \`width\` **excludes** padding and border; with \`border-box\` it **includes** them.
- \`display: none\` removes the element from layout; \`visibility: hidden\` keeps its space.
- \`position: absolute\` is relative to the nearest **positioned** ancestor, not necessarily the parent.
- \`position: fixed\` is relative to the **viewport**, so it stays put on scroll.
- \`justify-content\` = **main** axis; \`align-items\` = **cross** axis. In \`column\` direction they swap.
- Flexbox is **1D**; Grid is **2D**.
- \`em\` compounds through nesting; \`rem\` is always relative to the root.
- Vertical margins **collapse**; they do not add.
`,
      keyTerms: [
        { term: 'CSS', definition: 'Cascading Style Sheets — controls the presentation and layout of HTML.' },
        { term: 'Inline CSS', definition: 'Styles applied with the style attribute on a single element; highest priority.' },
        { term: 'Internal CSS', definition: 'Styles placed in a style element in the document head.' },
        { term: 'External CSS', definition: 'Styles in a separate .css file linked with the link element; best practice.' },
        { term: 'Class selector', definition: 'Selects elements by class using a dot, e.g. .card; reusable.' },
        { term: 'ID selector', definition: 'Selects the unique element with an id using #; should appear once per page.' },
        { term: 'Specificity', definition: 'The weight that decides which conflicting rule wins: inline > id > class > element.' },
        { term: 'Box model', definition: 'content → padding → border → margin, the four layers of every element box.' },
        { term: 'box-sizing', definition: 'Controls whether width includes padding and border (border-box) or not (content-box).' },
        { term: 'Flexbox', definition: 'A one-dimensional layout system along a main axis.' },
        { term: 'CSS Grid', definition: 'A two-dimensional layout system with rows and columns.' },
        { term: 'Media query', definition: 'A conditional block that applies styles at specified screen sizes or media types.' },
      ],
      formulas: [
        { label: 'Rule syntax', expr: 'selector { property: value; }' },
        { label: 'Class selector', expr: '.classname' },
        { label: 'ID selector', expr: '#idname' },
        { label: 'Box model', expr: 'content + padding + border + margin' },
        { label: 'content-box width', expr: 'width + padding + border' },
        { label: 'Media query', expr: '@media (max-width: 768px) { ... }' },
      ],
      hintsAr: [
        { title: 'الترتيب في الـ CSS', body: 'لو قواعد متعارضة: !important الأول، بعدين specificity (inline > id > class > element)، وأخيرًا ترتيب الكتابة (اللي بعد بيكسب لو التساوي).' },
        { title: 'الـ Box Model', body: 'من جوه لبره: content ثم padding ثم border ثم margin. وافتكر إن border-box بيخلي width شامل الـ padding والـ border، وده أسهل في التصميم.' },
        { title: 'Inline ولا External؟', body: 'الـ inline أعلى أولوية لكنه وحش للصيانة. الـ external أفضل ممارسة لأنه بيفصل المحتوى عن التنسيق وبيتخزن في الكاش. الـ internal للصفحة الواحدة.' },
      ],
      questions: [
        {
          id: 'web-c3-q1',
          type: 'mcq',
          prompt: 'CSS is mainly responsible for:',
          options: [
            'The structure of the page',
            'The look and feel of the page',
            'Server-side logic',
            'Database queries',
          ],
          answer: 1,
          explanation: 'CSS controls presentation: colours, fonts, spacing and layout. HTML provides structure.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q2',
          type: 'mcq',
          prompt: 'Which is NOT an advantage of CSS?',
          options: [
            'Reusing one stylesheet across pages',
            'Easy global maintenance',
            'Executing logic on the server',
            'Optimising content for multiple devices',
          ],
          answer: 2,
          explanation: 'Server-side logic is not CSS. CSS is purely presentation.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q3',
          type: 'mcq',
          prompt: 'Which method of adding CSS has the highest priority?',
          options: ['External stylesheet', 'Internal style element', 'Inline style attribute', 'Browser default'],
          answer: 2,
          explanation: 'Inline styles override internal and external rules unless !important is used.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q4',
          type: 'mcq',
          prompt: 'Which method is considered best practice for a multi-page site?',
          options: ['Inline CSS', 'Internal CSS', 'External CSS', 'HTML attributes'],
          answer: 2,
          explanation: 'External CSS separates content from presentation and is cached and reused across all pages.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q5',
          type: 'mcq',
          prompt: 'The selector .card targets:',
          options: [
            'An element with id="card"',
            'All elements with class="card"',
            'All card elements',
            'The first card element only',
          ],
          answer: 1,
          explanation: 'A dot prefix selects by class and applies to every element carrying that class.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q6',
          type: 'mcq',
          prompt: 'The selector #header targets:',
          options: [
            'All elements with class header',
            'The element with id="header"',
            'Every header element',
            'The first child of header',
          ],
          answer: 1,
          explanation: 'The # prefix selects by id, which should be unique on the page.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q7',
          type: 'mcq',
          prompt: 'Which selector has the highest specificity?',
          options: ['p', '.note', '#main', 'div p'],
          answer: 2,
          explanation: 'ID selectors outrank classes, which outrank element selectors.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q8',
          type: 'mcq',
          prompt: 'The correct order of the box model from inside out is:',
          options: [
            'margin → border → padding → content',
            'content → padding → border → margin',
            'content → border → padding → margin',
            'padding → content → margin → border',
          ],
          answer: 1,
          explanation: 'Content is innermost, then padding, then the border, then the outer margin.',
          difficulty: 'medium',
          source: 'CSS Lecture',
          hintAr: 'من جوه لبره: content ثم padding ثم border ثم margin. لو حفظتها بالترتيب ده مش هتتلخبط.',
        },
        {
          id: 'web-c3-q9',
          type: 'mcq',
          prompt: 'With box-sizing: border-box, the declared width includes:',
          options: [
            'Content only',
            'Content plus padding plus border',
            'Margin only',
            'Padding only',
          ],
          answer: 1,
          explanation: 'border-box makes width and height include padding and border, simplifying layout maths.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q10',
          type: 'mcq',
          prompt: 'Which display value removes an element from the layout entirely?',
          options: ['visibility: hidden', 'display: none', 'display: block', 'opacity: 0'],
          answer: 1,
          explanation: 'display: none removes the element and frees its space; visibility: hidden keeps the space.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q11',
          type: 'mcq',
          prompt: 'position: fixed positions an element relative to:',
          options: [
            'Its parent element',
            'The viewport',
            'The nearest positioned ancestor',
            'Its normal flow position',
          ],
          answer: 1,
          explanation: 'Fixed elements stay in the same place in the viewport even when the page scrolls.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q12',
          type: 'mcq',
          prompt: 'Which property creates a one-dimensional layout along a main axis?',
          options: ['display: grid', 'display: flex', 'float: left', 'position: absolute'],
          answer: 1,
          explanation: 'Flexbox arranges items in a single row or column; Grid handles two dimensions.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q13',
          type: 'mcq',
          prompt: 'Which CSS feature applies styles only at certain screen sizes?',
          options: ['Pseudo-class', 'Media query', 'Keyframes', 'Variable'],
          answer: 1,
          explanation: 'Media queries such as @media (max-width: 768px) enable responsive design.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q14',
          type: 'mcq',
          prompt: 'The rem unit is relative to:',
          options: [
            'The parent element font size',
            'The root element font size',
            'The viewport width',
            'The element width',
          ],
          answer: 1,
          explanation: 'rem is relative to the root (html) font size; em is relative to the parent font size.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q15',
          type: 'tf',
          prompt: 'Inline CSS is the recommended approach for large websites.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Inline CSS is hard to maintain and duplicates rules; external stylesheets are recommended.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q16',
          type: 'tf',
          prompt: 'An ID should be unique within an HTML page.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'IDs must be unique; classes can be reused on many elements.',
          difficulty: 'easy',
          source: 'CSS Lecture',
        },
        {
          id: 'web-c3-q17',
          type: 'tf',
          prompt: 'Padding is the space outside the border, while margin is the space inside it.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'It is the reverse: padding is inside the border, margin is outside it.',
          difficulty: 'medium',
          source: 'CSS Lecture',
        },
      ],
      flashcards: [
        { id: 'web-c3-f1', front: 'Three ways to add CSS?', back: 'Inline (style attribute), internal (style in head), external (linked .css file).' },
        { id: 'web-c3-f2', front: 'Which CSS method wins?', back: 'Inline > internal/external, unless !important is used.' },
        { id: 'web-c3-f3', front: 'Class vs ID selector?', back: '.class is reusable; #id is unique per page and more specific.' },
        { id: 'web-c3-f4', front: 'Specificity order?', back: 'Inline > ID > class/attribute/pseudo-class > element.' },
        { id: 'web-c3-f5', front: 'Box model layers?', back: 'content → padding → border → margin.' },
        { id: 'web-c3-f6', front: 'border-box vs content-box?', back: 'border-box includes padding and border in width; content-box does not.' },
        { id: 'web-c3-f7', front: 'display: none vs visibility: hidden?', back: 'none removes the element and its space; hidden keeps the space.' },
        { id: 'web-c3-f8', front: 'Flexbox vs Grid?', back: 'Flexbox is one-dimensional; Grid is two-dimensional.' },
        { id: 'web-c3-f9', front: 'What is a media query?', back: 'A conditional block that applies CSS at given screen sizes or media types.' },
        { id: 'web-c3-f10', front: 'em vs rem?', back: 'em is relative to the parent font size; rem is relative to the root font size.' },
      ],
    },

    /* ============================================================
       CHAPTER 4 — JavaScript and the DOM
       ============================================================ */
    {
      id: 'c4',
      number: 4,
      title: 'JavaScript and the DOM',
      subtitle: 'Variables, functions, events, DOM manipulation and form validation',
      summary: `
# JavaScript and the DOM

## 1. What JavaScript is

**JavaScript** is a programming language initially designed to interact with elements of web pages. It adds **interactivity**: form validation, interactive maps, animated charts, dynamic content.

When a page loads, after HTML and CSS are downloaded, the browser's **JavaScript engine** executes the code, which can then modify HTML and CSS to update the interface dynamically.

## 2. Client-side vs server-side

| Client-side JavaScript | Server-side JavaScript |
|---|---|
| Runs in the **browser** | Runs on the **server** |
| Manipulates the page, handles events | Accesses databases and the file system |
| Visible to the user | Hidden from the user |
| Environment: browser | Environment: **Node.js** |

## 3. Adding JavaScript

- **Internal** — inside a script element:

    <script>
      console.log("Hello");
    </script>

- **External** — linked file:

    <script src="app.js"></script>

Placing scripts at the **end of the body** (or using defer) lets the HTML render before the script runs.

## 4. Variables and data types

- **let** — block-scoped, can be reassigned.
- **const** — block-scoped, cannot be reassigned.
- **var** — function-scoped (older; avoid).

Data types: **number, string, boolean, null, undefined, object, symbol, bigint**.

    let age = 21;
    const name = "Sara";
    let isStudent = true;

## 5. Operators and control flow

- Arithmetic: + − * / % **
- Comparison: == (loose), === (strict), != , !== , < , > , <= , >=
- Logical: && (and), || (or), ! (not)

> **Exam trap:** == compares after type coercion; === compares value **and** type. Prefer ===.

Control flow:

    if (score >= 50) {
      console.log("Pass");
    } else {
      console.log("Fail");
    }

    for (let i = 0; i < 5; i++) { ... }
    while (condition) { ... }

## 6. Functions

    function add(a, b) {
      return a + b;
    }

    const add = (a, b) => a + b;   // arrow function

Functions can take parameters, return values, and be stored in variables (first-class functions).

## 7. The DOM

The **DOM (Document Object Model)** is a tree representation of the HTML document. JavaScript uses it to read and change the page.

    document.getElementById("demo").innerHTML = "Hello JavaScript";

Common methods:

| Method | Purpose |
|---|---|
| **getElementById(id)** | Select one element by id |
| **getElementsByClassName(name)** | Select a collection by class |
| **getElementsByTagName(tag)** | Select a collection by tag |
| **querySelector(selector)** | Select the first match of any CSS selector |
| **querySelectorAll(selector)** | Select all matches |

Common properties:

- **innerHTML** — HTML content inside an element.
- **textContent** — text content only.
- **value** — the current value of an input.
- **style** — inline style properties.
- **classList** — add, remove or toggle classes.

## 8. Events

An **event** is an action or occurrence the browser can detect: click, submit, change, input, mouseover, keydown, load.

    button.addEventListener("click", function () {
      alert("Clicked");
    });

Event handlers can be attached with addEventListener (preferred), or with HTML attributes such as onclick (not recommended).

## 9. Form validation

JavaScript can validate input **before** it is sent to the server, giving instant feedback and reducing server load.

    function validate() {
      const email = document.getElementById("email").value;
      if (email === "") {
        alert("Email is required");
        return false;
      }
      return true;
    }

    <form onsubmit="return validate()">

**Client-side validation is not a substitute for server-side validation**, because the user can disable or bypass JavaScript.

## 10. Useful built-ins

- **alert()**, **prompt()**, **confirm()** — simple dialogs.
- **console.log()** — debugging output.
- **parseInt()**, **parseFloat()**, **Number()** — convert strings to numbers.
- **setTimeout()**, **setInterval()** — delayed and repeated execution.
- **JSON.parse()**, **JSON.stringify()** — convert between JSON text and objects.

## 11. How JavaScript runs

JavaScript is **single-threaded** in the browser: one **call stack** executes one thing at a time. Asynchrony comes from the environment, not from parallel threads.

- The **call stack** holds the functions currently executing.
- **Web APIs** (timers, network requests, DOM events) run outside the stack.
- When an async operation finishes, its callback goes into the **task queue** (or the microtask queue for promises).
- The **event loop** moves a queued callback onto the stack **only when the stack is empty**.

This produces a classic exam result:

    console.log("A");
    setTimeout(() => console.log("B"), 0);
    console.log("C");

Output: **A, C, B** — even with a delay of \`0\`, the timer callback waits for the current stack to clear.

A long-running synchronous loop **blocks** the page: clicks, rendering and timers all wait. Async code does not make the CPU faster; it just avoids blocking while waiting for I/O.

## 12. Scope, hoisting and closures

- \`var\` is **function-scoped** and **hoisted** (declared at the top, initialised \`undefined\`).
- \`let\` and \`const\` are **block-scoped** and hoisted but in a **temporal dead zone** — using them before the declaration throws a \`ReferenceError\`.
- \`const\` prevents **reassignment** of the binding, not mutation of the object: \`const arr = []; arr.push(1)\` is legal.

A **closure** is a function that remembers variables from the scope where it was created, even after that scope has returned:

    function counter() {
      let count = 0;
      return function () {
        count += 1;
        return count;
      };
    }

    const next = counter();
    next(); // 1
    next(); // 2

Each call to \`counter()\` creates an independent \`count\`. This is how private state and module patterns work. Closures also explain the classic loop bug with \`var\`:

    for (var i = 0; i < 3; i++) {
      setTimeout(() => console.log(i), 0);
    }

This prints **3, 3, 3**, because all three callbacks share the same function-scoped \`i\`, which has reached 3. Using \`let\` creates a new binding per iteration and prints **0, 1, 2**.

## 13. DOM manipulation, worked

Given:

    <ul id="list">
      <li class="item">HTML</li>
      <li class="item">CSS</li>
    </ul>

Add a third item and highlight the first:

    const list = document.querySelector("#list");

    const li = document.createElement("li");   // create
    li.className = "item";                     // set class
    li.textContent = "JavaScript";             // set text
    list.appendChild(li);                      // insert

    const first = document.querySelector(".item");
    first.classList.add("active");             // add a class
    first.style.color = "crimson";             // inline style

Selection rules worth memorising:

- \`getElementById\` returns **one** element; \`getElementsByClassName\` and \`getElementsByTagName\` return **live HTMLCollections**.
- \`querySelector\` returns the **first** match; \`querySelectorAll\` returns a **static NodeList**.
- A NodeList from \`querySelectorAll\` supports \`forEach\` but is **not** an array; convert with \`Array.from(...)\` if you need \`map\`/\`filter\`.

\`innerHTML\` parses HTML and can be a **security risk** (XSS) if the string contains user input. \`textContent\` inserts plain text safely. Prefer \`textContent\` unless you deliberately need markup.

## 14. Events, bubbling and delegation

Events propagate in three phases: **capture** (down from the root), **target**, then **bubble** (up to the root). By default, handlers run in the **bubbling** phase.

    document.querySelector("#list").addEventListener("click", (e) => {
      if (e.target.matches("li")) {
        console.log("clicked", e.target.textContent);
      }
    });

This is **event delegation**: one listener on the parent handles clicks on any current or future child. It is more efficient than attaching a listener to every item, and it keeps working for elements added later.

- \`e.target\` — the element that triggered the event.
- \`e.currentTarget\` — the element whose listener is running (the parent here).
- \`e.preventDefault()\` — stops the default action (following a link, submitting a form).
- \`e.stopPropagation()\` — stops the event from bubbling further.
- \`addEventListener\` allows **multiple** handlers; an \`onclick\` attribute allows only **one**.

Submit example:

    form.addEventListener("submit", (e) => {
      if (!form.checkValidity()) {
        e.preventDefault();
        showErrors();
      }
    });

## 15. JSON and fetch

APIs exchange **JSON** text. \`JSON.stringify\` turns an object into text; \`JSON.parse\` turns text back into an object. JSON keys must be **double-quoted**, and functions/\`undefined\` are dropped.

    async function loadUser(id) {
      try {
        const res = await fetch(\`/api/users/\${id}\`);
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        return data;
      } catch (err) {
        console.error("Failed:", err.message);
        return null;
      }
    }

- \`fetch\` returns a **promise**; \`await\` pauses the function, not the whole page.
- **\`fetch\` does not reject on 404 or 500** — it only rejects on network failure. You must check \`res.ok\` yourself. This is a favourite exam trap.
- \`res.json()\` is also asynchronous and returns a promise.
- \`async\` functions always return a promise; errors become rejected promises unless caught.

## 16. Objects, properties and this

An **object** is an unordered collection of **key-value pairs**. Each pair is a **property**; the key is a string (quotes are optional only when it is a valid identifier), and the value can be any type, including a function.

    let person = { firstName: 'John', lastName: 'Doe', age: 25 };

    let address = { 'building no': 3960, street: 'North 1st street' };

Access a property in two ways:

- **Dot notation** — \`person.firstName\`
- **Bracket notation** — \`person['firstName']\`

Bracket notation is **required** when the key contains a space (\`person['building no']\`) or when the key is held in a variable (\`person[key]\`).

    person.age = 26;          // modify
    person.city = 'Cairo';    // add
    delete person.age;        // remove
    console.log(person.age);  // undefined

A **method** is a property whose value is a function. Inside a method, **\`this\`** refers to the object the method was called on.

    const person = {
      firstName: 'John',
      lastName: 'Doe',
      fullName: function () {
        return this.firstName + ' ' + this.lastName;
      },
    };

    person.fullName();   // "John Doe"  — calls the method
    person.fullName;     // the function definition, not the result

\`this\` depends on **how** a function is called, not where it is defined: in an object method it is the object; called alone it is the global object (or \`undefined\` in strict mode); in an event handler it is the element that received the event. \`call\`, \`apply\` and \`bind\` set \`this\` explicitly.

## 17. Arrays and their methods

A JavaScript **array** is an ordered list of values. It is **zero-indexed**, can hold **mixed types**, and grows or shrinks dynamically — no size is declared.

    let colors = ['red', 'green', 'blue'];
    let empty = [];
    let nums = new Array(1, 2, 3);

    colors[0];        // 'red'
    colors[2] = 'K2'; // change an element
    colors.length;    // 3

**\`Array(3)\` is not \`[3]\`.** \`new Array(3)\` creates an array of length 3 with three empty slots; \`[3]\` creates an array containing the single value 3.

| Method | Effect | Returns |
|---|---|---|
| **push(x)** | Adds x at the **end** | The new **length** |
| **unshift(x)** | Adds x at the **beginning** | The new **length** |
| **pop()** | Removes the **last** element | The **removed element** |
| **shift()** | Removes the **first** element | The **removed element** |
| **indexOf(x)** | Finds the first position of x | The index, or **−1** if absent |

    let seas = ['Black', 'Red'];
    seas.push('Baltic');     // length 3
    seas.unshift('North');   // length 4
    seas.pop();              // 'Baltic'
    seas.shift();            // 'North'
    seas.indexOf('Red');     // 1

## 18. typeof and type checks

\`typeof\` returns a **string** describing the type of a value:

| Expression | Result |
|---|---|
| \`typeof "John"\` | \`"string"\` |
| \`typeof 3.14\` | \`"number"\` |
| \`typeof true\` | \`"boolean"\` |
| \`typeof undefined\` | \`"undefined"\` |
| \`typeof function () {}\` | \`"function"\` |
| \`typeof null\` | \`"object"\` (historical bug) |
| \`typeof [1, 2]\` | \`"object"\` |

Because arrays and null both report \`"object"\`, use **\`Array.isArray(x)\`** for arrays and **\`x === null\`** for null. \`instanceof\` checks whether an object was created by a given constructor: \`[] instanceof Array\` is true.

## 19. Exam traps



- **\`==\` coerces types; \`===\` compares value and type.** \`"5" == 5\` is true; \`"5" === 5\` is false.
- \`typeof null\` is \`"object"\` — a historical bug, not a real object.
- **\`setTimeout(fn, 0)\` does not run immediately**; it runs after the current stack empties.
- \`var\` is function-scoped and hoisted; \`let\`/\`const\` are block-scoped with a temporal dead zone.
- **\`const\` does not make objects immutable**, only the binding.
- Closures capture **variables**, not values; the \`var\` loop prints the final value.
- \`querySelectorAll\` returns a **static** NodeList; \`getElementsByClassName\` returns a **live** collection.
- **\`innerHTML\` can cause XSS**; \`textContent\` is safe for untrusted text.
- \`e.target\` is the clicked element; \`e.currentTarget\` is the element with the listener.
- **\`fetch\` resolves even on 404/500**; check \`res.ok\`.
- **Client-side validation is not security**; the server must validate again.
- JavaScript in the browser is **single-threaded**; async does not mean parallel.
- **Dot notation needs a valid identifier**; keys with spaces need brackets.
- Accessing a **deleted** property returns \`undefined\`; \`delete\` removes the property, not the whole object.
- **\`this\` is decided by the call site**, not by where the function was written.
- **\`Array(3)\` has length 3 with empty slots; \`[3]\` has one element.**
- **\`push\`/\`unshift\` return the new length; \`pop\`/\`shift\` return the removed element.**
- **\`typeof null\` is \`"object"\`** and \`typeof []\` is \`"object"\` — use \`Array.isArray\`.
- Calling a method **without parentheses** returns the function, not its result.
`,
      keyTerms: [
        { term: 'JavaScript', definition: 'A programming language that adds interactivity and dynamic behaviour to web pages.' },
        { term: 'Client-side JavaScript', definition: 'JavaScript executed in the browser, manipulating the page and responding to events.' },
        { term: 'Node.js', definition: 'A server-side JavaScript runtime that can access databases and the file system.' },
        { term: 'let', definition: 'Block-scoped variable that can be reassigned.' },
        { term: 'const', definition: 'Block-scoped variable that cannot be reassigned.' },
        { term: 'Strict equality', definition: 'The === operator, which compares both value and type without coercion.' },
        { term: 'DOM', definition: 'Document Object Model — a tree representation of the HTML document used by JavaScript.' },
        { term: 'getElementById', definition: 'DOM method that selects a single element by its id.' },
        { term: 'querySelector', definition: 'DOM method that returns the first element matching a CSS selector.' },
        { term: 'innerHTML', definition: 'Property that gets or sets the HTML content inside an element.' },
        { term: 'Event', definition: 'An action such as a click or submit that JavaScript can respond to.' },
        { term: 'addEventListener', definition: 'Method that attaches an event handler to an element.' },
        { term: 'Client-side validation', definition: 'Checking form input in the browser before submission; must be backed by server-side validation.' },
        { term: 'Object', definition: 'An unordered collection of key-value pairs; each pair is a property.' },
        { term: 'Method', definition: 'A function stored as a property of an object.' },
        { term: 'this', definition: 'A keyword bound to the object on which a method is called (or the global object/element depending on the call).' },
        { term: 'typeof', definition: 'Operator returning a string such as "string", "number", "object" or "undefined".' },
        { term: 'Array.isArray', definition: 'Reliable check for an array, because typeof [] is "object".' },
      ],
      formulas: [
        { label: 'Select by id', expr: 'document.getElementById("id")' },
        { label: 'Select first match', expr: 'document.querySelector("css")' },
        { label: 'Change content', expr: 'element.innerHTML = "text"' },
        { label: 'Attach event', expr: 'element.addEventListener("click", fn)' },
        { label: 'Strict equality', expr: 'a === b' },
        { label: 'Objects', expr: "let o = { key: 'value' }" },
        { label: 'Bracket access', expr: "o['key with space']" },
        { label: 'Array push', expr: 'arr.push(x)' },
        { label: 'Array length', expr: 'arr.length' },
      ],
      hintsAr: [
        { title: '== ولا ===؟', body: '== بتقارن بعد تحويل النوع (type coercion)، و === بتقارن القيمة والنوع مع بعض. الأفضل دايمًا تستخدم === عشان تتجنب نتائج غريبة زي "5" == 5.' },
        { title: 'الـ DOM', body: 'الـ DOM شجرة تمثل صفحة HTML. JavaScript بتستخدمها عشان تقرأ وتعدل الصفحة. أشهر الطرق: getElementById و querySelector و querySelectorAll.' },
        { title: 'Client-side validation', body: 'التحقق في المتصفح بييدي رد فعل سريع ويقلل الحمل على السيرفر، لكنه مش كافي لوحده لأن المستخدم يقدر يعطّل JavaScript. لازم يبقى معاه تحقق على السيرفر.' },
        { title: 'this في الـ objects', body: 'this بتتحدد حسب طريقة النداء مش مكان التعريف. في method زي person.fullName() بتشير للـ person نفسه؛ ولو ناديت الدالة لوحدها بتشير للـ global object (أو undefined في strict mode).' },
        { title: 'Array(3) مش [3]', body: 'new Array(3) بتعمل array طولها 3 بخانات فاضية، لكن [3] بتعمل array فيها عنصر واحد قيمته 3. وtypeof [] بترجع "object"، فاستخدم Array.isArray عشان تتأكد.' },
      ],
      questions: [
        {
          id: 'web-c4-q1',
          type: 'mcq',
          prompt: 'JavaScript was initially designed to:',
          options: [
            'Style web pages',
            'Interact with elements of web pages and add interactivity',
            'Store data in databases',
            'Define the structure of a page',
          ],
          answer: 1,
          explanation: 'JavaScript adds behaviour and interactivity; HTML gives structure and CSS gives style.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q2',
          type: 'mcq',
          prompt: 'Client-side JavaScript runs:',
          options: [
            'On the web server',
            'In the web browser',
            'In the database engine',
            'In the operating system kernel',
          ],
          answer: 1,
          explanation: 'Client-side code executes in the browser; server-side code runs on the server (for example Node.js).',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q3',
          type: 'mcq',
          prompt: 'Which environment is commonly used for server-side JavaScript?',
          options: ['Apache', 'Node.js', 'MySQL', 'Nginx'],
          answer: 1,
          explanation: 'Node.js is a popular runtime that lets JavaScript run on the server with database and file access.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q4',
          type: 'mcq',
          prompt: 'Which keyword declares a block-scoped variable that cannot be reassigned?',
          options: ['var', 'let', 'const', 'static'],
          answer: 2,
          explanation: 'const is block-scoped and cannot be reassigned after initialisation.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q5',
          type: 'mcq',
          prompt: 'Which operator compares both value and type without coercion?',
          options: ['==', '=', '===', '!='],
          answer: 2,
          explanation: '=== is strict equality: both value and type must match. == performs type coercion.',
          difficulty: 'medium',
          source: 'JS Lecture',
          hintAr: '=== بتقارن القيمة والنوع. == بتعمل تحويل نوع الأول، عشان كده "5" == 5 بتطلع true لكن "5" === 5 بتطلع false.',
        },
        {
          id: 'web-c4-q6',
          type: 'mcq',
          prompt: 'The DOM is best described as:',
          options: [
            'A database of web pages',
            'A tree representation of the HTML document',
            'A CSS framework',
            'A server-side language',
          ],
          answer: 1,
          explanation: 'The Document Object Model represents the page as a tree of nodes that JavaScript can read and modify.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q7',
          type: 'mcq',
          prompt: 'Which method selects a single element by its id?',
          options: ['querySelectorAll()', 'getElementById()', 'getElementsByClassName()', 'createElement()'],
          answer: 1,
          explanation: 'getElementById returns the element whose id matches the argument.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q8',
          type: 'mcq',
          prompt: 'Which method returns the first element matching a CSS selector?',
          options: ['getElementById()', 'querySelector()', 'querySelectorAll()', 'getElementsByTagName()'],
          answer: 1,
          explanation: 'querySelector accepts any CSS selector and returns the first match; querySelectorAll returns all matches.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q9',
          type: 'mcq',
          prompt: 'The statement document.getElementById("demo").innerHTML = "Hello" does what?',
          options: [
            'Creates a new element',
            'Changes the HTML content of the element with id demo',
            'Deletes the element',
            'Reads the value of an input',
          ],
          answer: 1,
          explanation: 'innerHTML sets the markup inside the selected element.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q10',
          type: 'mcq',
          prompt: 'Which method attaches an event handler to an element?',
          options: ['addEventListener()', 'appendChild()', 'setAttribute()', 'createElement()'],
          answer: 0,
          explanation: 'addEventListener registers a function to run when the specified event occurs.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q11',
          type: 'mcq',
          prompt: 'Which event fires when a form is submitted?',
          options: ['click', 'submit', 'change', 'load'],
          answer: 1,
          explanation: 'The submit event occurs when a form is sent, and it can be intercepted for validation.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q12',
          type: 'mcq',
          prompt: 'Why is client-side validation alone insufficient?',
          options: [
            'It is too slow',
            'Users can disable or bypass JavaScript',
            'It cannot check empty fields',
            'It requires a database',
          ],
          answer: 1,
          explanation: 'Because the client is under the user’s control, server-side validation is always required as well.',
          difficulty: 'medium',
          source: 'JS Lecture',
          hintAr: 'التحقق في المتصفح ممكن المستخدم يعطّله أو يتخطاه. عشان كده لازم تحقق على السيرفر كمان — العميل مش موثوق.',
        },
        {
          id: 'web-c4-q13',
          type: 'mcq',
          prompt: 'Which function shows a simple popup message to the user?',
          options: ['console.log()', 'alert()', 'parseInt()', 'JSON.parse()'],
          answer: 1,
          explanation: 'alert() displays a modal dialog with a message; console.log() writes to the developer console.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q14',
          type: 'mcq',
          prompt: 'JSON.stringify() is used to:',
          options: [
            'Convert a JSON string into an object',
            'Convert an object into a JSON string',
            'Validate a form',
            'Select a DOM element',
          ],
          answer: 1,
          explanation: 'JSON.stringify serialises an object to text; JSON.parse does the reverse.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q15',
          type: 'mcq',
          prompt: 'Where should an external script usually be placed so the HTML renders first?',
          options: [
            'Inside the title element',
            'At the end of the body (or with defer)',
            'Inside the head before CSS',
            'Inside a meta tag',
          ],
          answer: 1,
          explanation: 'Placing scripts at the end of the body, or using defer, lets the browser parse the HTML before running the script.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q16',
          type: 'tf',
          prompt: 'JavaScript can modify both the HTML and CSS of a page at runtime.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'JavaScript changes the DOM and inline styles, dynamically updating the interface.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q17',
          type: 'tf',
          prompt: 'The == operator compares value and type without any conversion.',
          options: ['True', 'False'],
          answer: 1,
          explanation: '== performs type coercion. === is the strict comparison of value and type.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q18',
          type: 'tf',
          prompt: 'Server-side validation is unnecessary if client-side validation is implemented.',
          options: ['True', 'False'],
          answer: 1,
          explanation: 'Client-side checks can be bypassed, so server-side validation is always required.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q19',
          type: 'mcq',
          prompt: 'Given `let address = { \'building no\': 3960 };`, how do you read the value?',
          options: ['address.building no', 'address["building no"]', 'address(building no)', 'address->building no'],
          answer: 1,
          explanation: 'A key containing a space is not a valid identifier, so dot notation fails; bracket notation accepts any string key.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q20',
          type: 'mcq',
          prompt: 'After `delete person.age;`, reading `person.age` returns:',
          options: ['0', 'null', 'undefined', 'an error'],
          answer: 2,
          explanation: 'The property is removed from the object; reading a missing property yields undefined, not null.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q21',
          type: 'mcq',
          prompt: 'Inside an object method, the `this` keyword refers to:',
          options: ['the global window object', 'the object that owns the method', 'the function itself', 'undefined always'],
          answer: 1,
          explanation: 'In a method call such as person.fullName(), this is bound to person, the object the method was called on.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q22',
          type: 'mcq',
          prompt: 'What does `typeof null` return?',
          options: ['"null"', '"object"', '"undefined"', '"boolean"'],
          answer: 1,
          explanation: 'typeof null returns "object" because of a historical bug in the first JavaScript implementation; test for null with === null.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q23',
          type: 'mcq',
          prompt: 'What is the difference between `new Array(3)` and `[3]`?',
          options: ['No difference', 'new Array(3) has length 3 with empty slots; [3] has one element', '[3] has length 3', 'new Array(3) creates [3,3,3]'],
          answer: 1,
          explanation: 'A single numeric argument to Array() sets the length; an array literal containing 3 creates one element whose value is 3.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q24',
          type: 'mcq',
          prompt: 'What does `push()` return?',
          options: ['The removed element', 'The new length of the array', 'The first element', 'undefined'],
          answer: 1,
          explanation: 'push adds at the end and returns the new length; pop, by contrast, returns the removed element.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q25',
          type: 'mcq',
          prompt: 'What does `typeof []` return?',
          options: ['"array"', '"object"', '"list"', '"undefined"'],
          answer: 1,
          explanation: 'Arrays are objects in JavaScript, so typeof returns "object"; use Array.isArray([]) to detect an array reliably.',
          difficulty: 'medium',
          source: 'JS Lecture',
        },
        {
          id: 'web-c4-q26',
          type: 'tf',
          prompt: 'A JavaScript array can hold values of different types and grows dynamically.',
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Arrays are not typed and have no fixed size; elements of mixed types can be pushed or assigned at any index.',
          difficulty: 'easy',
          source: 'JS Lecture',
        },
      ],
      flashcards: [
        { id: 'web-c4-f1', front: 'What does JavaScript add to a page?', back: 'Interactivity and dynamic behaviour — validation, maps, charts, live content updates.' },
        { id: 'web-c4-f2', front: 'Client-side vs server-side JS?', back: 'Client-side runs in the browser; server-side runs on a server such as Node.js with database access.' },
        { id: 'web-c4-f3', front: 'let vs const vs var?', back: 'let: block-scoped, reassignable. const: block-scoped, not reassignable. var: function-scoped (avoid).' },
        { id: 'web-c4-f4', front: '== vs ===?', back: '== coerces types; === compares value and type strictly.' },
        { id: 'web-c4-f5', front: 'What is the DOM?', back: 'A tree representation of the HTML document that JavaScript can read and modify.' },
        { id: 'web-c4-f6', front: 'Select one element by id?', back: 'document.getElementById("id").' },
        { id: 'web-c4-f7', front: 'Select the first CSS match?', back: 'document.querySelector("selector").' },
        { id: 'web-c4-f8', front: 'How do you attach an event?', back: 'element.addEventListener("click", handler).' },
        { id: 'web-c4-f9', front: 'Why is server-side validation still needed?', back: 'Client-side checks can be bypassed or disabled by the user.' },
        { id: 'web-c4-f10', front: 'JSON.parse vs JSON.stringify?', back: 'parse turns JSON text into an object; stringify turns an object into JSON text.' },
        { id: 'web-c4-f11', front: 'Dot vs bracket property access?', back: 'Dot needs a valid identifier; brackets accept any string key, including spaces and variable keys.' },
        { id: 'web-c4-f12', front: 'push vs pop?', back: 'push adds at the end and returns the new length; pop removes the last element and returns it.' },
      ],
    },
    {
      id: 'c5',
      number: 5,
      title: 'PHP and Server-Side Scripting',
      subtitle: 'Server-side execution, forms, MySQL, uploads and security',
      summary: `# PHP and Server-Side Scripting

## 1. What PHP is

**PHP** stands for **PHP: Hypertext Preprocessor** (originally *Personal Home Page*). It is a **server-side scripting language** used to build dynamic web pages and web applications.

- PHP code is **embedded in HTML**.
- It is **executed on the server**, and the result (usually HTML) is sent to the browser.
- Common uses: **form handling**, **database interaction** (MySQL), **session management**, **file uploads**, and **APIs**.

The browser never receives the PHP source. It receives only the **output** that the PHP interpreter produced.

## 2. How a PHP page is served

When a user requests a page such as index.php:

1. The browser sends an **HTTP request** to the web server.
2. The server sees the **.php** extension and passes the file to the **PHP interpreter**.
3. PHP executes the script, which may read a database, a file or a session.
4. The interpreter produces **output** (normally HTML, sometimes JSON).
5. The server sends that output back as the HTTP response.
6. The browser renders the HTML, CSS and JavaScript it received.

| Client (browser) | Server (web server + PHP) |
|---|---|
| Sends the HTTP request | Receives the request |
| Receives HTML, CSS and JavaScript | Runs PHP and generates the output |
| **Cannot see the PHP code** | Has full access to scripts, files and the database |

This is the key distinction: **client-side code is downloaded and visible; server-side code stays on the server.**

## 3. PHP vs client-side JavaScript

| PHP (server-side) | JavaScript (client-side) |
|---|---|
| Runs on the **web server** | Runs in the **browser** |
| Source is **hidden** from the user | Source is **visible** in developer tools |
| Can access databases, files and sessions | Cannot access the server filesystem or database directly |
| Generates the page before it is sent | Changes the page after it is loaded |
| Handles login, uploads and storage | Handles clicks, validation and animation |

They work together: JavaScript gives instant feedback in the browser, while PHP performs the trusted work on the server.

## 4. Syntax basics

PHP code lives between an opening and a closing tag, and every statement ends with a **semicolon**.

    <?php
    echo "Hello", " ", "World", "!";
    ?>

- **Variables** start with a dollar sign: $name, $age, $conn. They are case-sensitive.
- **echo** writes output; it can take several comma-separated arguments.
- **Strings** may use single quotes (literal) or double quotes (variables are interpolated).
- **Concatenation** uses the **dot** operator, not +:

    <?php
    $firstName = "John";
    $lastName  = "Doe";
    $fullName  = $firstName . " " . $lastName;
    echo $fullName;   // John Doe
    ?>

- **Comments:** // single line, # single line, /* block */.
- **Arrays** are ordered maps: indexed arrays use numbers, associative arrays use string keys. The superglobals you will meet next are associative arrays.

## 5. Forms and superglobals

A form sends its fields to a PHP script. The method decides where the data travels.

| GET | POST |
|---|---|
| Data is appended to the **URL** | Data travels in the **request body** |
| Visible in the address bar and history | Not shown in the URL |
| Limited length | Suitable for large data and uploads |
| Good for search and filters | Required for passwords and changes |

PHP exposes request data through **superglobals**:

| Superglobal | Contains |
|---|---|
| **$_GET** | Values sent with the GET method |
| **$_POST** | Values sent with the POST method |
| **$_REQUEST** | GET, POST and cookie values combined (avoid for security-critical code) |
| **$_FILES** | Uploaded file information |
| **$_SESSION** | Data stored for one user across requests |
| **$_SERVER** | Server and request metadata |

Validation helpers:

- **isset($x)** — true when the variable exists and is not null.
- **empty($x)** — true for "", "0", 0, null and an unset variable.
- **trim($x)** — removes surrounding whitespace.
- **filter_var($x, FILTER_VALIDATE_EMAIL)** — validates an email address.
- **preg_match($pattern, $x)** — matches a regular expression.
- **htmlspecialchars($x)** — escapes output so it cannot inject HTML.

    <?php
    if ($_SERVER["REQUEST_METHOD"] === "POST") {
      $name = trim($_POST["name"] ?? "");
      if (empty($name)) {
        echo "Name is required";
      } else {
        echo "Hello " . htmlspecialchars($name);
      }
    }
    ?>

**Client-side validation is a convenience; server-side validation is the security boundary.** Anyone can disable JavaScript or send a request with curl, so PHP must validate every field again.

## 6. Connecting to MySQL

PHP talks to MySQL through the **MySQLi** extension (or PDO). The basic flow is: connect, check the connection, run a query, close.

    <?php
    $servername = "localhost";
    $username   = "root";
    $password   = "";
    $dbname     = "shop";

    $conn = mysqli_connect($servername, $username, $password, $dbname);

    if (!$conn) {
      die("Connection failed: " . mysqli_connect_error());
    }

    echo "Connected successfully";
    ?>

- **localhost** means the database is on the same machine.
- **mysqli_connect** returns a connection object, or false on failure.
- **if (!$conn)** means "if the connection is not valid".
- **mysqli_connect_error()** returns the reason for the failure.
- **die()** prints the message and stops the script.

Running a query safely:

    <?php
    $stmt = $conn->prepare("INSERT INTO student (name, age) VALUES (?, ?)");
    $stmt->bind_param("si", $name, $age);
    $stmt->execute();
    $stmt->close();
    $conn->close();
    ?>

A **prepared statement** sends the SQL structure and the data separately, so user input cannot change the query. String concatenation such as "SELECT * FROM users WHERE name = '" . $name . "'" is an open door to **SQL injection**.

## 7. include and require

Both statements copy the contents of another file into the current script. They are used for shared headers, footers, configuration and database connection code.

| Statement | Behaviour on failure |
|---|---|
| **include** | Emits a warning and continues |
| **require** | Emits a fatal error and stops the script |
| **include_once / require_once** | Loads the file only once |

Use **require** for code the page cannot work without (configuration, database connection). Never build an include path directly from user input, or an attacker may load an unintended file.

## 8. File uploads

An upload form needs three things: **method="post"**, **enctype="multipart/form-data"**, and an input of **type="file"**.

    <form action="upload.php" method="post" enctype="multipart/form-data">
      <input type="file" name="file">
      <button type="submit">Upload</button>
    </form>

PHP stores the file in a temporary location and describes it in **$_FILES**:

| Key | Meaning |
|---|---|
| **name** | Original file name supplied by the user |
| **tmp_name** | Temporary path on the server |
| **size** | Size in bytes |
| **type** | Client-supplied MIME type (not trustworthy) |
| **error** | Error code; 0 means success |

    <?php
    $tmp  = $_FILES["file"]["tmp_name"];
    $name = basename($_FILES["file"]["name"]);
    $dest = "uploads/" . $name;

    if (move_uploaded_file($tmp, $dest)) {
      echo "Uploaded";
    } else {
      echo "Upload failed";
    }
    ?>

Rules that exam questions love:

- Use **move_uploaded_file**, not rename or copy.
- Validate **size**, **extension** and real file type on the server.
- Generate a random name; never trust the original name.
- Store uploads **outside the web root** or block script execution in the upload directory.
- The **type** field comes from the client and can be forged.

## 9. Sessions and cookies

HTTP is stateless, so PHP needs a way to recognise the same user across requests.

- **Cookies** are small values stored in the browser and sent back with every request. The user can read and edit them, so never store secrets there.
- **Sessions** store data on the **server**; the browser only holds a session identifier cookie.
- Call **session_start()** before reading or writing **$_SESSION**.
- Logout should clear the session data and destroy the session (**session_destroy()**).

## 10. Security essentials

| Risk | Defence |
|---|---|
| **SQL injection** | Prepared statements with bound parameters |
| **Cross-site scripting (XSS)** | Escape output with htmlspecialchars |
| **Unsafe file upload** | Validate type and size, randomise the name, store outside the web root |
| **Password theft** | Hash with password_hash and verify with password_verify |
| **Session hijacking** | HTTPS, secure cookies, regenerate the session id on login |
| **Information leakage** | Do not display raw errors in production |

**Never trust anything that comes from the browser:** form fields, URLs, cookies, headers and uploaded files are all attacker-controlled.

## 11. Exam traps

- **PHP is server-side**; its source is never sent to the browser.
- **The dot joins strings in PHP**, not +. In JavaScript the dot is property access.
- **= assigns, == compares values, === compares values and types.**
- **$_POST is for POST; $_GET is for GET.** GET data is visible in the URL.
- **include warns; require stops the script.**
- **move_uploaded_file** is the correct function for uploads; rename is not safe for this purpose.
- **A file upload needs enctype="multipart/form-data"**; without it the file never arrives.
- **Prepared statements** are the standard defence against SQL injection.
- **isset is false for null; empty is true for "", "0", 0 and null.**
- **session_start() must run before $_SESSION is used.**
- **Client-side validation is not security**; validate again in PHP.
- **htmlspecialchars is for output**, not for building SQL.
`,
      keyTerms: [
        { term: 'PHP', definition: 'A server-side scripting language embedded in HTML and executed by the web server.' },
        { term: 'Server-side', definition: 'Code that runs on the server; the browser receives only the generated output.' },
        { term: 'Superglobal', definition: 'A built-in PHP array such as $_POST or $_GET that is available in every scope.' },
        { term: '$_POST', definition: 'Associative array holding values submitted with the POST method.' },
        { term: '$_GET', definition: 'Associative array holding values submitted in the URL query string.' },
        { term: '$_FILES', definition: 'Associative array describing uploaded files: name, tmp_name, size, type and error.' },
        { term: 'mysqli_connect', definition: 'Function that opens a connection to a MySQL database.' },
        { term: 'Prepared statement', definition: 'A query template with bound parameters that prevents SQL injection.' },
        { term: 'include / require', definition: 'Statements that insert another file; require stops on failure, include only warns.' },
        { term: 'move_uploaded_file', definition: 'Safe function that moves an uploaded temporary file to its destination.' },
        { term: 'Session', definition: 'Server-side storage for one user, identified by a cookie holding the session id.' },
        { term: 'htmlspecialchars', definition: 'Function that escapes HTML characters before output, preventing XSS.' },
        { term: 'SQL injection', definition: 'An attack that inserts SQL through unvalidated input; prevented by prepared statements.' },
      ],
      formulas: [
        { label: 'Open PHP', expr: '<?php ... ?>' },
        { label: 'Concatenate', expr: '$a . $b' },
        { label: 'Read POST', expr: '$_POST["name"]' },
        { label: 'Connect', expr: 'mysqli_connect($host, $user, $pass, $db)' },
        { label: 'Move upload', expr: 'move_uploaded_file($tmp, $dest)' },
        { label: 'Start session', expr: 'session_start()' },
      ],
      hintsAr: [
        { title: 'PHP على السيرفر', body: 'PHP بتتنفّذ على السيرفر، والمتصفح بيستقبل HTML الناتج بس. عمره ما يشوف كود PHP، وده الفرق الأساسي بينها وبين JavaScript اللي بتتنزّل وتشتغل في المتصفح.' },
        { title: 'النقطة مش الزائد', body: 'في PHP تجميع النصوص بالنقطة: $first . " " . $last. علامة + بتتحول لجمع أرقام، ولو النص مش رقمي ممكن تدّي صفر أو تحذير.' },
        { title: 'SQL Injection', body: 'أي input من المستخدم لازم يتحط في prepared statement مع bind_param. تركيب الاستعلام بالنص مباشرة بيسمح للمهاجم يغيّر الـ WHERE أو يمسح الجدول.' },
      ],
      questions: [
        {
          id: 'web-c5-q1',
          type: 'mcq',
          prompt: 'What does PHP stand for?',
          options: ['Personal Home Page', 'PHP: Hypertext Preprocessor', 'Public Hosting Protocol', 'Private HTML Processor'],
          answer: 1,
          explanation: 'The recursive name is PHP: Hypertext Preprocessor; Personal Home Page was the original name.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q2',
          type: 'mcq',
          prompt: 'Where is PHP code executed?',
          options: ['In the browser', 'On the web server', 'In the database only', 'In the CSS engine'],
          answer: 1,
          explanation: 'The web server passes .php files to the PHP interpreter, which runs on the server and returns the output.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q3',
          type: 'mcq',
          prompt: 'What does the browser receive from a PHP page?',
          options: ['The PHP source code', 'The generated HTML output', 'Only the database password', 'The interpreter binary'],
          answer: 1,
          explanation: 'PHP is executed before the response is sent, so the browser receives the produced HTML (or JSON), never the source.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q4',
          type: 'mcq',
          prompt: 'Which superglobal holds data submitted with the POST method?',
          options: ['$_GET', '$_POST', '$_FILES', '$_SERVER'],
          answer: 1,
          explanation: '$_POST is the associative array of POST fields; $_GET holds URL query values.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q5',
          type: 'mcq',
          prompt: 'Which operator concatenates two strings in PHP?',
          options: ['+', '.', '&', '::'],
          answer: 1,
          explanation: 'PHP uses the dot operator for string concatenation; + performs numeric addition.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q6',
          type: 'mcq',
          prompt: 'Which function opens a MySQL database connection in PHP?',
          options: ['mysql_open()', 'mysqli_connect()', 'db_connect()', 'pdo_open()'],
          answer: 1,
          explanation: 'mysqli_connect(host, user, password, database) returns a connection object or false.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q7',
          type: 'mcq',
          prompt: 'How do you correctly check that a MySQLi connection failed?',
          options: ['if ($conn) { ... }', 'if (!$conn) { ... }', 'if ($conn == true) { ... }', 'if ($conn = false) { ... }'],
          answer: 1,
          explanation: 'A failed connection is false, so !$conn is true; the assignment = in the last option is a bug.',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q8',
          type: 'mcq',
          prompt: 'What happens when a required file is missing with require?',
          options: ['A warning is shown and the script continues', 'The script stops with a fatal error', 'The file is created automatically', 'PHP ignores it'],
          answer: 1,
          explanation: 'require produces a fatal error and stops execution; include only emits a warning and continues.',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q9',
          type: 'mcq',
          prompt: 'Which superglobal contains information about uploaded files?',
          options: ['$_POST', '$_FILES', '$_UPLOAD', '$_GET'],
          answer: 1,
          explanation: '$_FILES holds name, tmp_name, size, type and error for each uploaded file.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q10',
          type: 'mcq',
          prompt: 'Which function moves an uploaded temporary file to its final destination?',
          options: ['rename()', 'copy()', 'move_uploaded_file()', 'file_put_contents()'],
          answer: 2,
          explanation: 'move_uploaded_file is designed for uploads and checks that the source is a valid uploaded file.',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q11',
          type: 'mcq',
          prompt: 'What is the main defence against SQL injection?',
          options: ['Client-side validation', 'Prepared statements with bound parameters', 'Hiding the database name', 'Using GET instead of POST'],
          answer: 1,
          explanation: 'Prepared statements send SQL structure and data separately, so input cannot alter the query.',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q12',
          type: 'mcq',
          prompt: 'Which statement about GET and POST is correct?',
          options: ['GET sends data in the request body', 'POST appends data to the URL', 'GET data is visible in the URL', 'POST cannot be used with forms'],
          answer: 2,
          explanation: 'GET puts parameters in the query string, which is visible; POST sends them in the body.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q13',
          type: 'mcq',
          prompt: 'What does empty($x) return for $x = "0"?',
          options: ['false', 'true', 'null', 'an error'],
          answer: 1,
          explanation: 'empty treats "0", 0, "", null and an unset variable as empty, which is a common source of bugs.',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q14',
          type: 'mcq',
          prompt: 'Which function should escape text before printing it into HTML?',
          options: ['htmlspecialchars()', 'mysqli_connect()', 'move_uploaded_file()', 'session_start()'],
          answer: 0,
          explanation: 'htmlspecialchars converts <, >, & and quotes into entities, preventing HTML/script injection (XSS).',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q15',
          type: 'tf',
          prompt: "PHP source code can be viewed by the user through the browser page source.",
          options: ['True', 'False'],
          answer: 1,
          explanation: 'The server executes PHP and sends only the output; the source remains on the server.',
          difficulty: 'easy',
          source: 'PHP Lecture',
        },
        {
          id: 'web-c5-q16',
          type: 'tf',
          prompt: "A file upload requires the form to use enctype=\"multipart/form-data\".",
          options: ['True', 'False'],
          answer: 0,
          explanation: 'Without multipart encoding the file contents are not transmitted; the form also needs method="post".',
          difficulty: 'medium',
          source: 'PHP Lecture',
        },
      ],
      flashcards: [
        { id: 'web-c5-f1', front: 'What is PHP?', back: 'A server-side scripting language embedded in HTML; the server executes it and sends the output.' },
        { id: 'web-c5-f2', front: 'Where does PHP run?', back: 'On the web server, never in the browser.' },
        { id: 'web-c5-f3', front: 'Which superglobal holds POST data?', back: '$_POST — an associative array of submitted fields.' },
        { id: 'web-c5-f4', front: 'How do you concatenate strings in PHP?', back: 'With the dot operator: $a . $b.' },
        { id: 'web-c5-f5', front: 'How do you connect to MySQL?', back: 'mysqli_connect(host, user, password, database); check the result with if (!$conn).' },
        { id: 'web-c5-f6', front: 'include vs require?', back: 'include warns and continues; require stops with a fatal error.' },
        { id: 'web-c5-f7', front: 'Which superglobal holds uploads?', back: '$_FILES — name, tmp_name, size, type and error.' },
        { id: 'web-c5-f8', front: 'How do you move an uploaded file?', back: 'move_uploaded_file($tmp_name, $destination).' },
        { id: 'web-c5-f9', front: 'How do you prevent SQL injection?', back: 'Use prepared statements with bound parameters, never string concatenation.' },
        { id: 'web-c5-f10', front: 'Client-side vs server-side validation?', back: 'Client-side is a convenience; server-side (PHP) is the real security boundary.' },
      ],
    },
  ],
  resources: [
    { label: 'Web Technology — HTML lectures', file: 'Web/Lectures/lecture 1_ web technology.pdf', kind: 'pdf' },
    { label: 'CSS lecture', file: 'Web/Lectures/Web Development-css.pdf', kind: 'pdf' },
    { label: 'JavaScript lecture', file: 'Web/Lectures/web Programming js_part 1.pdf', kind: 'pdf' },
    { label: 'PHP lecture', file: 'Web/Lectures/web Development PHP.pdf', kind: 'pdf' },
  ],
}
