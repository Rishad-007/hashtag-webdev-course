/* ============================================================
   WebDev Prep — Full Question Bank (~1050 MCQ + ~300 Written)
   ============================================================ */

// ─── Configuration ───────────────────────────────────────────
const CONFIG = {
    mcqPerPage: 20,
    writtenPerLoad: 18,
    topics: [
        "HTML", "CSS", "JavaScript", "Bootstrap",
        "Localhost", "Website Basics"
    ],
    levels: ["Basic", "Intermediate", "Advanced"]
};

const topicColors = {
    "HTML": "html",
    "CSS": "css",
    "JavaScript": "js",
    "Bootstrap": "bootstrap",
    "Localhost": "localhost",
    "Website Basics": "basics"
};

// ─── Memory Hooks ───────────────────────────────────────────
const memoryHooks = {
    "HTML": "Think of HTML as the skeleton — it gives structure to the page.",
    "CSS": "CSS is the skin and clothes — it makes everything look good.",
    "JavaScript": "JS is the brain — it makes the page think and react.",
    "Bootstrap": "Bootstrap is a pre-built wardrobe — fast styling with ready-made components.",
    "Localhost": "Your computer pretending to be a server — practice before going live.",
    "Website Basics": "The foundation knowledge — know the map before the journey."
};

// ─── Topic Question Targets ──────────────────────────────────
const topicTargets = {
    "HTML": { mcq: 230, written: 60 },
    "CSS": { mcq: 240, written: 65 },
    "JavaScript": { mcq: 250, written: 80 },
    "Bootstrap": { mcq: 100, written: 30 },
    "Localhost": { mcq: 80, written: 25 },
    "Website Basics": { mcq: 150, written: 40 }
};

// ─── Topic Concepts (for generated questions) ────────────────
const topicConcepts = {
    "Website Basics": [
        "A domain name maps a human-readable address to an IP address through DNS.",
        "Web hosting stores website files on a server accessible on the internet.",
        "An HTTP request is sent by a browser to ask a server for resources.",
        "HTTPS encrypts traffic between client and server using TLS.",
        "The frontend is the visual part users interact with in the browser.",
        "The backend handles server logic, data processing, and databases.",
        "Responsive design adapts layout to different screen sizes.",
        "SEO improves a website so search engines rank it higher.",
        "Website navigation helps users move between pages efficiently.",
        "Performance optimization reduces load time and improves responsiveness.",
        "A CDN distributes static assets across global servers for faster delivery.",
        "DNS resolves domain names to IP addresses so browsers can load resources.",
        "An SSL certificate enables HTTPS and secures data in transit.",
        "Browser cache stores static files locally to speed up repeat visits.",
        "A URL specifies the address of a resource on the web.",
        "An IP address uniquely identifies a device on a network.",
        "Bandwidth determines how much data can be transferred per second.",
        "Web analytics track visitor behavior and site performance metrics.",
        "A server processes requests and serves responses to clients.",
        "Client-side code runs in the browser rather than on the server.",
        "Server-side code runs on the web server before sending the response.",
        "An API allows different software systems to communicate with each other.",
        "REST is an architectural style for designing networked APIs.",
        "FTP transfers files between a local computer and a remote server.",
        "Version control tracks changes to code over time and enables collaboration.",
        "Git is a distributed version control system widely used in development.",
        "A wireframe is a low-fidelity layout sketch used in early design.",
        "A prototype is an interactive mockup that simulates the final product.",
        "UX design focuses on the overall feel and usability of a product.",
        "UI design focuses on the visual elements and interface layout.",
        "Raster images are pixel-based and lose quality when enlarged.",
        "Vector images use mathematical paths and scale without losing quality.",
        "Web standards are guidelines established by the W3C for consistent development.",
        "The viewport is the visible area of a web page in the browser.",
        "A favicon is a small icon displayed in the browser tab."
    ],
    "Localhost": [
        "Localhost points to the local machine using the IP address 127.0.0.1.",
        "A local server runs web services on your computer for development.",
        "A port number identifies a specific service endpoint on a host.",
        "A virtual host maps custom local domains to project folders.",
        "phpMyAdmin is a web interface for managing MySQL databases.",
        "The hosts file maps hostnames to IP addresses before DNS lookup.",
        "A database import restores SQL data into a local database server.",
        "Debug mode shows detailed error messages for troubleshooting.",
        "Local deployment runs a website on local infrastructure for testing.",
        "Environment config stores settings like DB credentials per environment.",
        "XAMPP is a cross-platform stack with Apache, MySQL, PHP, and Perl.",
        "MAMP provides a local server environment for macOS with Apache and MySQL.",
        "Laragon is a lightweight local dev environment for Windows.",
        "WAMP is a Windows stack with Apache, MySQL, and PHP.",
        "The loopback address 127.0.0.1 always refers to the local machine.",
        "Apache is a widely used open-source web server software.",
        "Nginx is a high-performance web server and reverse proxy.",
        "MySQL is a popular open-source relational database management system.",
        "MariaDB is a community-developed fork of MySQL.",
        "Local SSL enables HTTPS testing in development environments.",
        "Local domain mapping lets you use custom domains for local projects.",
        "Staging is a pre-production environment that mirrors the live server.",
        "A local testing environment lets you safely experiment without affecting live sites."
    ],
    "HTML": [
        "Semantic tags describe content meaning, like header, main, and footer.",
        "The form element collects user input and submits data to a server.",
        "The label tag links text with a form control using the for attribute.",
        "The alt attribute provides alternative text for images and improves accessibility.",
        "The viewport meta tag controls layout scaling on mobile devices.",
        "The anchor tag creates hyperlinks using the href attribute.",
        "Tables are structured with table, thead, tbody, tr, th, and td.",
        "Block elements start on a new line and take full available width.",
        "Inline elements flow within text and take only necessary width.",
        "The doctype declaration tells the browser to use standards mode.",
        "Data attributes store custom data in HTML elements using data-* syntax.",
        "ARIA roles enhance accessibility by describing element purpose.",
        "The canvas element provides a drawing surface for JavaScript graphics.",
        "SVG defines vector graphics using XML markup directly in HTML.",
        "The video element embeds video content with native browser controls.",
        "The audio element embeds sound content with native playback controls.",
        "The picture element enables responsive images with multiple sources.",
        "The srcset attribute provides different image files for different screen sizes.",
        "The figure and figcaption elements pair media with a caption semantically.",
        "The details and summary elements create an expandable disclosure widget.",
        "The dialog element creates a native modal dialog box.",
        "The template element holds HTML fragments not rendered until cloned.",
        "The slot element is used in Web Components for content projection.",
        "Shadow DOM encapsulates DOM and CSS within a custom component.",
        "Custom elements let developers define their own HTML tags.",
        "Web Components combine custom elements, Shadow DOM, and templates.",
        "The contenteditable attribute makes elements editable by the user.",
        "HTML5 introduced many new input types like email, date, and range.",
        "The constraint validation API provides browser-based form validation.",
        "The autocomplete attribute hints the browser to fill form fields.",
        "Microdata adds machine-readable meaning to HTML content.",
        "The iframe sandbox attribute restricts what a framed document can do.",
        "Link prefetch hints the browser to fetch resources in advance.",
        "The History API enables manipulation of the browser session history.",
        "The Drag and Drop API allows elements to be dragged and dropped.",
        "The Geolocation API retrieves the user's geographic position.",
        "Web Storage provides localStorage and sessionStorage for client-side data.",
        "A manifest file enables progressive web app installation.",
        "Service workers act as proxy servers for offline and background functionality.",
        "Web accessibility ensures websites are usable by people with disabilities."
    ],
    "CSS": [
        "A selector targets HTML elements to apply style rules.",
        "Specificity decides which CSS rule wins when multiple rules match.",
        "The box model includes content, padding, border, and margin.",
        "Flexbox provides one-dimensional layout control for alignment and distribution.",
        "CSS Grid provides two-dimensional layout with rows and columns.",
        "Media queries apply styles based on device or viewport conditions.",
        "The position property controls element placement in the layout.",
        "z-index controls stacking order for positioned elements.",
        "Pseudo-classes style elements in specific states like hover or focus.",
        "Transitions animate property changes over a defined duration.",
        "Keyframe animations define multi-step animations using @keyframes.",
        "The transform property applies 2D and 3D transformations to elements.",
        "Custom properties (CSS variables) store reusable values with var().",
        "Container queries style elements based on their container's size.",
        "The @layer rule controls the order of cascade layers.",
        "The :has() selector styles a parent based on its children.",
        "The :is() and :where() selectors group multiple selectors with different specificity.",
        "Subgrid lets grid items inherit grid lines from a parent grid.",
        "The color-mix() function blends two colors together.",
        "The cascade determines which styles apply based on source order and specificity.",
        "Inheritance passes certain property values from parent to child elements.",
        "The !important declaration overrides normal specificity rules.",
        "The calc() function performs mathematical calculations in CSS.",
        "The clamp() function clamps a value between an upper and lower bound.",
        "Logical properties adapt to the writing direction of the document.",
        "The contain property improves performance by isolating element rendering.",
        "The will-change property hints the browser about upcoming changes.",
        "The backdrop-filter applies graphical effects behind an element.",
        "The object-fit property controls how replaced content fits its box.",
        "The aspect-ratio property sets a preferred aspect ratio for elements.",
        "Scroll snap controls scroll container snapping behavior.",
        "The @font-face rule defines custom fonts for use on a page.",
        "Pseudo-elements style specific parts of an element like ::before.",
        "The attr() function retrieves an attribute value for use in CSS.",
        "The @supports rule applies styles only if the browser supports a feature.",
        "CSS counter styles create custom list numbering systems.",
        "The viewport meta tag works alongside CSS for responsive behavior."
    ],
    "Bootstrap": [
        "A Bootstrap container provides responsive fixed-width or fluid layout wrappers.",
        "The Bootstrap grid uses rows and columns based on a 12-column system.",
        "Breakpoints define responsive behavior at specific viewport widths.",
        "Utility classes quickly apply spacing, display, color, and alignment.",
        "The navbar component builds responsive navigation with collapse support.",
        "Cards display grouped content with header, body, and footer sections.",
        "Modals are dialog overlays for focused user interactions.",
        "Carousels cycle through content slides with controls and indicators.",
        "Accordions show collapsible panels in a stacked format.",
        "Form validation classes style valid and invalid form states.",
        "Flex utility classes provide quick flexbox alignment options.",
        "Spacing utilities use m- and p- prefixes for margin and padding.",
        "Display classes control the CSS display property responsively.",
        "Typography classes provide consistent heading, text, and list styling.",
        "Button variants offer pre-styled color schemes for interactive elements.",
        "Alerts provide contextual feedback messages with dismiss option.",
        "Badges display small count or status indicators.",
        "List groups present a series of related content items.",
        "Table classes add responsive and styled table layouts.",
        "The collapse component toggles the visibility of content.",
        "Dropdowns display toggleable overlay menus of links or actions.",
        "Tooltips show small pop-up information on hover or focus.",
        "Popovers provide larger content overlays triggered by user interaction.",
        "The offcanvas component creates sliding side panels.",
        "Responsive images scale automatically with the Bootstrap img-fluid class.",
        "Figures combine images and captions with consistent styling.",
        "Progress bars show task completion status visually.",
        "Spinners indicate loading states in buttons and containers.",
        "Toasts display lightweight notification messages.",
        "Scrollspy automatically updates navigation based on scroll position."
    ],
    "JavaScript": [
        "Variable scope determines where variables are accessible in code.",
        "A function is a reusable block of code that performs a specific task.",
        "An event listener runs callback logic when a DOM event occurs.",
        "DOM manipulation updates page structure, content, or styles dynamically.",
        "Array methods like map, filter, and reduce process list data efficiently.",
        "An object stores key-value pairs for structured data.",
        "JSON is a lightweight text format for data interchange.",
        "Async/await simplifies working with promises for asynchronous code.",
        "Error handling with try/catch prevents runtime failures from crashing the app.",
        "localStorage stores key-value data persistently in the browser.",
        "A closure is a function that retains access to its outer scope.",
        "Prototypal inheritance allows objects to inherit properties from other objects.",
        "The event loop manages execution of synchronous and asynchronous code.",
        "The this keyword refers to the context in which a function is called.",
        "A Promise represents a value that may be available now or in the future.",
        "Generator functions can pause execution and yield multiple values.",
        "The Proxy object enables custom behavior for fundamental operations.",
        "The Reflect API provides methods for interceptable JavaScript operations.",
        "WeakMap holds key-value pairs where keys are objects and are garbage-collectible.",
        "Map is a collection of keyed data items with insertion order.",
        "Set stores unique values of any type.",
        "Symbol creates unique and immutable primitive values.",
        "Hoisting moves variable and function declarations to the top of their scope.",
        "The Temporal Dead Zone is the period before a let or const variable is initialized.",
        "An IIFE is a function that runs immediately after being defined.",
        "ES modules enable importing and exporting code between files.",
        "Currying transforms a function with multiple arguments into nested functions.",
        "Memoization caches function results to avoid redundant computation.",
        "Debouncing limits how often a function runs in rapid succession.",
        "Throttling ensures a function runs at most once in a specified interval.",
        "The spread operator expands iterables into individual elements.",
        "Destructuring unpacks values from arrays or properties from objects.",
        "Template literals allow embedded expressions and multi-line strings.",
        "Arrow functions provide a concise syntax and inherit this from the parent scope.",
        "The class syntax provides a cleaner way to create constructor functions.",
        "let and const are block-scoped while var is function-scoped.",
        "Strict mode catches common coding errors and prevents unsafe actions.",
        "Type coercion is the automatic conversion of values between types.",
        "Truthy and falsy values determine how non-boolean values evaluate in conditions.",
        "The fetch API provides a native way to make HTTP requests.",
        "WebSockets enable full-duplex real-time communication.",
        "MutationObserver watches for changes in the DOM tree.",
        "The call stack tracks function execution in a last-in-first-out order.",
        "Microtasks execute before macrotasks in the event loop.",
        "Optional chaining (?.) safely accesses deeply nested properties."
    ]
};

// ─── Curated MCQs ────────────────────────────────────────────
const curatedMcqs = [
    // ── HTML ──
    { topic: "HTML", level: "Basic", question: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<nav>"], answerIndex: 1, explanation: "The anchor tag <a> creates hyperlinks using the href attribute." },
    { topic: "HTML", level: "Basic", question: "What does the <img> alt attribute provide?", options: ["Image border", "Alternative text for accessibility", "Image height", "Image filename"], answerIndex: 1, explanation: "The alt attribute provides fallback text for screen readers and when images don't load." },
    { topic: "HTML", level: "Basic", question: "Which element is the standard character encoding declaration in HTML5?", options: ["<meta charset='UTF-8'>", "<encoding>UTF-8</encoding>", "<meta http-equiv='Content-Type'>", "<charset>UTF-8</charset>"], answerIndex: 0, explanation: "HTML5 uses <meta charset='UTF-8'> inside the <head> to declare character encoding." },
    { topic: "HTML", level: "Intermediate", question: "What is the semantic difference between <strong> and <b>?", options: ["No difference", "<strong> implies importance, <b> is visual only", "<b> implies importance, <strong> is visual", "Both are deprecated"], answerIndex: 1, explanation: "strong conveys semantic importance, while b is purely presentational." },
    { topic: "HTML", level: "Intermediate", question: "Which HTML5 element provides a container for navigation links?", options: ["<menu>", "<nav>", "<section>", "<aside>"], answerIndex: 1, explanation: "The <nav> element is the semantic container for navigation links." },
    { topic: "HTML", level: "Basic", question: "Which tag defines a table row?", options: ["<tr>", "<td>", "<th>", "<table>"], answerIndex: 0, explanation: "A table row is defined with the <tr> tag." },
    { topic: "HTML", level: "Intermediate", question: "What is the purpose of the data-* attribute in HTML?", options: ["To store custom data in elements", "To set the element's data source", "To link external data files", "To enable data compression"], answerIndex: 0, explanation: "data-* attributes store custom data that can be accessed via JavaScript." },
    { topic: "HTML", level: "Advanced", question: "What does the Shadow DOM provide in web development?", options: ["DOM and style encapsulation", "Faster page loading", "Server-side rendering", "Database integration"], answerIndex: 0, explanation: "Shadow DOM encapsulates DOM structure and CSS styles within a custom component, preventing conflicts." },
    { topic: "HTML", level: "Advanced", question: "How does the <picture> element improve responsive images?", options: ["By providing multiple image sources for different conditions", "By compressing images automatically", "By adding image filters", "By lazy-loading images"], answerIndex: 0, explanation: "The <picture> element lets you define multiple <source> elements for different screen sizes, formats, or resolutions." },
    { topic: "HTML", level: "Basic", question: "Which HTML attribute specifies that an input field must be filled out before submitting a form?", options: ["validate", "required", "mandatory", "must"], answerIndex: 1, explanation: "The required attribute prevents form submission until the field is filled." },
    { topic: "HTML", level: "Intermediate", question: "What does <meta name='viewport' content='width=device-width, initial-scale=1.0'> do?", options: ["Sets the page width to match the device width", "Enables zoom on desktop", "Sets the page height", "Disables mobile layout"], answerIndex: 0, explanation: "It makes the page width match the device width for responsive rendering on mobile." },
    { topic: "HTML", level: "Advanced", question: "What is the purpose of the sandbox attribute on an <iframe>?", options: ["Adds visual sandbox styling", "Restricts what the iframe content can do", "Increases security by encrypting content", "Sandboxes the parent page"], answerIndex: 1, explanation: "The sandbox attribute applies extra restrictions to the iframe content, like preventing form submission or script execution." },
    { topic: "HTML", level: "Intermediate", question: "Which tag is used for a multiline text input in a form?", options: ["<input type='text'>", "<textarea>", "<multiline>", "<textbox>"], answerIndex: 1, explanation: "<textarea> creates a multiline text input field." },
    { topic: "HTML", level: "Advanced", question: "What are Web Components primarily composed of?", options: ["Custom elements, Shadow DOM, and HTML templates", "jQuery and Bootstrap", "React components and JSX", "CSS modules and SASS"], answerIndex: 0, explanation: "Web Components use three technologies: custom elements, Shadow DOM, and HTML templates." },
    { topic: "HTML", level: "Intermediate", question: "What does the <details> element create?", options: ["A dropdown menu", "An expandable disclosure widget", "A detailed description", "A sidebar panel"], answerIndex: 1, explanation: "<details> creates a disclosure widget that can be toggled open/closed, typically paired with <summary>." },
    { topic: "HTML", level: "Advanced", question: "How does the History API allow navigation control?", options: ["By manipulating the browser session history with pushState and replaceState", "By storing page data in cookies", "By creating new browser tabs", "By redirecting with location.href"], answerIndex: 0, explanation: "The History API lets you add, replace, and respond to history entries without triggering a full page reload." },
    { topic: "HTML", level: "Advanced", question: "What is the function of a service worker?", options: ["To run JavaScript on the server", "To act as a proxy between the browser and network", "To style web pages", "To manage databases"], answerIndex: 1, explanation: "A service worker sits between the browser and network, enabling offline support and background sync." },
    { topic: "HTML", level: "Basic", question: "Which input type creates a checkbox?", options: ["<input type='radio'>", "<input type='checkbox'>", "<input type='toggle'>", "<input type='option'>"], answerIndex: 1, explanation: "The checkbox input type creates a toggleable checkbox that can be checked or unchecked." },
    { topic: "HTML", level: "Intermediate", question: "What value does <input type='email'> provide?", options: ["Email formatting options", "Built-in email validation", "Email delivery", "Email storage"], answerIndex: 1, explanation: "The email input type provides built-in browser validation for email address format." },
    { topic: "HTML", level: "Advanced", question: "What is the difference between localStorage and sessionStorage?", options: ["localStorage persists until cleared; sessionStorage clears on tab close", "sessionStorage persists forever; localStorage clears on refresh", "localStorage is server-side; sessionStorage is client-side", "No difference"], answerIndex: 0, explanation: "localStorage data has no expiration, while sessionStorage is cleared when the page session ends." },
    { topic: "HTML", level: "Basic", question: "Which tag is used to define an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answerIndex: 1, explanation: "The <ul> tag defines an unordered (bulleted) list." },
    { topic: "HTML", level: "Intermediate", question: "What ARIA role should be added to a navigation element for accessibility?", options: ["aria-role='navigation'", "role='navigation'", "nav-role='true'", "aria-navigation='true'"], answerIndex: 1, explanation: "The role='navigation' attribute informs assistive technologies that this is a navigation landmark." },
    { topic: "HTML", level: "Advanced", question: "How do custom elements extend HTML?", options: ["By defining new HTML tags with custom behavior using JavaScript", "By creating new CSS selectors", "By modifying browser source code", "By adding server-side templates"], answerIndex: 0, explanation: "Custom elements allow developers to define their own HTML tags with encapsulated behavior using the customElements API." },
    { topic: "HTML", level: "Advanced", question: "What does contenteditable='true' do?", options: ["Makes element content editable by the user", "Sets content to auto-save", "Enables content translation", "Allows content embedding"], answerIndex: 0, explanation: "When contenteditable is true, the element becomes editable directly in the browser." },
    { topic: "HTML", level: "Intermediate", question: "Which tag wraps a self-contained content piece like a blog post?", options: ["<section>", "<article>", "<div>", "<content>"], answerIndex: 1, explanation: "<article> represents a self-contained composition that could be independently distributed." },
    { topic: "HTML", level: "Advanced", question: "What is a key benefit of using the <template> element?", options: ["It renders content immediately", "It holds HTML fragments that aren't rendered until cloned", "It templates CSS styles", "It creates server-side templates"], answerIndex: 1, explanation: "The <template> element stores HTML fragments that are not rendered in the page until activated by JavaScript." },
    { topic: "HTML", level: "Intermediate", question: "Which attribute enables autocomplete hints in form fields?", options: ["auto-fill", "autocomplete", "suggestions", "predict"], answerIndex: 1, explanation: "The autocomplete attribute hints the browser to automatically fill form fields based on user data." },
    { topic: "HTML", level: "Advanced", question: "What is the role of the <slot> element in Web Components?", options: ["It schedules tasks", "It provides content projection points in a component", "It creates blank spaces in layout", "It defines component timing"], answerIndex: 1, explanation: "The slot element provides content projection, allowing you to inject content into specific parts of a Web Component." },
    { topic: "HTML", level: "Basic", question: "Which tag defines the document title shown in the browser tab?", options: ["<meta>", "<title>", "<head>", "<caption>"], answerIndex: 1, explanation: "The <title> element defines the page title displayed in the browser tab or window title bar." },
    { topic: "HTML", level: "Intermediate", question: "What does the <figure> element typically contain?", options: ["Only images", "Media content with an optional <figcaption>", "Form inputs", "Footer content"], answerIndex: 1, explanation: "<figure> wraps media like images or illustrations and is often paired with <figcaption> for a caption." },

    // ── CSS ──
    { topic: "CSS", level: "Basic", question: "Which CSS property controls text size?", options: ["font-style", "font-size", "text-size", "size"], answerIndex: 1, explanation: "The font-size property sets the size of the text." },
    { topic: "CSS", level: "Basic", question: "What does the z-index property control?", options: ["Element size", "Stacking order of elements", "Zoom level", "Z-axis rotation"], answerIndex: 1, explanation: "z-index determines the stacking order of positioned elements along the z-axis." },
    { topic: "CSS", level: "Intermediate", question: "In Flexbox, which property allows a flex item to shrink?", options: ["flex-grow", "flex-shrink", "flex-basis", "align-items"], answerIndex: 1, explanation: "flex-shrink controls how a flex item reduces when space is limited." },
    { topic: "CSS", level: "Advanced", question: "What does CSS Grid's repeat(auto-fit, minmax(200px, 1fr)) achieve?", options: ["Fixed 200px columns", "Responsive columns that wrap and fill space", "Adds spacing between items", "Aligns items to center"], answerIndex: 1, explanation: "auto-fit and minmax create responsive columns that expand or wrap based on available space." },
    { topic: "CSS", level: "Intermediate", question: "Which selector has the highest specificity?", options: [".class", "#id", "element", "*"], answerIndex: 1, explanation: "ID selectors (#id) have higher specificity than class selectors and element selectors." },
    { topic: "CSS", level: "Advanced", question: "What is the main benefit of CSS custom properties (variables)?", options: ["They compile to shorter code", "They can be updated dynamically with JavaScript", "They replace all CSS values", "They improve database performance"], answerIndex: 1, explanation: "CSS custom properties can be changed at runtime via JavaScript or media queries, enabling dynamic theming." },
    { topic: "CSS", level: "Basic", question: "Which property controls spacing between lines of text?", options: ["text-spacing", "line-spacing", "letter-spacing", "line-height"], answerIndex: 3, explanation: "line-height controls the vertical spacing between lines of text." },
    { topic: "CSS", level: "Intermediate", question: "What does position: relative do?", options: ["Positions element relative to viewport", "Positions element relative to its normal position", "Removes element from flow", "Fixes element during scroll"], answerIndex: 1, explanation: "relative moves an element relative to where it would normally be, while keeping it in the document flow." },
    { topic: "CSS", level: "Advanced", question: "What is the purpose of CSS Container Queries?", options: ["Queries the viewport size", "Styles elements based on their container's size", "Queries the database", "Groups CSS rules together"], answerIndex: 1, explanation: "Container queries allow elements to respond to their container's size rather than the viewport." },
    { topic: "CSS", level: "Advanced", question: "How does the @layer rule affect CSS?", options: ["Creates visual layers", "Controls the order of cascade layers", "Adds depth to elements", "Creates animation layers"], answerIndex: 1, explanation: "@layer allows you to define explicit cascade layers to control style precedence." },
    { topic: "CSS", level: "Advanced", question: "What does the :has() selector do?", options: ["Checks if an element has a specific class", "Styles a parent element based on its children", "Checks if a property exists", "Checks for attribute presence"], answerIndex: 1, explanation: ":has() selects elements that contain a specific child or descendant, enabling parent styling." },
    { topic: "CSS", level: "Advanced", question: "How do :is() and :where() differ in specificity?", options: [":is() takes the highest specificity of its args; :where() has zero specificity", ":is() has zero specificity; :where() takes the highest", "They are identical", "Both have zero specificity"], answerIndex: 0, explanation: ":is() takes the specificity of the most specific argument, while :where() always has zero specificity." },
    { topic: "CSS", level: "Intermediate", question: "Which property creates space inside an element between content and border?", options: ["margin", "padding", "gap", "spacing"], answerIndex: 1, explanation: "Padding creates space between the content and the border inside an element." },
    { topic: "CSS", level: "Basic", question: "How do you apply multiple classes to an element?", options: ["Separate with commas", "Separate with spaces in the class attribute", "Use nested elements", "Use the + selector"], answerIndex: 1, explanation: "Multiple classes are added by separating them with spaces: class='class1 class2'." },
    { topic: "CSS", level: "Intermediate", question: "What is the box model order from inside out?", options: ["Margin > Border > Padding > Content", "Content > Padding > Border > Margin", "Padding > Content > Border > Margin", "Content > Margin > Border > Padding"], answerIndex: 1, explanation: "The box model goes: content, then padding, then border, then margin (outside)." },
    { topic: "CSS", level: "Advanced", question: "What does contain: layout style paint do?", options: ["Improves performance by isolating the element's rendering", "Adds visual containment", "Prevents overflow", "Creates a new stacking context"], answerIndex: 0, explanation: "The contain property tells the browser which parts of rendering to isolate, improving performance." },
    { topic: "CSS", level: "Intermediate", question: "Which pseudo-class selects elements when hovered?", options: [":active", ":hover", ":focus", ":visited"], answerIndex: 1, explanation: ":hover applies styles when the user hovers over an element with a pointing device." },
    { topic: "CSS", level: "Advanced", question: "What does backdrop-filter do?", options: ["Filters the background behind an element", "Filters the element itself", "Adds a background image", "Creates a backdrop for modals"], answerIndex: 0, explanation: "backdrop-filter applies graphical effects like blur to the area behind the element." },
    { topic: "CSS", level: "Basic", question: "Which property changes the background color?", options: ["color", "background-color", "bg-color", "fill"], answerIndex: 1, explanation: "background-color sets the background color of an element." },
    { topic: "CSS", level: "Intermediate", question: "What is the purpose of the calc() function?", options: ["Calculates browser version", "Performs mathematical calculations in CSS values", "Calculates element priority", "Calculates specificity"], answerIndex: 1, explanation: "calc() lets you perform arithmetic to determine CSS values, like width: calc(100% - 40px)." },
    { topic: "CSS", level: "Advanced", question: "How does the clamp() function work?", options: ["Clamps an element to a grid", "Clamps a value between a minimum and maximum", "Clamps content to prevent overflow", "Clamps animation duration"], answerIndex: 1, explanation: "clamp(MIN, VAL, MAX) restricts a value to be between a defined minimum and maximum." },
    { topic: "CSS", level: "Advanced", question: "What are logical properties in CSS?", options: ["Boolean property values", "Properties that adapt to the writing direction", "Mathematical CSS functions", "Properties with logical operators"], answerIndex: 1, explanation: "Logical properties like margin-inline-start adapt to the writing mode and direction of the document." },
    { topic: "CSS", level: "Intermediate", question: "What does object-fit: cover do?", options: ["Shows entire image with letterboxing", "Covers element while maintaining aspect ratio, cropping excess", "Stretches image to fit", "Repeats the image"], answerIndex: 1, explanation: "cover scales the image to fill the container while maintaining aspect ratio, cropping the overflow." },
    { topic: "CSS", level: "Advanced", question: "What is a key benefit of subgrid?", options: ["Creates sub-navigation", "Lets nested grid items align with the parent grid tracks", "Creates sub-layers", "Divides grid into smaller grids"], answerIndex: 1, explanation: "Subgrid allows grid items to inherit grid track sizes from their parent grid for alignment." },
    { topic: "CSS", level: "Basic", question: "Which CSS property makes text bold?", options: ["font-weight", "font-style", "text-decoration", "font-bold"], answerIndex: 0, explanation: "font-weight controls the thickness of text; higher values like 700 make text bold." },
    { topic: "CSS", level: "Intermediate", question: "What does the transition property do?", options: ["Creates keyframe animations", "Smoothly animates property changes over time", "Transitions between pages", "Changes element display type"], answerIndex: 1, explanation: "transition defines how CSS property changes are animated over a specified duration." },
    { topic: "CSS", level: "Advanced", question: "What is the purpose of will-change property?", options: ["Changes element state", "Hints the browser about upcoming style changes for optimization", "Prevents style changes", "Logs style changes"], answerIndex: 1, explanation: "will-change tells the browser what properties will change, allowing it to optimize rendering ahead of time." },
    { topic: "CSS", level: "Intermediate", question: "Which at-rule imports external stylesheets?", options: ["@import", "@use", "@require", "@include"], answerIndex: 0, explanation: "@import url('styles.css') imports styles from another stylesheet." },
    { topic: "CSS", level: "Advanced", question: "What does the scroll-snap property do?", options: ["Takes screenshots", "Controls scroll container snap behavior for aligned scrolling", "Snaps elements to grid", "Disables scrolling"], answerIndex: 1, explanation: "scroll-snap controls scroll snapping behavior, making scroll positions align to specified points." },

    // ── JavaScript ──
    { topic: "JavaScript", level: "Basic", question: "How do you write a single-line comment in JavaScript?", options: ["<!-- comment -->", "// comment", "# comment", "/* comment */"], answerIndex: 1, explanation: "JavaScript uses // for single-line comments." },
    { topic: "JavaScript", level: "Basic", question: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "unshift()", "shift()"], answerIndex: 0, explanation: "push() adds one or more elements to the end of an array and returns the new length." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the === operator check?", options: ["Checks value only", "Checks value and type", "Assigns value", "Compares references"], answerIndex: 1, explanation: "=== (strict equality) checks both value and type without type coercion." },
    { topic: "JavaScript", level: "Advanced", question: "What will console.log(typeof null) output?", options: ["null", "undefined", "object", "boolean"], answerIndex: 2, explanation: "typeof null returns 'object' due to a historical bug in JavaScript that cannot be fixed for backward compatibility." },
    { topic: "JavaScript", level: "Advanced", question: "What is a closure in JavaScript?", options: ["A way to close a browser tab", "A function that retains access to its outer scope", "A closed block of code", "A loop construct"], answerIndex: 1, explanation: "A closure is created when a function maintains access to variables from its outer (enclosing) scope." },
    { topic: "JavaScript", level: "Basic", question: "Which method converts a JSON string to a JavaScript object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.objectify()"], answerIndex: 1, explanation: "JSON.parse() parses a JSON string and converts it to a JavaScript object." },
    { topic: "JavaScript", level: "Intermediate", question: "What does querySelector() return?", options: ["All matching elements", "The first matching element", "Elements by class only", "Elements by tag only"], answerIndex: 1, explanation: "querySelector() returns the first element that matches the specified CSS selector." },
    { topic: "JavaScript", level: "Advanced", question: "How does the event loop handle async callbacks?", options: ["Executes them immediately", "Queues them and processes after the call stack is empty", "Pauses execution", "Ignores async code"], answerIndex: 1, explanation: "The event loop continuously checks if the call stack is empty, then processes pending callback queues (microtasks then macrotasks)." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the map() array method return?", options: ["Original array modified", "A new array with transformed elements", "A boolean", "The array length"], answerIndex: 1, explanation: "map() creates a new array populated with the results of calling a callback on every element." },
    { topic: "JavaScript", level: "Advanced", question: "What is the Temporal Dead Zone (TDZ)?", options: ["A time-travel debugging feature", "The period before a let/const variable is initialized where it cannot be accessed", "A deprecated JavaScript feature", "Zone where variables are undefined"], answerIndex: 1, explanation: "TDZ starts at the beginning of the scope and ends when the variable is declared. Accessing it throws ReferenceError." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the bind() method do?", options: ["Binds an event to an element", "Creates a new function with a fixed this context", "Binds two variables together", "Connects to a server"], answerIndex: 1, explanation: "bind() creates a new function where 'this' is permanently set to the provided value." },
    { topic: "JavaScript", level: "Advanced", question: "What is the difference between microtasks and macrotasks?", options: ["No difference", "Microtasks execute before macrotasks in the event loop", "Macrotasks execute before microtasks", "They execute in parallel"], answerIndex: 1, explanation: "Microtasks (Promise callbacks) execute before macrotasks (setTimeout, DOM events) in the event loop." },
    { topic: "JavaScript", level: "Advanced", question: "How does debouncing improve performance?", options: ["By running a function repeatedly", "By delaying execution until a pause in calls", "By making code run faster", "By caching all results"], answerIndex: 1, explanation: "Debouncing ensures a function runs only after a specified quiet period, preventing excess calls." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the spread operator (...) do?", options: ["Splits an array into individual elements", "Spreads properties across multiple lines", "Creates a copy with references", "Concatenates strings"], answerIndex: 0, explanation: "The spread operator expands iterables like arrays into their individual elements." },
    { topic: "JavaScript", level: "Basic", question: "How do you declare a constant in JavaScript?", options: ["let", "const", "var", "constant"], answerIndex: 1, explanation: "const declares a constant that cannot be reassigned (though objects can still be mutated)." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the filter() array method return?", options: ["A boolean", "A new array with elements that pass the test", "The first matching element", "The array length"], answerIndex: 1, explanation: "filter() creates a new array with all elements that pass the callback's test condition." },
    { topic: "JavaScript", level: "Advanced", question: "What does this refer to in an arrow function?", options: ["The window object", "The value of this from the enclosing lexical scope", "The function itself", "undefined"], answerIndex: 1, explanation: "Arrow functions don't have their own 'this'; they inherit it from the enclosing lexical scope." },
    { topic: "JavaScript", level: "Basic", question: "Which method removes the last element from an array?", options: ["push()", "pop()", "shift()", "splice()"], answerIndex: 1, explanation: "pop() removes the last element from an array and returns that element." },
    { topic: "JavaScript", level: "Advanced", question: "What is the difference between Map and WeakMap?", options: ["No difference", "WeakMap keys must be objects and are garbage-collectible", "Map is faster than WeakMap", "WeakMap stores only strings"], answerIndex: 1, explanation: "WeakMap holds only object keys that can be garbage-collected when no other references exist, preventing memory leaks." },
    { topic: "JavaScript", level: "Intermediate", question: "What does async/await simplify compared to Promises?", options: ["Makes synchronous code faster", "Provides cleaner syntax for working with Promises", "Replaces all callback functions", "Eliminates errors"], answerIndex: 1, explanation: "async/await is syntactic sugar over Promises, making asynchronous code read like synchronous code." },
    { topic: "JavaScript", level: "Advanced", question: "What is prototypal inheritance?", options: ["Inheritance through CSS prototypes", "Objects inheriting properties from other objects via the prototype chain", "Class-based inheritance from Java", "Inheritance of function prototypes only"], answerIndex: 1, explanation: "JavaScript objects inherit from other objects through the prototype chain." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the reduce() method do?", options: ["Reduces array size", "Reduces array to a single value by accumulating results", "Reduces execution time", "Reduces memory usage"], answerIndex: 1, explanation: "reduce() executes a reducer function on each element, resulting in a single accumulated output." },
    { topic: "JavaScript", level: "Advanced", question: "What does hoisting mean in JavaScript?", options: ["Lifting heavy objects", "Moving declarations to the top of their scope before execution", "Hosting web servers", "Raising exceptions"], answerIndex: 1, explanation: "Hoisting moves variable and function declarations to the top of their containing scope during compilation." },
    { topic: "JavaScript", level: "Basic", question: "What is the result of 2 + '2' in JavaScript?", options: ["4", "'22'", "NaN", "Error"], answerIndex: 1, explanation: "When a number and string are added with +, JavaScript coerces the number to a string and concatenates." },
    { topic: "JavaScript", level: "Intermediate", question: "What does localStorage store data as?", options: ["Objects", "Strings", "Arrays", "XML"], answerIndex: 1, explanation: "localStorage stores all data as strings. Objects must be serialized with JSON.stringify()." },
    { topic: "JavaScript", level: "Advanced", question: "What is the purpose of the Proxy object?", options: ["Creates proxy servers", "Enables custom behavior for fundamental operations like property access", "Proxies network requests", "Creates placeholder objects"], answerIndex: 1, explanation: "Proxy allows you to define custom behavior for operations like property lookup, assignment, and function invocation." },
    { topic: "JavaScript", level: "Advanced", question: "How does throttling differ from debouncing?", options: ["Throttling ensures execution at most once per interval; debouncing waits for a pause", "No difference", "Throttling waits for a pause; debouncing limits to once per interval", "Both are identical"], answerIndex: 0, explanation: "Throttling guarantees execution at regular intervals, while debouncing waits for a quiet period." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the fetch() function return?", options: ["A Promise that resolves to a Response object", "The response body directly", "An XMLHttpRequest object", "undefined"], answerIndex: 0, explanation: "fetch() returns a Promise that resolves to a Response object representing the server's response." },
    { topic: "JavaScript", level: "Advanced", question: "What is an IIFE used for?", options: ["Creating immediate infinite loops", "Creating a private scope to avoid variable pollution", "Importing modules", "Exporting functions"], answerIndex: 1, explanation: "An IIFE (Immediately Invoked Function Expression) creates a new scope to avoid polluting the global namespace." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the forEach() array method return?", options: ["A new array", "undefined", "The original array", "A boolean"], answerIndex: 1, explanation: "forEach() iterates over array elements but returns undefined. For transformation, use map()." },
    { topic: "JavaScript", level: "Advanced", question: "How does optional chaining (?.) work?", options: ["Chains multiple methods", "Safely accesses nested properties without throwing if intermediate is null/undefined", "Creates optional parameters", "Chains promise resolves"], answerIndex: 1, explanation: "?. short-circuits and returns undefined if the reference before it is null or undefined." },
    { topic: "JavaScript", level: "Basic", question: "Which method selects an element by its ID?", options: ["getElementByClass()", "getElementById()", "querySelectorAll()", "getElementsByTagName()"], answerIndex: 1, explanation: "document.getElementById('id') returns the element with the matching ID attribute." },
    { topic: "JavaScript", level: "Advanced", question: "What is currying in JavaScript?", options: ["A cooking technique", "Transforming a function with multiple arguments into nested single-argument functions", "Caching results", "Looping through arrays"], answerIndex: 1, explanation: "Currying converts f(a, b, c) into f(a)(b)(c), creating a chain of unary functions." },
    { topic: "JavaScript", level: "Intermediate", question: "What does the Set object guarantee?", options: ["Sorted order", "Unique values", "Key-value pairs", "Immutable data"], answerIndex: 1, explanation: "Set stores unique values of any type, automatically removing duplicates." },
    { topic: "JavaScript", level: "Advanced", question: "What does Promise.all() do?", options: ["Resolves when all promises settle", "Resolves when all promises resolve, rejects if any reject", "Runs promises sequentially", "Picks the fastest promise"], answerIndex: 1, explanation: "Promise.all() waits for all promises to resolve, or rejects immediately if any promise rejects." },
    { topic: "JavaScript", level: "Basic", question: "How do you create a function in JavaScript?", options: ["function = myFunc() {}", "function myFunc() {}", "create myFunc() {}", "def myFunc() {}"], answerIndex: 1, explanation: "Functions are declared with the 'function' keyword followed by the name and parameters." },
    { topic: "JavaScript", level: "Intermediate", question: "What does addEventListener() do?", options: ["Adds a CSS class", "Attaches an event handler to an element", "Adds an element to the DOM", "Monitors server events"], answerIndex: 1, explanation: "addEventListener() attaches an event handler to an element without overwriting existing handlers." },
    { topic: "JavaScript", level: "Advanced", question: "What is memoization?", options: ["Creating written notes in code", "Caching function results to avoid repeated computation", "Memorizing code syntax", "Optimizing memory allocation"], answerIndex: 1, explanation: "Memoization stores the results of expensive function calls and returns the cached result when the same inputs occur." },
    { topic: "JavaScript", level: "Advanced", question: "What does the Reflect API provide?", options: ["A mirroring tool for debugging", "Methods for interceptable JavaScript operations", "A reflection library for animations", "An API for responsive design"], answerIndex: 1, explanation: "Reflect provides methods that correspond to internal JavaScript operations, often used with Proxy." },

    // ── Bootstrap ──
    { topic: "Bootstrap", level: "Basic", question: "Which class creates a fixed-width responsive container?", options: [".container-fluid", ".container", ".container-fixed", ".wrapper"], answerIndex: 1, explanation: ".container provides a responsive fixed-width container that changes width at breakpoints." },
    { topic: "Bootstrap", level: "Intermediate", question: "What is the Bootstrap grid based on?", options: ["8 columns", "12 columns", "16 columns", "10 columns"], answerIndex: 1, explanation: "Bootstrap uses a 12-column grid system, allowing flexible column combinations." },
    { topic: "Bootstrap", level: "Basic", question: "Which class adds a card component in Bootstrap?", options: [".panel", ".card", ".box", ".widget"], answerIndex: 1, explanation: ".card is the Bootstrap class for a flexible content container." },
    { topic: "Bootstrap", level: "Intermediate", question: "What does col-md-6 mean?", options: ["6 columns on mobile", "6 columns on medium screens and above", "6 columns on all screens", "Medium-sized column with 6px padding"], answerIndex: 1, explanation: "col-md-6 takes 6 of 12 columns (50% width) on medium screens and above." },
    { topic: "Bootstrap", level: "Advanced", question: "How do you create a responsive navbar that collapses on mobile?", options: ["Use .navbar with .navbar-expand-lg and a toggler", "Use .nav-collapse class", "Use a list with .responsive-nav", "Use JavaScript only"], answerIndex: 0, explanation: "Bootstrap's navbar with the expand class and a toggler button provides responsive collapse behavior." },
    { topic: "Bootstrap", level: "Basic", question: "Which class creates a primary button in Bootstrap?", options: [".btn-main", ".btn-primary", ".btn-basic", ".btn-default"], answerIndex: 1, explanation: ".btn-primary styles a button with the theme's primary color." },
    { topic: "Bootstrap", level: "Intermediate", question: "What does the class mt-3 do?", options: ["Margin top of 3 units", "Margin bottom of 3 units", "Margin all sides of 3 units", "Margin text 3px"], answerIndex: 0, explanation: "mt-3 applies margin-top using Bootstrap's spacing scale (1rem by default)." },
    { topic: "Bootstrap", level: "Advanced", question: "How does the Bootstrap modal work?", options: ["It's always visible", "It shows/hides content using classes and JavaScript", "It creates a new browser window", "It redirects to another page"], answerIndex: 1, explanation: "Bootstrap modals are toggled via data attributes or JavaScript, adding/removing show classes." },
    { topic: "Bootstrap", level: "Intermediate", question: "Which class makes an image responsive?", options: [".img-fluid", ".responsive-img", ".img-rwd", ".img-responsive"], answerIndex: 0, explanation: ".img-fluid applies max-width: 100% and height: auto for responsive images." },
    { topic: "Bootstrap", level: "Advanced", question: "What is the purpose of the data-bs-toggle attribute?", options: ["Toggles dark mode", "Triggers Bootstrap JavaScript components", "Toggles visibility", "Changes data type"], answerIndex: 1, explanation: "data-bs-toggle initializes and controls Bootstrap components like modals, dropdowns, and tooltips." },
    { topic: "Bootstrap", level: "Basic", question: "Which class creates a well-styled table?", options: [".table", ".grid", ".tabular", ".list"], answerIndex: 0, explanation: "The .table class adds Bootstrap's table styling with horizontal dividers." },
    { topic: "Bootstrap", level: "Intermediate", question: "What do Bootstrap breakpoints define?", options: ["Break times between animations", "Responsive thresholds at specific viewport widths", "Column break behavior", "Line break positions"], answerIndex: 1, explanation: "Breakpoints (sm, md, lg, xl, xxl) define when responsive layouts change behavior." },
    { topic: "Bootstrap", level: "Advanced", question: "What does the offcanvas component provide?", options: ["A canvas drawing area", "A sliding side panel", "An off-screen animation", "A hidden element"], answerIndex: 1, explanation: "Offcanvas creates a sliding sidebar panel that can appear from any edge of the viewport." },
    { topic: "Bootstrap", level: "Intermediate", question: "Which class creates a badge with rounded pill shape?", options: [".badge", ".badge-pill", ".rounded-badge", ".pill"], answerIndex: 1, explanation: ".badge-pill creates a badge with fully rounded corners (pill shape)." },
    { topic: "Bootstrap", level: "Advanced", question: "How does Bootstrap form validation work?", options: ["Uses PHP validation", "Checks validity via CSS pseudo-classes :valid and :invalid", "Requires jQuery", "Validates on server only"], answerIndex: 1, explanation: "Bootstrap styles form validation states using CSS :valid/:invalid pseudo-classes triggered by browser validation." },

    // ── Localhost ──
    { topic: "Localhost", level: "Basic", question: "What IP address does localhost typically use?", options: ["192.168.0.1", "127.0.0.1", "10.0.0.1", "0.0.0.0"], answerIndex: 1, explanation: "localhost maps to the loopback address 127.0.0.1, referring to the local machine." },
    { topic: "Localhost", level: "Intermediate", question: "What is XAMPP used for?", options: ["Designing graphics", "Creating a local web server environment", "Editing HTML", "Managing databases remotely"], answerIndex: 1, explanation: "XAMPP packages Apache, MySQL, PHP, and Perl for local development." },
    { topic: "Localhost", level: "Basic", question: "What does a port number identify?", options: ["A specific service on a host", "A physical port on a computer", "A file type", "A network cable"], answerIndex: 0, explanation: "A port number identifies a specific service or process running on a networked host." },
    { topic: "Localhost", level: "Advanced", question: "What is the purpose of the hosts file?", options: ["To host websites", "To map hostnames to IP addresses before DNS lookup", "To store user accounts", "To cache DNS queries"], answerIndex: 1, explanation: "The hosts file locally maps domain names to IP addresses, overriding DNS resolution." },
    { topic: "Localhost", level: "Intermediate", question: "What is phpMyAdmin?", options: ["A PHP code editor", "A web-based MySQL database management tool", "A PHP framework", "A CMS platform"], answerIndex: 1, explanation: "phpMyAdmin provides a web interface for managing MySQL databases without using the command line." },
    { topic: "Localhost", level: "Advanced", question: "Why should debug mode be disabled in production?", options: ["It makes the site slower", "It can expose sensitive information and security vulnerabilities", "It stops the server from running", "It deletes database records"], answerIndex: 1, explanation: "Debug mode displays detailed error messages that can leak sensitive information about your application." },

    // ── Website Basics ──
    { topic: "Website Basics", level: "Basic", question: "What does DNS stand for?", options: ["Domain Network System", "Domain Name System", "Digital Network Service", "Data Network Server"], answerIndex: 1, explanation: "DNS translates human-readable domain names into IP addresses." },
    { topic: "Website Basics", level: "Intermediate", question: "What is the difference between raster and vector images?", options: ["No difference", "Raster is pixel-based; vector uses mathematical paths", "Raster is for print; vector is for web", "Raster is smaller; vector is larger"], answerIndex: 1, explanation: "Raster images (JPEG, PNG) consist of pixels, while vector images (SVG) use mathematical paths." },
    { topic: "Website Basics", level: "Basic", question: "Which protocol ensures encrypted data transfer between browser and server?", options: ["HTTP", "HTTPS", "FTP", "SMTP"], answerIndex: 1, explanation: "HTTPS uses TLS/SSL encryption to secure data in transit between client and server." },
    { topic: "Website Basics", level: "Intermediate", question: "What is the main purpose of a CDN?", options: ["Store database backups", "Distribute content across global servers for faster delivery", "Compress images", "Manage domain registrations"], answerIndex: 1, explanation: "A CDN caches content on geographically distributed servers to reduce latency." },
    { topic: "Website Basics", level: "Advanced", question: "What does a 301 status code indicate?", options: ["OK", "Permanent redirect", "Not found", "Server error"], answerIndex: 1, explanation: "301 Moved Permanently indicates the resource has been permanently moved to a new URL." },
    { topic: "Website Basics", level: "Advanced", question: "What is the difference between client-side and server-side rendering?", options: ["No difference", "CSR renders in browser using JS; SSR renders HTML on the server", "CSR is faster than SSR always", "SSR only works with PHP"], answerIndex: 1, explanation: "CSR builds pages in the browser with JavaScript, while SSR generates full HTML on the server." },
    { topic: "Website Basics", level: "Basic", question: "Which tool is used to transfer files to a web server?", options: ["Browser", "FTP client", "Text editor", "Database manager"], answerIndex: 1, explanation: "An FTP client like FileZilla transfers files between a local computer and a web server." },
    { topic: "Website Basics", level: "Intermediate", question: "What is the purpose of version control?", options: ["To control which version of software to use", "To track code changes and enable collaboration", "To limit access to files", "To create backups only"], answerIndex: 1, explanation: "Version control tracks every change to files, enabling rollback, branching, and team collaboration." }
];

// ─── Curated Written Q&A ─────────────────────────────────────
const curatedWrittenQa = [
    { topic: "Website Basics", question: "What is the difference between frontend and backend development?", answer: "Frontend development focuses on the visual parts users interact with in the browser (HTML, CSS, JavaScript). Backend development handles server logic, database operations, and API endpoints using languages like PHP, Python, or Node.js." },
    { topic: "Website Basics", question: "What is responsive web design and why is it important?", answer: "Responsive web design uses fluid layouts, flexible images, and media queries to adapt a website to different screen sizes. It's important because users access websites on various devices from phones to desktops." },
    { topic: "Website Basics", question: "Explain the purpose of SEO in web development.", answer: "SEO (Search Engine Optimization) improves a website's visibility in search engine results. It involves optimizing content, meta tags, headings, image alt text, page speed, and mobile-friendliness." },
    { topic: "Website Basics", question: "What is the difference between HTTP and HTTPS?", answer: "HTTP sends data in plain text, making it vulnerable to interception. HTTPS encrypts data using TLS/SSL, ensuring that information like passwords and credit card details remain private during transmission." },
    { topic: "Website Basics", question: "What are web standards and who defines them?", answer: "Web standards are guidelines and specifications for building websites consistently. The World Wide Web Consortium (W3C) defines these standards to ensure cross-browser compatibility and accessibility." },
    { topic: "Website Basics", question: "Explain the concept of a domain name and how DNS works.", answer: "A domain name is a human-readable address (like google.com). DNS converts it to the corresponding IP address so browsers can load the website. Think of DNS as the phone book of the internet." },
    { topic: "Website Basics", question: "What is the difference between a static and a dynamic website?", answer: "A static website serves fixed HTML files that look the same for every visitor. A dynamic website generates content on the fly using server-side code and databases, allowing personalized or interactive experiences." },
    { topic: "Website Basics", question: "What tools and software are commonly needed for web design?", answer: "Common tools include a code editor like VS Code, a browser like Chrome for testing, design tools like Figma or Adobe XD, version control with Git, and sometimes a local server like XAMPP or Laragon." },
    { topic: "Website Basics", question: "Explain the role of a CDN in web performance.", answer: "A Content Delivery Network (CDN) distributes static assets like images, CSS, and JavaScript across multiple servers worldwide. When a user visits a site, the CDN serves content from the nearest server, reducing load times." },
    { topic: "Website Basics", question: "What is the importance of website accessibility?", answer: "Web accessibility ensures that people with disabilities can perceive, understand, and interact with websites. It includes proper semantic HTML, ARIA labels, keyboard navigation, screen reader support, and sufficient color contrast." },
    { topic: "Website Basics", question: "How do web browsers render a webpage?", answer: "Browsers parse HTML to build the DOM tree, parse CSS to build the CSSOM tree, combine them into a render tree, compute layout (position and size), and finally paint pixels to the screen." },
    { topic: "Website Basics", question: "What is the difference between UX and UI design?", answer: "UX (User Experience) design focuses on the overall feel, usability, and journey of a product. UI (User Interface) design focuses on the visual elements, typography, colors, and interactive components users see and touch." },
    { topic: "Website Basics", question: "What are web cookies and how are they used?", answer: "Cookies are small text files stored in the browser by websites. They're used for session management (login state), personalization (preferences), and tracking (analytics). They have size limits and can be controlled by users." },
    { topic: "Website Basics", question: "Explain the concept of 'mobile-first' design.", answer: "Mobile-first design starts with styling for the smallest screen first, then progressively adds more complex layouts for larger screens using media queries. This ensures optimal performance and usability on mobile devices." },
    { topic: "Website Basics", question: "What is the purpose of a sitemap?", answer: "A sitemap lists all pages of a website to help search engines discover and index content efficiently. It also aids users in navigation by providing an overview of the site structure." },
    { topic: "Localhost", question: "What is localhost and why is it used in development?", answer: "Localhost (127.0.0.1) refers to the local computer. Developers run a web server on localhost to test websites before deploying to a live server. It provides a safe, isolated environment for development." },
    { topic: "Localhost", question: "Explain the purpose of a local server stack like XAMPP.", answer: "XAMPP bundles Apache (web server), MySQL (database), PHP, and Perl into a single package. It lets developers run a full server environment on their local machine for testing dynamic websites and applications." },
    { topic: "Localhost", question: "What is the hosts file and how do you use it?", answer: "The hosts file is a system file that maps domain names to IP addresses locally. Developers use it to test websites with custom domains before DNS propagation, overriding real DNS resolution." },
    { topic: "Localhost", question: "What is the difference between local development and staging environments?", answer: "Local development runs on a developer's machine for active coding and testing. Staging is a pre-production environment that closely mirrors the live server, used for final testing before deployment." },
    { topic: "Localhost", question: "What is phpMyAdmin and what features does it provide?", answer: "phpMyAdmin is a web-based tool for managing MySQL databases. It lets you create databases, run SQL queries, import/export data, manage users, and inspect table structures through a graphical interface." },
    { topic: "Localhost", question: "How do port numbers work in local development?", answer: "Port numbers identify specific services on a machine. For example, HTTP uses port 80, MySQL uses 3306, and development servers often use 3000 or 8080. Multiple services run on different ports simultaneously." },
    { topic: "Localhost", question: "What is the purpose of environment configuration in development?", answer: "Environment configuration stores settings like database credentials, API keys, and debug flags separately for each environment (dev, staging, production). This prevents accidental changes and maintains security." },
    { topic: "HTML", question: "What is the difference between div, section, and article elements?", answer: "Div is a generic container with no semantic meaning. Section groups related thematic content. Article contains self-contained content that could be independently distributed, like a blog post or news story." },
    { topic: "HTML", question: "How do you create an HTML form with validation?", answer: "Use the form element with input fields, labels, and a submit button. Add attributes like required, minlength, pattern, and type='email' for built-in validation. Pair with CSS :valid/:invalid for visual feedback." },
    { topic: "HTML", question: "Explain the purpose of semantic HTML and give examples.", answer: "Semantic HTML uses meaningful tags that describe their content. Examples include header, nav, main, article, section, aside, and footer. It improves accessibility, SEO, and code readability." },
    { topic: "HTML", question: "What is the difference between block and inline elements?", answer: "Block elements (div, p, h1) start on a new line and take full available width. Inline elements (span, a, strong) flow within text and only take necessary width. This affects layout and styling behavior." },
    { topic: "HTML", question: "How do you embed a video in HTML5?", answer: "Use the video element with the src attribute, plus controls for playback. Example: <video src='video.mp4' controls width='640'></video>. Multiple source elements can provide different formats." },
    { topic: "HTML", question: "What is the purpose of the doctype declaration?", answer: "The doctype declaration (<!DOCTYPE html>) tells the browser to render the page in standards mode rather than quirks mode, ensuring consistent CSS and rendering behavior across browsers." },
    { topic: "HTML", question: "Explain how the picture element works for responsive images.", answer: "The picture element wraps multiple source elements with media attributes and an img fallback. The browser selects the best source based on screen size, resolution, or format support." },
    { topic: "HTML", question: "What are data attributes and how are they used?", answer: "Data attributes (data-*) store custom information in HTML elements. JavaScript accesses them via element.dataset. They're useful for storing metadata without using non-standard attributes." },
    { topic: "HTML", question: "What is the difference between localStorage and sessionStorage?", answer: "localStorage persists data even after closing the browser until explicitly cleared. sessionStorage clears data when the tab or browser is closed. Both store data as strings and have a 5-10MB limit." },
    { topic: "HTML", question: "How does the HTML5 constraint validation API work?", answer: "It provides browser-based form validation using attributes like required, min, max, pattern, and type. The checkValidity() and reportValidity() methods allow JavaScript-driven validation." },
    { topic: "HTML", question: "What is the Shadow DOM and why is it useful?", answer: "Shadow DOM is a browser technology that encapsulates DOM structure, styles, and behavior within a custom element. It prevents style conflicts and DOM manipulation from outside the component." },
    { topic: "HTML", question: "Explain how custom elements work in HTML.", answer: "Custom elements let you define new HTML tags using JavaScript classes. You register them with customElements.define(), extend HTMLElement, and use lifecycle callbacks like connectedCallback." },
    { topic: "HTML", question: "What is the role of ARIA in web accessibility?", answer: "ARIA (Accessible Rich Internet Applications) provides attributes that enhance accessibility for dynamic content. Roles like role='button', states like aria-expanded, and properties like aria-label help screen readers." },
    { topic: "HTML", question: "How does the iframe sandbox attribute improve security?", answer: "The sandbox attribute restricts what embedded content can do: no forms, no scripts, no popups, no navigation. You selectively enable capabilities with values like allow-scripts or allow-forms." },
    { topic: "HTML", question: "What is the History API and when would you use it?", answer: "The History API (pushState, replaceState, popstate) lets you manipulate the browser's session history. It's essential for single-page applications to update the URL without triggering a full page reload." },
    { topic: "HTML", question: "What is a service worker and what can it do?", answer: "A service worker is a JavaScript file that runs in the background, separate from the webpage. It can intercept network requests, cache assets for offline use, handle push notifications, and enable background sync." },
    { topic: "HTML", question: "Explain the purpose of the template element.", answer: "The template element stores HTML fragments that are not rendered in the page. JavaScript can clone and insert the template content into the DOM. It's used for efficient client-side rendering of repeated structures." },
    { topic: "HTML", question: "How do you make an element editable by the user?", answer: "Set the contenteditable attribute to 'true' on any element. This makes the element's content directly editable in the browser, useful for rich text editors and inline editing." },
    { topic: "CSS", question: "Explain the CSS box model.", answer: "The box model consists of four layers from inside out: content (actual content area), padding (space between content and border), border (edge around padding), margin (space outside the border). Understanding this is essential for layout." },
    { topic: "CSS", question: "What is the difference between flexbox and CSS Grid?", answer: "Flexbox is one-dimensional, handling either rows or columns. CSS Grid is two-dimensional, handling rows and columns simultaneously. Use Flexbox for simpler linear layouts and Grid for complex page structures." },
    { topic: "CSS", question: "How does CSS specificity work?", answer: "Specificity determines which rule applies when multiple rules target the same element. Inline styles have highest priority, then IDs, then classes/attributes, then elements. !important overrides all normal rules." },
    { topic: "CSS", question: "Explain the difference between relative, absolute, and fixed positioning.", answer: "Relative moves an element from its normal position. Absolute positions relative to the nearest positioned ancestor. Fixed positions relative to the viewport, staying in place during scrolling." },
    { topic: "CSS", question: "What are media queries and how do you use them?", answer: "Media queries apply CSS rules conditionally based on device characteristics like width, orientation, or resolution. Example: @media (max-width: 768px) { ... } targets screens smaller than 768px." },
    { topic: "CSS", question: "What are CSS custom properties and what advantages do they offer?", answer: "CSS custom properties (--variable) store reusable values. They can be updated dynamically via JavaScript, inherited through the DOM tree, and changed within media queries, enabling powerful theming." },
    { topic: "CSS", question: "Explain the cascade in CSS.", answer: "The cascade determines which styles apply when conflicts arise. Factors include importance (!important), specificity (ID > class > element), source order (later rules override earlier ones), and inheritance." },
    { topic: "CSS", question: "What is the difference between em and rem units?", answer: "em units are relative to the font-size of the parent element, causing compounding. rem units are relative to the root (html) element's font-size, providing more predictable sizing across components." },
    { topic: "CSS", question: "How do CSS animations work?", answer: "CSS animations use @keyframes to define animation stages, and the animation property to control duration, timing, delay, iteration, and direction. Example: animation: slideIn 0.5s ease forwards." },
    { topic: "CSS", question: "What is the purpose of z-index and when does it work?", answer: "z-index controls the stacking order of positioned elements. It only works on elements with a position value other than static. Higher values appear above lower values within the same stacking context." },
    { topic: "CSS", question: "Explain how container queries differ from media queries.", answer: "Media queries respond to viewport size. Container queries respond to the size of a parent container. This allows components to adapt based on their available space regardless of the viewport." },
    { topic: "CSS", question: "What is the :has() selector and why is it significant?", answer: ":has() selects a parent element if it contains a specific child. Example: .card:has(img) targets cards that contain images. It's significant because it enables parent-based styling." },
    { topic: "CSS", question: "How does the calc() function help in responsive layouts?", answer: "calc() performs arithmetic in CSS values, mixing units like percentages and pixels. Example: width: calc(100% - 40px) creates a full-width element with 20px padding on each side." },
    { topic: "CSS", question: "What are CSS pseudo-elements and how are they used?", answer: "Pseudo-elements (::before, ::after) style specific parts of an element. They create virtual elements for decorative content, icons, or styling accents without adding extra HTML." },
    { topic: "CSS", question: "Explain the purpose of the @layer rule.", answer: "@layer defines explicit cascade layers with controlled precedence. Styles in earlier layers are overridden by later layers, regardless of specificity. This helps organize CSS in large projects." },
    { topic: "CSS", question: "How does object-fit work and what values does it support?", answer: "object-fit controls how replaced content (like images) fits its box. Values: fill (stretch), contain (fit entirely), cover (fill while cropping), none (original size), scale-down (smallest version)." },
    { topic: "CSS", question: "What is the purpose of the will-change property?", answer: "will-change hints the browser about which properties will change, allowing it to optimize rendering. Example: will-change: transform, opacity creates a new layer for smooth animations." },
    { topic: "CSS", question: "How does the cascade layer ordering work in practice?", answer: "Cascade layers are ordered by declaration order. Unlayered styles override layered styles. Within each layer, specificity and source order still apply. This provides structured precedence." },
    { topic: "JavaScript", question: "What is the difference between let, const, and var?", answer: "var is function-scoped and can be redeclared. let is block-scoped and cannot be redeclared. const is block-scoped and cannot be reassigned. let and const were introduced in ES6 and are preferred." },
    { topic: "JavaScript", question: "Explain how the event loop works in JavaScript.", answer: "The event loop continuously checks the call stack. When the stack is empty, it processes pending microtasks (Promise callbacks, MutationObserver), then macrotasks (setTimeout, DOM events). This enables non-blocking async execution." },
    { topic: "JavaScript", question: "What is a closure and give a practical example.", answer: "A closure is a function that retains access to variables from its outer scope even after the outer function has returned. Example: a counter function that returns an increment function maintaining private count state." },
    { topic: "JavaScript", question: "What is the difference between == and ===?", answer: "== performs type coercion before comparing values (e.g., 5 == '5' is true). === compares both value and type without coercion (5 === '5' is false). Always use === to avoid unexpected bugs." },
    { topic: "JavaScript", question: "How do Promises work and what states do they have?", answer: "A Promise represents an eventual value. It has three states: pending (initial), fulfilled (resolved successfully), and rejected (failed). .then() handles fulfillment, .catch() handles rejection." },
    { topic: "JavaScript", question: "Explain the concept of hoisting.", answer: "Hoisting moves declarations to the top of their scope during compilation. Function declarations are fully hoisted (usable before definition). var is hoisted but initialized as undefined. let/const are in the temporal dead zone." },
    { topic: "JavaScript", question: "What is the difference between map() and forEach()?", answer: "Both iterate over arrays. forEach() executes a callback for each element and returns undefined. map() creates and returns a new array with transformed elements." },
    { topic: "JavaScript", question: "How does prototypal inheritance work?", answer: "Each object has a prototype link to its parent object. When accessing a property, JavaScript looks up the prototype chain until found. Objects can inherit methods and properties from other objects." },
    { topic: "JavaScript", question: "What is the Temporal Dead Zone?", answer: "The TDZ is the period between entering a block scope and the actual declaration of a let or const variable. Accessing the variable during this period throws a ReferenceError." },
    { topic: "JavaScript", question: "Explain how this binding works in different contexts.", answer: "In regular functions, this depends on how the function is called (global, object method, event handler). Arrow functions inherit this from the parent scope. bind(), call(), and apply() explicitly set this." },
    { topic: "JavaScript", question: "What is the difference between debouncing and throttling?", answer: "Debouncing delays execution until after a pause in calls (good for search input). Throttling ensures execution at most once per interval (good for scroll events). Both optimize high-frequency events." },
    { topic: "JavaScript", question: "How does async/await work under the hood?", answer: "async/await is syntactic sugar over Promises. An async function returns a Promise. The await keyword pauses execution until a Promise resolves, then resumes. It makes async code read like synchronous code." },
    { topic: "JavaScript", question: "What is currying and why would you use it?", answer: "Currying transforms a function taking multiple arguments into a chain of functions each taking one argument. It enables partial application and creates more reusable, composable functions." },
    { topic: "JavaScript", question: "Explain the concept of memoization.", answer: "Memoization caches the result of a function based on its arguments. When the same arguments occur again, the cached result is returned instead of recomputing. This optimizes expensive function calls." },
    { topic: "JavaScript", question: "What is the difference between Map and WeakMap?", answer: "Both hold key-value pairs. Map accepts any key type and prevents garbage collection of keys. WeakMap accepts only object keys and allows garbage collection when no other references exist, preventing memory leaks." },
    { topic: "JavaScript", question: "How does the fetch API compare to XMLHttpRequest?", answer: "fetch is promise-based, cleaner, and built into modern browsers. XMLHttpRequest is older, callback-based, and more verbose. fetch provides simpler syntax for GET/POST requests and works with Service Workers." },
    { topic: "JavaScript", question: "What are generator functions and how do they work?", answer: "Generator functions (function*) can pause execution using yield and resume later. They return a Generator object that can be iterated with next(). Useful for lazy evaluation and infinite sequences." },
    { topic: "JavaScript", question: "Explain how Array.reduce() works.", answer: "reduce() processes each array element with a callback, accumulating a single result. The callback receives the accumulator and current value. Example: summing numbers with arr.reduce((sum, n) => sum + n, 0)." },
    { topic: "JavaScript", question: "What is the difference between synchronous and asynchronous code?", answer: "Synchronous code executes line by line, blocking until each operation completes. Asynchronous code initiates operations and continues running, handling results later via callbacks, Promises, or async/await." },
    { topic: "JavaScript", question: "What is the purpose of the spread operator?", answer: "The spread operator (...) expands iterables (arrays, strings, objects) into individual elements. Usages include copying arrays, merging objects, passing array elements as function arguments, and converting NodeLists." },
    { topic: "JavaScript", question: "How does optional chaining improve code safety?", answer: "Optional chaining (?.) safely accesses nested properties. If any intermediate value is null or undefined, it short-circuits and returns undefined instead of throwing an error." },
    { topic: "JavaScript", question: "What is an IIFE and when would you use it?", answer: "An IIFE (Immediately Invoked Function Expression) runs as soon as it's defined. It creates a private scope, which was historically used for module patterns and avoiding global variable pollution." },
    { topic: "JavaScript", question: "Explain the difference between slice() and splice().", answer: "slice() returns a shallow copy of a portion of an array without modifying the original. splice() changes the original array by removing, replacing, or adding elements at a specified index." },
    { topic: "JavaScript", question: "What are Set and what makes them useful?", answer: "Set stores unique values of any type. It automatically removes duplicates, provides O(1) lookup with has(), and maintains insertion order. Useful for deduplication and fast membership checks." },
    { topic: "JavaScript", question: "How does Promise.all() differ from Promise.allSettled()?", answer: "Promise.all() rejects immediately if any promise rejects. Promise.allSettled() waits for all promises to settle (resolve or reject) and returns their results. allSettled is safer when you need all results." },
    { topic: "JavaScript", question: "What is the call stack and how does it relate to the event loop?", answer: "The call stack tracks function execution in LIFO order. The event loop waits for the call stack to be empty before processing callbacks from the task queues, enabling non-blocking execution." },
    { topic: "JavaScript", question: "Explain the concept of type coercion.", answer: "Type coercion automatically converts values between types in JavaScript. Examples: '5' - 2 = 3 (string to number), 5 + '5' = '55' (number to string). It can cause subtle bugs." },
    { topic: "JavaScript", question: "What is the difference between null and undefined?", answer: "undefined means a variable has been declared but not assigned a value. null is an intentional assignment representing 'no value'. typeof null returns 'object' (a historical bug), while typeof undefined returns 'undefined'." },
    { topic: "JavaScript", question: "How do arrow functions differ from regular functions?", answer: "Arrow functions have shorter syntax, don't have their own this (inherit from parent scope), cannot be used as constructors, don't have arguments object, and cannot be used as methods." },
    { topic: "JavaScript", question: "What is the module pattern in JavaScript?", answer: "The module pattern encapsulates private data and exposes only a public API. ES6 modules use export and import keywords. Each module has its own scope, preventing global namespace pollution." },
    { topic: "JavaScript", question: "What are template literals and what features do they provide?", answer: "Template literals use backticks and support embedded expressions with ${}, multiline strings, and tagged templates. They make string interpolation and complex string construction more readable." },
    { topic: "JavaScript", question: "What is strict mode and how do you enable it?", answer: "Strict mode ('use strict') catches common coding mistakes, prevents use of undeclared variables, disables problematic features, and throws more exceptions. It makes JavaScript code safer and more optimized." },
    { topic: "JavaScript", question: "Explain how event delegation works.", answer: "Event delegation attaches a single event listener to a parent element instead of multiple listeners to children. It uses event bubbling to catch events from child elements, improving performance and handling dynamic elements." },
    { topic: "Bootstrap", question: "How does the Bootstrap 12-column grid system work?", answer: "The grid uses rows (.row) containing columns (.col-*). Columns sum to 12 per row. Breakpoints (sm, md, lg, xl, xxl) define when columns stack or align. Utilities enable responsive column ordering." },
    { topic: "Bootstrap", question: "What are Bootstrap utility classes and why are they useful?", answer: "Utility classes apply a single CSS property quickly. Examples: mt-3 (margin-top), text-center, d-flex, p-4. They reduce custom CSS, speed up development, and maintain consistency across projects." },
    { topic: "Bootstrap", question: "How do you create a responsive navbar in Bootstrap?", answer: "Use nav element with .navbar, .navbar-expand-lg for responsive breakpoint, and a button with .navbar-toggler. The collapse plugin hides/shows the nav links on smaller screens." },
    { topic: "Bootstrap", question: "What is the purpose of Bootstrap's modal component?", answer: "Modals create overlay dialogs for focused interaction. They're triggered by buttons or links, contain custom content, support sizes, can prevent background interaction, and include animation." },
    { topic: "Bootstrap", question: "How does form validation work in Bootstrap?", answer: "Bootstrap styles valid/invalid states using :valid and :255 pseudo-classes. Add .was-validated to the form after submission. Use is-valid/is-invalid classes on individual fields for custom validation." },
    { topic: "Bootstrap", question: "What are Bootstrap breakpoints and how are they used?", answer: "Breakpoints are predefined viewport widths (576px sm, 768px md, 992px lg, 1200px xl, 1400px xxl). They control responsive behavior through grid classes, utilities, and media queries." },
    { topic: "Localhost", question: "How do you set up a local development environment for web development?", answer: "Install a local server stack like XAMPP or Laragon, place project files in the server's document root (htdocs), start Apache and MySQL services, then access the site via localhost in the browser." },
    { topic: "Localhost", question: "What is the purpose of virtual hosts in local development?", answer: "Virtual hosts let you run multiple websites on a single local server with different domain names. Each project gets its own domain (like project1.local) without needing separate server instances." },
    { topic: "Localhost", question: "How do you set up a local SSL certificate for HTTPS testing?", answer: "Use tools like mkcert to generate locally-trusted SSL certificates. Install the local CA, generate certificates for your domains, and configure your local server to use them for HTTPS." },
    { topic: "Localhost", question: "What is the difference between Apache and Nginx for local development?", answer: "Apache uses a per-directory .htaccess configuration and process-based handling. Nginx uses a centralized config and event-driven architecture. Both can serve local sites, but they handle requests differently." }
];

// ─── Helper: Normalize ───────────────────────────────────────
function normalize(str) {
    return str.toLowerCase().replace(/\s+/g, " ").replace(/[^a-z0-9\s]/g, "").trim();
}

function shuffle(arr, seed) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = seed !== undefined ? (i + seed) % (i + 1) : Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ─── MCQ Generation ──────────────────────────────────────────
const questionTemplates = [
    "Which statement correctly describes {term}?",
    "What is the best definition of {term}?",
    "Which option best explains the concept of {term}?",
    "How would you describe {term} in web development?",
    "What does the term {term} refer to?",
    "Which of the following is true about {term}?",
    "Select the correct description of {term}.",
    "What is the primary purpose of {term}?"
];

const writtenTemplates = [
    "Explain the concept of {term}.",
    "What is {term} and why is it important?",
    "Describe how {term} works in practice.",
    "What role does {term} play in web development?"
];

const levelCycle = ["Basic", "Intermediate", "Advanced"];

function generateConceptMcqs(topic, concepts) {
    const results = [];
    const target = topicTargets[topic].mcq;
    const curatedCount = curatedMcqs.filter(m => m.topic === topic).length;
    const need = Math.max(0, target - curatedCount);
    if (need === 0) return results;

    let idCounter = 0;
    for (let i = 0; i < need; i++) {
        const ci = i % concepts.length;
        const conceptText = concepts[ci];
        const termMatch = conceptText.match(/^[A-Z][^,]+/);
        const term = termMatch ? termMatch[0].trim() : conceptText.split(" ").slice(0, 3).join(" ");
        const level = levelCycle[i % levelCycle.length];
        const template = questionTemplates[i % questionTemplates.length];
        const question = template.replace("{term}", term);

        const wrongIndices = [];
        for (let w = 0; w < 3; w++) {
            wrongIndices.push((ci + 1 + w) % concepts.length);
        }
        const wrongAnswers = wrongIndices.map(idx => {
            const t = concepts[idx];
            const m = t.match(/^[A-Z][^,]+/);
            const short = m ? m[0].trim() : t.split(" ").slice(0, 3).join(" ");
            return `It describes ${short} which is different from ${term}.`;
        });

        const shortAnswer = conceptText.length > 80 ? conceptText.substring(0, 77) + "..." : conceptText;
        const allOptions = [conceptText, ...wrongAnswers];
        const shuffled = shuffle(allOptions, i + ci);

        results.push({
            id: 0,
            topic,
            level,
            question,
            options: shuffled,
            answerIndex: shuffled.indexOf(conceptText),
            explanation: shortAnswer,
            source: "Generated"
        });
    }
    return results;
}

function generateConceptWritten(topic, concepts) {
    const results = [];
    const target = topicTargets[topic].written;
    const curatedCount = curatedWrittenQa.filter(w => w.topic === topic).length;
    const need = Math.max(0, target - curatedCount);
    if (need === 0) return results;

    for (let i = 0; i < need; i++) {
        const ci = i % concepts.length;
        const conceptText = concepts[ci];
        const termMatch = conceptText.match(/^[A-Z][^,]+/);
        const term = termMatch ? termMatch[0].trim() : conceptText.split(" ").slice(0, 3).join(" ");
        const template = writtenTemplates[i % writtenTemplates.length];

        results.push({
            id: 0,
            topic,
            question: template.replace("{term}", term),
            answer: conceptText,
            source: "Generated"
        });
    }
    return results;
}

// ─── Build all questions ─────────────────────────────────────
function buildAllMcqs() {
    const all = [...curatedMcqs.map(m => ({ ...m, source: "Curated" }))];
    let idCounter = 1;
    all.forEach(m => { m.id = idCounter++; });

    CONFIG.topics.forEach(topic => {
        const concepts = topicConcepts[topic];
        if (!concepts) return;
        const generated = generateConceptMcqs(topic, concepts);
        generated.forEach(m => { m.id = idCounter++; });
        all.push(...generated);
    });

    return all;
}

function buildAllWritten() {
    let idCounter = 1;
    const all = curatedWrittenQa.map(w => ({
        ...w,
        id: idCounter++,
        source: "Curated"
    }));

    CONFIG.topics.forEach(topic => {
        const concepts = topicConcepts[topic];
        if (!concepts) return;
        const generated = generateConceptWritten(topic, concepts);
        generated.forEach(w => {
            w.id = idCounter++;
            all.push(w);
        });
    });

    return all;
}

// ─── State ───────────────────────────────────────────────────
let allMcqs = [];
let filteredMcqs = [];
let allWritten = [];
let filteredWritten = [];
let currentPage = 1;
let writtenVisible = CONFIG.writtenPerLoad;
let activeTopic = "all";
let activeLevel = "all";
let searchQuery = "";
let answersVisible = false;

// ─── DOM refs ────────────────────────────────────────────────
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function escHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ─── Render Topic Distribution ───────────────────────────────
function renderTopicDistribution() {
    const container = $("#topicDistribution");
    if (!container) return;
    container.innerHTML = "";
    const counts = {};
    filteredMcqs.forEach(m => {
        counts[m.topic] = (counts[m.topic] || 0) + 1;
    });
    CONFIG.topics.forEach(t => {
        const chip = document.createElement("span");
        chip.className = `topic-chip badge-${topicColors[t] || 'basics'}`;
        chip.textContent = `${t}: ${counts[t] || 0}`;
        container.appendChild(chip);
    });
}

// ─── Render MCQ Grid ─────────────────────────────────────────
function renderMcqs() {
    const grid = $("#mcqGrid");
    const currentPageEl = $("#currentPage");
    const totalPagesEl = $("#totalPages");
    const showingEl = $("#showingCount");
    const totalEl = $("#totalCount");
    const prevBtn = $("#prevBtn");
    const nextBtn = $("#nextBtn");
    const pageDots = $("#pageDots");
    if (!grid) return;

    const totalPages = Math.max(1, Math.ceil(filteredMcqs.length / CONFIG.mcqPerPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * CONFIG.mcqPerPage;
    const pageItems = filteredMcqs.slice(start, start + CONFIG.mcqPerPage);

    if (totalEl) totalEl.textContent = filteredMcqs.length;
    if (showingEl) showingEl.textContent = pageItems.length;

    grid.innerHTML = "";

    if (pageItems.length === 0) {
        grid.innerHTML = `<div class="mcq-card" style="grid-column: 1/-1; text-align:center; padding:48px;">
            <p style="font-size:1.1rem; color:var(--clr-text-secondary);">No questions match your filters. Try different criteria.</p>
        </div>`;
        return;
    }

    pageItems.forEach((mcq, idx) => {
        const card = document.createElement("div");
        card.className = "mcq-card";
        card.style.animationDelay = `${idx * 0.05}s`;
        card.dataset.mcqCardId = mcq.id;

        const topicClass = topicColors[mcq.topic] || "basics";
        const levelClass = `badge-level-${mcq.level.toLowerCase()}`;

        const optionsHtml = mcq.options.map((opt, oi) => {
            const label = String.fromCharCode(65 + oi);
            return `<div class="mcq-option" data-option-index="${oi}">
                <span class="option-label">${label}</span>
                <span>${escHtml(opt)}</span>
            </div>`;
        }).join("");

        const correctLetter = String.fromCharCode(65 + mcq.answerIndex);

        card.innerHTML = `
            <div class="mcq-head">
                <span class="badge badge-id">Q${mcq.id}</span>
                <span class="badge badge-${topicClass}">${mcq.topic}</span>
                <span class="badge ${levelClass}">${mcq.level}</span>
                <span class="badge badge-source">${mcq.source}</span>
            </div>
            <div class="mcq-question">${escHtml(mcq.question)}</div>
            <div class="memory-hook">
                <span class="hook-icon">💡</span>
                <span><strong>Memory hook:</strong> ${memoryHooks[mcq.topic] || "Break it into small pieces and connect to what you know."}</span>
            </div>
            <div class="mcq-options">${optionsHtml}</div>
            <button class="btn-reveal" data-card-id="${mcq.id}" type="button">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                Show Answer
            </button>
            <div class="answer-content" id="answer-${mcq.id}">
                <div class="answer-text"><strong>Correct answer:</strong> ${correctLetter}. ${escHtml(mcq.options[mcq.answerIndex])}</div>
                <div class="explanation-text"><strong>Explanation:</strong> ${mcq.explanation}</div>
            </div>`;

        grid.appendChild(card);
    });

    if (currentPageEl) currentPageEl.textContent = currentPage;
    if (totalPagesEl) totalPagesEl.textContent = totalPages;
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

    if (pageDots) {
        pageDots.innerHTML = "";
        const maxDots = Math.min(totalPages, 7);
        let startDot = Math.max(1, currentPage - 3);
        let endDot = Math.min(totalPages, startDot + maxDots - 1);
        if (endDot - startDot < maxDots - 1) startDot = Math.max(1, endDot - maxDots + 1);

        if (startDot > 1) {
            const dot = document.createElement("span");
            dot.className = "page-dot";
            dot.dataset.page = "1";
            dot.textContent = "1";
            dot.addEventListener("click", () => { currentPage = 1; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
            if (startDot > 2) {
                const dot = document.createElement("span");
                dot.className = "page-dot";
                dot.textContent = "⋯";
                dot.style.width = "auto";
                dot.style.background = "none";
                dot.style.cursor = "default";
                pageDots.appendChild(dot);
            }
        }

        for (let i = startDot; i <= endDot; i++) {
            const dot = document.createElement("span");
            dot.className = `page-dot ${i === currentPage ? "active" : ""}`;
            dot.dataset.page = i;
            dot.addEventListener("click", () => { currentPage = i; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
        }

        if (endDot < totalPages) {
            if (endDot < totalPages - 1) {
                const dot = document.createElement("span");
                dot.className = "page-dot";
                dot.textContent = "⋯";
                dot.style.width = "auto";
                dot.style.background = "none";
                dot.style.cursor = "default";
                pageDots.appendChild(dot);
            }
            const dot = document.createElement("span");
            dot.className = "page-dot";
            dot.dataset.page = totalPages;
            dot.textContent = totalPages;
            dot.addEventListener("click", () => { currentPage = totalPages; applyFiltersAndRender(); });
            pageDots.appendChild(dot);
        }
    }

    renderTopicDistribution();
}

// ─── Render Written Q&A ─────────────────────────────────────
function renderWritten() {
    const grid = $("#writtenGrid");
    const loadBtn = $("#loadMoreBtn");
    if (!grid) return;

    grid.innerHTML = "";
    const visible = filteredWritten.slice(0, writtenVisible);

    if (visible.length === 0) {
        grid.innerHTML = `<div class="qa-card" style="grid-column: 1/-1; text-align:center; padding:48px;">
            <p style="font-size:1.1rem; color:var(--clr-text-secondary);">No written questions match your filters.</p>
        </div>`;
        return;
    }

    visible.forEach((item, idx) => {
        const col = document.createElement("div");
        col.className = "qa-card";
        col.style.animationDelay = `${idx * 0.05}s`;

        const topicClass = topicColors[item.topic] || "basics";

        col.innerHTML = `
            <div class="qa-meta">
                <span class="badge badge-${topicClass}">${item.topic}</span>
                <span class="badge badge-source">${item.source}</span>
            </div>
            <div class="qa-question">Q${item.id}: ${escHtml(item.question)}</div>
            <details class="qa-reveal" ${answersVisible ? "open" : ""}>
                <summary>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h6M12 9v6"/></svg>
                    Show Answer
                </summary>
                <div class="qa-answer"><strong>Answer:</strong> ${escHtml(item.answer)}</div>
            </details>`;

        grid.appendChild(col);
    });

    if (loadBtn) {
        if (writtenVisible >= filteredWritten.length) {
            loadBtn.disabled = true;
            loadBtn.textContent = "All Questions Loaded ✓";
        } else {
            loadBtn.disabled = false;
            loadBtn.textContent = `Load More Q&A (${filteredWritten.length - writtenVisible} remaining)`;
        }
    }
}

// ─── Answer Reveal Logic ────────────────────────────────────
function toggleCardAnswer(cardId) {
    const card = document.querySelector(`[data-mcq-card-id="${cardId}"]`);
    if (!card) return;

    const btn = card.querySelector(".btn-reveal");
    const content = card.querySelector(".answer-content");
    const options = card.querySelectorAll(".mcq-option");

    if (content.classList.contains("open")) {
        content.classList.remove("open");
        options.forEach(o => o.classList.remove("correct", "wrong"));
        btn.classList.remove("revealed");
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Show Answer`;
        return;
    }

    const mcq = allMcqs.find(m => m.id === parseInt(cardId));
    if (!mcq) return;

    options.forEach((o, i) => {
        if (i === mcq.answerIndex) o.classList.add("correct");
        else o.classList.add("wrong");
    });

    content.classList.add("open");
    btn.classList.add("revealed");
    btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide Answer`;
}

function revealAllAnswers(show) {
    $$(".mcq-card").forEach(card => {
        const btn = card.querySelector(".btn-reveal");
        if (!btn) return;
        const cardId = btn.dataset.cardId;
        if (!cardId) return;

        const content = card.querySelector(".answer-content");
        const options = card.querySelectorAll(".mcq-option");
        const mcq = allMcqs.find(m => m.id === parseInt(cardId));
        if (!mcq) return;

        if (show) {
            options.forEach((o, i) => {
                if (i === mcq.answerIndex) o.classList.add("correct");
                else o.classList.add("wrong");
            });
            content.classList.add("open");
            btn.classList.add("revealed");
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide Answer`;
        } else {
            options.forEach(o => o.classList.remove("correct", "wrong"));
            content.classList.remove("open");
            btn.classList.remove("revealed");
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Show Answer`;
        }
    });
}

// ─── Filtering ───────────────────────────────────────────────
function applyFilters() {
    const topic = activeTopic;
    const level = activeLevel;
    const query = searchQuery.toLowerCase().trim();

    filteredMcqs = allMcqs.filter(m => {
        const topicOk = topic === "all" || m.topic === topic;
        const levelOk = level === "all" || m.level === level;
        if (!topicOk || !levelOk) return false;
        if (!query) return true;
        const searchable = (m.question + " " + m.topic + " " + m.level + " " + m.explanation + " " + m.options.join(" ")).toLowerCase();
        return searchable.includes(query);
    });

    filteredWritten = allWritten.filter(w => {
        const topicOk = topic === "all" || w.topic === topic;
        if (!topicOk) return false;
        if (!query) return true;
        const searchable = (w.question + " " + w.topic + " " + w.answer).toLowerCase();
        return searchable.includes(query);
    });

    currentPage = 1;
    writtenVisible = CONFIG.writtenPerLoad;
}

function applyFiltersAndRender() {
    applyFilters();
    renderMcqs();
    renderWritten();
    updateActivePills();
}

function updateActivePills() {
    $$(".pill[data-topic]").forEach(p => {
        p.classList.toggle("active", p.dataset.topic === activeTopic);
    });
    $$(".pill[data-level]").forEach(p => {
        p.classList.toggle("active", p.dataset.level === activeLevel);
    });
}

// ─── Random Question ─────────────────────────────────────────
function showRandomQuestion() {
    const available = filteredMcqs.length;
    if (available === 0) return;
    const idx = Math.floor(Math.random() * available);
    const targetId = filteredMcqs[idx].id;
    const pageIdx = filteredMcqs.findIndex(m => m.id === targetId);
    currentPage = Math.floor(pageIdx / CONFIG.mcqPerPage) + 1;
    applyFiltersAndRender();
    setTimeout(() => {
        const card = document.querySelector(`[data-mcq-card-id="${targetId}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
}

// ─── Event Bindings ──────────────────────────────────────────
function bindEvents() {
    // Topic pills
    $$(".pill[data-topic]").forEach(p => {
        p.addEventListener("click", () => {
            activeTopic = p.dataset.topic;
            applyFiltersAndRender();
        });
    });

    // Level pills
    $$(".pill[data-level]").forEach(p => {
        p.addEventListener("click", () => {
            activeLevel = p.dataset.level;
            applyFiltersAndRender();
        });
    });

    // Search
    const searchInput = $("#searchInput");
    const searchBtn = $("#searchBtn");
    let searchTimer;
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            clearTimeout(searchTimer);
            searchTimer = setTimeout(() => {
                searchQuery = searchInput.value;
                applyFiltersAndRender();
            }, 300);
        });
        searchInput.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                e.preventDefault();
                searchQuery = searchInput.value;
                applyFiltersAndRender();
            }
        });
    }
    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            searchQuery = searchInput ? searchInput.value : "";
            applyFiltersAndRender();
        });
    }

    // Pagination
    const prevBtn = $("#prevBtn");
    const nextBtn = $("#nextBtn");
    if (prevBtn) prevBtn.addEventListener("click", () => { if (currentPage > 1) { currentPage--; renderMcqs(); } });
    if (nextBtn) nextBtn.addEventListener("click", () => {
        const total = Math.ceil(filteredMcqs.length / CONFIG.mcqPerPage);
        if (currentPage < total) { currentPage++; renderMcqs(); }
    });

    // Load more written
    const loadBtn = $("#loadMoreBtn");
    if (loadBtn) loadBtn.addEventListener("click", () => {
        writtenVisible += CONFIG.writtenPerLoad;
        renderWritten();
    });

    // Answer reveal - delegated click on MCQ grid
    const mcqGrid = $("#mcqGrid");
    if (mcqGrid) {
        mcqGrid.addEventListener("click", (e) => {
            const btn = e.target.closest(".btn-reveal");
            if (btn) toggleCardAnswer(btn.dataset.cardId);
        });
    }

    // Reveal all toggle
    const revealBtn = $("#revealAllBtn");
    if (revealBtn) {
        revealBtn.addEventListener("click", () => {
            answersVisible = !answersVisible;
            revealBtn.classList.toggle("active", answersVisible);
            revealBtn.innerHTML = answersVisible
                ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22"/></svg> Hide All`
                : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> Reveal All`;
            revealAllAnswers(answersVisible);
        });
    }

    // Random
    const randomBtn = $("#randomBtn");
    if (randomBtn) randomBtn.addEventListener("click", showRandomQuestion);

    // Footer topic links
    $$(".footer-links a[data-topic]").forEach(a => {
        a.addEventListener("click", e => {
            e.preventDefault();
            activeTopic = a.dataset.topic;
            activeLevel = "all";
            searchQuery = "";
            const searchInput = $("#searchInput");
            if (searchInput) searchInput.value = "";
            applyFiltersAndRender();
            $("#mcqSection").scrollIntoView({ behavior: "smooth" });
        });
    });
}

// ─── Init ────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    allMcqs = buildAllMcqs();
    allWritten = buildAllWritten();
    filteredMcqs = [...allMcqs];
    filteredWritten = [...allWritten];

    const totalMcq = $("#totalMcqDisplay");
    const totalWritten = $("#totalWrittenDisplay");
    const curatedCount = $("#curatedCountDisplay");
    if (totalMcq) totalMcq.textContent = allMcqs.length;
    if (totalWritten) totalWritten.textContent = allWritten.length;
    if (curatedCount) curatedCount.textContent = curatedMcqs.length + curatedWrittenQa.length;

    renderMcqs();
    renderWritten();
    renderTopicDistribution();
    bindEvents();
});

// ─── MODEL TEST ──────────────────────────────────────────────
const STORAGE_KEY = "webdev_mt_leaderboard";
const MT_QUESTION_COUNT = 30;
const MT_TIME_LIMIT = 900;

const mtState = {
    questions: [],
    answers: {},
    currentQ: 0,
    timeLeft: MT_TIME_LIMIT,
    timerId: null,
    name: "",
    mobile: "",
    score: 0,
    rank: 0,
    submitted: false
};

function switchToModelTest() {
    const main = $("#pageMain");
    const mt = $("#pageModelTest");
    if (!main || !mt) return;
    main.style.display = "none";
    mt.style.display = "block";
    document.body.scrollTop = 0;
    showMtEntry();
}

function switchToMain() {
    const main = $("#pageMain");
    const mt = $("#pageModelTest");
    if (!main || !mt) return;
    mt.style.display = "none";
    main.style.display = "block";
    stopTimer();
    resetMtState();
}

function showMtScreen(id) {
    $$(".mt-screen").forEach(s => s.style.display = "none");
    const el = $(id);
    if (el) el.style.display = "block";
}

function showMtEntry() {
    stopTimer();
    resetMtState();
    showMtScreen("#mtEntry");
}

function showMtRegister() {
    showMtScreen("#mtRegister");
    const nameEl = $("#mtName");
    const mobEl = $("#mtMobile");
    if (nameEl) nameEl.value = "";
    if (mobEl) mobEl.value = "";
    if (nameEl) nameEl.focus();
}

function resetMtState() {
    mtState.questions = [];
    mtState.answers = {};
    mtState.currentQ = 0;
    mtState.timeLeft = MT_TIME_LIMIT;
    mtState.score = 0;
    mtState.rank = 0;
    mtState.submitted = false;
    stopTimer();
}

function startExam() {
    const name = $("#mtName").value.trim();
    const mobile = $("#mtMobile").value.trim();
    if (!name) { alert("Please enter your name."); return; }
    if (!mobile) { alert("Please enter your mobile number."); return; }

    mtState.name = name;
    mtState.mobile = mobile;

    const pool = allMcqs.length > 0 ? allMcqs : filteredMcqs;
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    mtState.questions = shuffled.slice(0, MT_QUESTION_COUNT);
    mtState.answers = {};
    mtState.currentQ = 0;
    mtState.timeLeft = MT_TIME_LIMIT;
    mtState.submitted = false;

    showMtScreen("#mtExam");
    renderMtNav();
    renderMtQuestion(0);
    startTimer();
}

function renderMtNav() {
    const container = $("#mtNavPills");
    if (!container) return;
    container.innerHTML = "";
    for (let i = 0; i < mtState.questions.length; i++) {
        const pill = document.createElement("button");
        pill.className = "mt-nav-pill";
        if (i === mtState.currentQ) pill.classList.add("active");
        if (mtState.answers[i] !== undefined) pill.classList.add("answered");
        pill.textContent = i + 1;
        pill.addEventListener("click", () => {
            mtState.currentQ = i;
            renderMtNav();
            renderMtQuestion(i);
        });
        container.appendChild(pill);
    }
    updateAnsweredCount();
}

function renderMtQuestion(idx) {
    const area = $("#mtQuestionArea");
    if (!area) return;
    const q = mtState.questions[idx];
    if (!q) return;

    const topicClass = topicColors[q.topic] || "basics";
    const selected = mtState.answers[idx];

    const optsHtml = q.options.map((opt, oi) => {
        const label = String.fromCharCode(65 + oi);
        const sel = selected === oi ? " selected" : "";
        return `<div class="mt-option${sel}" data-opt-index="${oi}" onclick="mtSelectAnswer(${idx}, ${oi})">
            <span class="mt-opt-label">${label}</span>
            <span class="mt-opt-text">${escHtml(opt)}</span>
        </div>`;
    }).join("");

    area.innerHTML = `
        <span class="badge badge-${topicClass} mt-q-topic">${q.topic} · ${q.level}</span>
        <div class="mt-q-text">Q${idx + 1}. ${escHtml(q.question)}</div>
        <div class="mt-options">${optsHtml}</div>`;

    renderMtNav();
    updateSubmitBtn();
}

function mtSelectAnswer(qIdx, optIdx) {
    if (mtState.submitted) return;
    mtState.answers[qIdx] = optIdx;
    renderMtQuestion(qIdx);
}

function mtPrevQuestion() {
    if (mtState.currentQ > 0) {
        mtState.currentQ--;
        renderMtNav();
        renderMtQuestion(mtState.currentQ);
    }
}

function mtNextQuestion() {
    if (mtState.currentQ < mtState.questions.length - 1) {
        mtState.currentQ++;
        renderMtNav();
        renderMtQuestion(mtState.currentQ);
    }
}

function updateAnsweredCount() {
    const el = $("#mtAnsweredCount");
    if (!el) return;
    const count = Object.keys(mtState.answers).length;
    el.textContent = count;
}

function updateSubmitBtn() {
    const btn = $("#mtSubmitBtn");
    if (!btn) return;
    const count = Object.keys(mtState.answers).length;
    const total = mtState.questions.length;
    btn.disabled = count < total;
    btn.textContent = count < total
        ? `Submit (${count}/${total})`
        : `Submit Test ✓`;
}

function startTimer() {
    stopTimer();
    mtState.timeLeft = MT_TIME_LIMIT;
    updateTimerDisplay();
    mtState.timerId = setInterval(() => {
        mtState.timeLeft--;
        updateTimerDisplay();
        if (mtState.timeLeft <= 0) {
            clearInterval(mtState.timerId);
            mtState.timerId = null;
            autoSubmitExam();
        }
    }, 1000);
}

function stopTimer() {
    if (mtState.timerId) {
        clearInterval(mtState.timerId);
        mtState.timerId = null;
    }
}

function updateTimerDisplay() {
    const el = $("#mtTimerDisplay");
    if (!el) return;
    const mins = Math.floor(mtState.timeLeft / 60);
    const secs = mtState.timeLeft % 60;
    el.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const timer = $("#mtTimer");
    if (timer) timer.classList.toggle("warning", mtState.timeLeft <= 60);
}

function autoSubmitExam() {
    if (mtState.submitted) return;
    mtState.submitted = true;
    calculateScore();
    saveToLeaderboard();
    showMtResults();
}

function submitExam() {
    const count = Object.keys(mtState.answers).length;
    const total = mtState.questions.length;
    if (count < total) {
        alert(`Please answer all ${total} questions before submitting. (${count}/${total} answered)`);
        return;
    }
    if (!confirm("Are you sure you want to submit? You cannot change your answers after submission.")) return;
    mtState.submitted = true;
    stopTimer();
    calculateScore();
    saveToLeaderboard();
    showMtResults();
}

function calculateScore() {
    let correct = 0;
    mtState.questions.forEach((q, i) => {
        if (mtState.answers[i] === q.answerIndex) correct++;
    });
    mtState.score = correct;
}

function showMtResults() {
    showMtScreen("#mtResult");

    const scoreEl = $("#mtResultScore");
    const pctEl = $("#mtResultPercent");
    const rankEl = $("#mtResultRank");
    const iconEl = $("#mtResultIcon");
    const reviewEl = $("#mtResultReview");

    if (scoreEl) scoreEl.textContent = mtState.score;
    const pct = Math.round((mtState.score / MT_QUESTION_COUNT) * 100);
    if (pctEl) pctEl.textContent = pct + "%";
    if (rankEl) rankEl.textContent = "#" + mtState.rank;

    if (iconEl) {
        if (pct >= 80) iconEl.textContent = "🏆";
        else if (pct >= 60) iconEl.textContent = "🎉";
        else if (pct >= 40) iconEl.textContent = "👍";
        else iconEl.textContent = "💪";
    }

    if (reviewEl) {
        reviewEl.innerHTML = "";
        mtState.questions.forEach((q, i) => {
            const userAns = mtState.answers[i];
            const correct = userAns === q.answerIndex;
            const div = document.createElement("div");
            div.className = `mt-result-q ${correct ? "correct" : "wrong"}`;
            const correctLetter = String.fromCharCode(65 + q.answerIndex);
            const correctText = escHtml(q.options[q.answerIndex]);
            const userLetter = userAns !== undefined ? String.fromCharCode(65 + userAns) : "-";
            div.innerHTML = `
                <div class="mt-result-q-text">Q${i + 1}: ${escHtml(q.question)}</div>
                <div class="mt-result-q-answer">
                    ${correct ? "✓" : "✗"} Your answer: ${userLetter} | Correct: ${correctLetter}. ${correctText}
                </div>`;
            reviewEl.appendChild(div);
        });
    }
}

function saveToLeaderboard() {
    const entries = loadLeaderboard();
    entries.push({
        name: mtState.name,
        mobile: mtState.mobile,
        score: mtState.score,
        total: MT_QUESTION_COUNT,
        date: new Date().toISOString().split("T")[0]
    });
    entries.sort((a, b) => b.score - a.score || new Date(a.date) - new Date(b.date));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    const idx = entries.findIndex(e => e.name === mtState.name && e.mobile === mtState.mobile && e.score === mtState.score);
    mtState.rank = idx >= 0 ? idx + 1 : entries.length;
}

function loadLeaderboard() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch { return []; }
}

function showMtLeaderboard() {
    showMtScreen("#mtLeaderboard");
    renderLeaderboard();
}

function renderLeaderboard() {
    const tbody = $("#mtLeaderboardBody");
    if (!tbody) return;
    const entries = loadLeaderboard();
    if (entries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="mt-empty">No attempts yet. Be the first!</td></tr>`;
        return;
    }
    tbody.innerHTML = entries.map((e, i) => {
        const rank = i + 1;
        const cls = rank <= 3 ? ` rank-${rank}` : "";
        const current = e.name === mtState.name && e.score === mtState.score ? " current-user" : "";
        return `<tr class="${cls}${current}">
            <td>${rank <= 3 ? ["🥇","🥈","🥉"][rank - 1] : rank}</td>
            <td>${escHtml(e.name)}</td>
            <td>${e.score}/${e.total}</td>
            <td>${e.date}</td>
        </tr>`;
    }).join("");
}
