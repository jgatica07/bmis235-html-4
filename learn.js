/* =====================================================================
   learn.js · HTML Study Lab
   ---------------------------------------------------------------------
   1. CONTENT   – the six concepts, stories, quiz, debugger levels
   2. HELPERS   – a pretend site folder + a path resolver that follows
                  an href/src exactly like a browser does
   3. MODES     – Listen, See, Story, Practice
   No libraries. Progress is kept in this browser's localStorage.
   ===================================================================== */
(function () {
'use strict';

/* =====================================================================
   1. CONTENT
   ===================================================================== */

var CONCEPTS = {
  tags: {
    name: 'Tags & elements',
    short: 'Tags',
    aliases: ['tag', 'tags', 'element', 'elements', 'html tag', 'opening tag', 'closing tag', 'nesting', 'nested', 'attribute', 'attributes', 'angle brackets', 'p tag', 'h1', 'img tag', 'void element', 'self closing', 'html-1', 'html 1'],
    summary: 'HTML is plain text plus tags. A tag is a word in angle brackets that tells the browser what a piece of content IS. Most tags come in pairs: an opening tag and a closing tag with a slash. Everything between them is the element\'s content.',
    points: [
      'An element = opening tag + content + closing tag: <p>Hello</p>.',
      'The closing tag has a slash: </p>. Forget it and the browser has to guess where the element ends, and it usually guesses wrong.',
      'Some tags are empty ("void") and have no closing tag, because they hold no content: <img>, <br>, <meta>, <link>.',
      'Attributes add extra information inside the opening tag, written name="value": <img src="img/Me.png" alt="Me">.',
      'Tags nest like boxes. Close the inner box before the outer one: <p><a>…</a></p>, never <p><a>…</p></a>.',
      'Tags describe meaning, not looks. <h1> means "most important heading". How it LOOKS is the stylesheet\'s job.'
    ],
    analogy: 'Tags are labeled boxes. The opening tag is the label on the front, the closing tag is the lid. Attributes are sticky notes on the label: where the thing lives, what it is called.',
    mistakes: [
      'Forgetting a closing tag, so the rest of the page turns into one heading or one link.',
      'Closing nested tags in the wrong order.',
      'Leaving out a quote around an attribute value, which swallows the rest of the line.',
      'Misspelling a tag name (<pp>). The browser doesn\'t know what it means, so it gets no meaning and no default styling. There\'s no error message to warn you.'
    ],
    code: '<h1>Our Home</h1>\n<p>Three roommates, one apartment.\n   <a href="Me.html">Read about me</a>.</p>\n<img src="img/Me.png" alt="Me">',
    connects: 'Everything else in this module is built from tags: the <head> and <body> are tags, a link is the <a> tag, and the stylesheet is connected with the <link> tag.',
    see: 'see-path', practice: 'practice-quiz'
  },
  headbody: {
    name: 'Head vs body',
    short: 'Head vs body',
    aliases: ['head', 'body', 'head vs body', 'head and body', 'head body', 'title', 'title tag', 'meta', 'meta tag', 'charset', 'doctype', 'html structure', 'page structure', 'skeleton', 'boilerplate'],
    summary: 'Every HTML page has two parts inside <html>: the <head>, which holds information ABOUT the page (backstage), and the <body>, which holds the content people actually SEE (onstage).',
    points: [
      '<!DOCTYPE html> comes first. It tells the browser "this is modern HTML".',
      'The <head> holds <meta charset="utf-8">, the <title>, <meta name="author">, and the <link> line to your stylesheet.',
      'Nothing in the head is drawn on the page. The <title> appears on the browser tab, in bookmarks and in search results, not on the page itself.',
      'The <body> holds everything visible: the <nav> menu, <h1>, <p>, <img>, the <footer>.',
      'A page has exactly one head and one body, and the head comes first.'
    ],
    analogy: 'A theater. The head is backstage: the name on the ticket (title), the costume department\'s address (the stylesheet link), the credits (author). The body is the stage, everything the audience sees.',
    mistakes: [
      'Expecting the <title> to show up as a heading on the page. That is what <h1> is for.',
      'Putting the <link> to styles.css in the body instead of the head.',
      'Putting visible content like an <h1> or <p> inside the head.',
      'Leaving the default title, so every browser tab says the same thing.'
    ],
    code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Me</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>Get to know Me</h1>\n  <p>Here is the page about me.</p>\n</body>\n</html>',
    connects: 'The head is where the stylesheet gets connected, which is why "head vs body" matters for the stylesheet and the cascade.',
    see: 'see-sheet', practice: 'practice-line'
  },
  links: {
    name: 'Links',
    short: 'Links',
    aliases: ['link', 'links', 'hyperlink', 'hyperlinks', 'anchor', 'anchor tag', 'a tag', 'a href', 'href', 'mailto', 'email link', 'nav', 'menu', 'navigation', 'image link', 'image menu', 'link to another page', 'external link'],
    summary: 'A link is the <a> (anchor) element. Its href attribute is WHERE the link goes. Whatever sits between <a> and </a>, words or an image, is WHAT you click.',
    points: [
      '<a href="Adrian.html">Adrian</a>: click the word Adrian, go to Adrian.html.',
      'Put an <img> between <a> and </a> and the picture becomes the button. That is how an image menu works.',
      'href can point to another page on your site (Me.html), a page on another site (https://www.gonzaga.edu), or an email address (mailto:someone@example.com).',
      'Links to other websites need the full address including https://. Without it, the browser looks for a FILE with that name in your folder.',
      'The href must match the real file name exactly, capitals included. GitHub Pages treats Me.html and me.html as two different files.',
      'A menu is a <nav> with a few links in it. Copy the same <nav> onto every page so the menu is identical everywhere.'
    ],
    analogy: 'A link is a messenger holding a sign and an address card. The sign (text or image) is what people tap. The address card (href) is where the messenger runs.',
    mistakes: [
      'Writing www.gonzaga.edu without https://, so the browser looks for a file called "www.gonzaga.edu" in your folder.',
      'Wrong capitals: href="me.html" when the file is Me.html.',
      'Forgetting </a>, so the rest of the page becomes one giant link.',
      'Copying the menu to only some pages, so the menu changes as you click around.'
    ],
    code: '<nav>\n  <a href="index.html"><img src="img/Our Home.png" alt="Our Home"></a>\n  <a href="Adrian.html"><img src="img/Adrian.png" alt="Adrian"></a>\n  <a href="Me.html"><img src="img/Me.png" alt="Me"></a>\n</nav>\n<a href="https://www.gonzaga.edu">Gonzaga</a>',
    connects: 'The href of a link is a path, so everything about paths (folders, ../, capitals) decides whether a link works.',
    see: 'see-path', practice: 'practice-debug'
  },
  paths: {
    name: 'Paths (relative file paths)',
    short: 'Paths',
    aliases: ['path', 'paths', 'relative path', 'relative paths', 'file path', 'file paths', '../', '..', 'dot dot slash', 'folder', 'folders', 'directory', 'src', 'img src', 'image path', 'absolute path', 'url', 'image', 'images', 'img', '404', 'broken link', 'broken image', 'not found', 'case sensitive'],
    summary: 'A path is the set of directions the browser follows to find a file. A relative path starts from the folder of the page it is written on. Not from your computer, and not from the top of the internet.',
    points: [
      'Me.html: look in the same folder as this page.',
      'img/Me.png: go into the img folder, then find Me.png.',
      '../styles.css: go UP one folder first, then find styles.css. Each ../ is one step up.',
      'Use forward slashes (/). Backslashes (\\) are a Windows habit and break on the web.',
      'Never use a path to your own computer, like C:\\Users\\you\\Desktop\\Me.png. It works on your laptop and nowhere else.',
      'Spelling, capitals and extensions must match exactly: Me.png is not me.png, and not Me.jpg.',
      'A wrong path gives you a broken-image icon or a "404 Not Found" page.'
    ],
    analogy: 'Giving directions inside a building, starting from the room you are standing in: "go into the img room and grab Me.png", or "../ means step out into the hallway first".',
    mistakes: [
      'Moving a page into a folder and forgetting that its paths now start from that folder (you need ../).',
      'Pointing at your own computer (C:\\Users\\…) instead of a file inside the site folder.',
      'Wrong capitals or the wrong extension (.jpg vs .png).',
      'Naming the folder images/ in the path when the real folder is img/.'
    ],
    code: 'site folder\n├── index.html      <img src="img/Me.png">\n├── styles.css\n├── img/\n│   └── Me.png\n└── notes/\n    └── week1.html  <link rel="stylesheet" href="../styles.css">',
    connects: 'Every href and src is a path: links, menu images, and the stylesheet\'s <link> line all depend on it.',
    see: 'see-path', practice: 'practice-debug'
  },
  stylesheet: {
    name: 'The stylesheet',
    short: 'Stylesheet',
    aliases: ['stylesheet', 'style sheet', 'stylesheets', 'css', 'css file', 'styles.css', 'external css', 'external stylesheet', 'link rel', 'link tag', 'link rel stylesheet', 'rel stylesheet', 'link element', 'brand', 'selector', 'property', 'declaration', 'css rule', 'rule', 'html-3', 'html 3'],
    summary: 'An external stylesheet (styles.css) is one file of CSS rules that controls how your pages LOOK. Every page that has a <link> line to it in its <head> gets the same fonts, colors and spacing. Change it once and every page changes.',
    points: [
      'The link line: <link rel="stylesheet" href="styles.css">. It goes inside the <head>.',
      'rel="stylesheet" says what kind of file it is. href says where it is, and it is a path, so all the path rules apply.',
      'A CSS rule = a selector plus declarations: h1 { color: #FFFFFF; text-align: center; }',
      'The selector picks which elements (h1, p, nav img). Each declaration is property: value; and ends with a semicolon.',
      'One stylesheet, many pages = one consistent brand. HTML is the content, CSS is the look.',
      'If a page shows up in black Times New Roman on white while the others are styled, its link line is missing, misspelled, or has the wrong path.'
    ],
    analogy: 'A brand guide, or one wardrobe. One designer picks the outfit, and every page that subscribes (the link line) wears it.',
    mistakes: [
      'Forgetting the link line on one page, so that page looks unstyled.',
      'A typo in the file name: style.css instead of styles.css.',
      'Leaving out rel="stylesheet".',
      'Using <a href> or <style src> instead of <link>.',
      'A missing semicolon (which breaks the next declaration) or a missing closing } (which can break the rules after it).'
    ],
    code: '/* styles.css */\nbody    { background-color: #1e3a8a; color: #FFFFFF; }\nnav     { background-color: #3b82f6; }\nh1      { text-align: center; font-size: 40px; }\nnav img { height: 50px; }',
    connects: 'When two rules in the stylesheet disagree, the cascade decides which one wins.',
    see: 'see-sheet', practice: 'practice-line'
  },
  cascade: {
    name: 'The cascade',
    short: 'Cascade',
    aliases: ['cascade', 'cascading', 'the cascade', 'specificity', 'inheritance', 'inherit', 'inherited', 'which rule wins', 'override', 'overriding', 'order', 'source order', 'important', '!important', 'class', 'id', 'selectors', 'inline style', 'style attribute', 'style tag', 'conflict'],
    summary: 'The cascade is how the browser decides which CSS rule wins when two rules try to set the same property on the same element. It is the C in CSS (Cascading Style Sheets).',
    points: [
      'Specificity first: a more specific selector beats a less specific one. An id (#top) beats a class (.title), which beats a tag (h1).',
      'Order breaks ties: if two rules are equally specific, the one that comes LATER wins. A <style> block placed after the <link> line beats the stylesheet for equal selectors.',
      'Inline styles (style="color: gold" on the tag itself) beat stylesheet rules. !important beats almost everything, so use it rarely.',
      'Inheritance: some properties, like color and font-family, flow down from parent to child. Set them on body and every h1 and p inside inherits them, unless a rule targets that element directly. (Links are the exception you\'ll notice: the browser gives <a> its own blue color, so body\'s color doesn\'t reach them.)',
      'Anything nobody sets falls back to the browser\'s default style.',
      'The contest happens per property: one rule can win the color while a different rule wins the font-size.'
    ],
    analogy: 'A courtroom. Several rules argue about what color the h1 should be. The judge asks: who is most specific? If that\'s a tie, who spoke last? If nobody spoke, ask the parent (inheritance), or use the house default.',
    mistakes: [
      'Adding a rule near the top of the file and wondering why a later rule overrides it.',
      'Expecting body { color: white } to beat h1 { color: gray }. A rule aimed at the element always beats an inherited value.',
      'Reaching for !important instead of fixing the selector.',
      'Thinking a whole rule wins. Each property is decided separately.'
    ],
    code: 'body   { color: white; }   /* inherited by everything inside */\nh1     { color: gray; }\nh1     { color: white; }   /* same specificity, later: wins */\n.title { color: gold; }    /* class beats tag on <h1 class="title"> */',
    connects: 'The cascade only has something to decide once the stylesheet is linked in the head, so it builds on both.',
    see: 'see-cascade', practice: 'practice-quiz'
  }
};
var ORDER = ['tags', 'headbody', 'links', 'paths', 'stylesheet', 'cascade'];

/* ---------- stories ----------
   {page} {link} {css} {browser} are the four characters.
   Text in `backticks` is shown as code. */
var STORIES = {
  tags: {
    title: 'The Runaway Heading',
    cast: ['page', 'browser', 'link'],
    paras: [
      '{page} was a brand-new web page with one job: say "Our Home" in big letters, then introduce the roommates. {page} wrote it out and handed it to {browser}, who reads pages for a living and takes every single character literally.',
      '"`<h1>Our Home`," {page} wrote, and then just kept going: "Three roommates, one apartment…"',
      '{browser} squinted. "You opened a heading, but you never closed it. I can\'t tell where it stops. So… it\'s all heading now." The entire page came out enormous and bold, every sentence shouting.',
      '{page} added the bookend: `</h1>`. "Opening tag, content, closing tag with a slash," {browser} nodded. "Now I know the heading is just those two words."',
      'Next {page} tried a picture: `<img src="img/Me.png" alt="Me"></img>`. {browser} shrugged. "You don\'t need that ending. An image doesn\'t hold anything inside it. It\'s a picture, not a box. Tags like `<img>`, `<br>` and `<link>` stand alone."',
      'Then {link} showed up and wanted to sit inside a paragraph. "So it\'s `<p><a>`, then `</p>`, then `</a>`?" {browser} sighed. "Boxes inside boxes. Close the inner box first: `</a>`, then `</p>`."',
      '"And the bits like `src` and `alt`?" {page} asked. "Sticky notes on the label," said {browser}. "Attributes. They go inside the opening tag as name="value", always in quotes."'
    ],
    reveal: [
      ['page', 'an HTML page'],
      ['browser', 'the web browser, which follows your tags exactly as written'],
      ['link', 'an <a> element nested inside a <p>']
    ],
    code: '<h1>Our Home</h1>\n<p>Three roommates. <a href="Me.html">Meet me</a>.</p>\n<img src="img/Me.png" alt="Me">',
    moral: 'Every element is opening tag + content + closing tag. Empty tags like <img> stand alone. Close the inner tag before the outer one.'
  },
  headbody: {
    title: 'Backstage at the Page Theater',
    cast: ['page', 'browser', 'css'],
    paras: [
      '{page} was putting on a show. The audience would see whatever was on the stage, the `<body>`. Behind the curtain was backstage, the `<head>`, where the crew kept everything the show needed but nobody should see.',
      'On opening night, {page} wrote the show\'s name, "Get to know Me", backstage in a `<title>`, then waited for it to appear on stage. It never did. Instead it showed up in the browser tab, small and neat.',
      '"That\'s where titles go," said {browser}, the stage manager. "The tab, bookmarks, search results. If you want a big headline on stage, put an `<h1>` in the body."',
      'Then {css}, the costume designer, knocked on the stage door. "I can\'t dress anyone until you tell me where my wardrobe is." {page} wrote the address on the backstage board: `<link rel="stylesheet" href="styles.css">`. The whole cast walked out in Gonzaga blue.',
      '"One more thing," said {browser}, pointing at a small sign: `<meta charset="utf-8">`. "That\'s so I read your letters right: accents, symbols, the dot in your footer. The audience never sees it, but they\'d notice if it were missing."',
      'By closing night, {page} had a note taped to the mirror: backstage (head) is information about the show. Onstage (body) is the show itself.'
    ],
    reveal: [
      ['page', 'an HTML page with a <head> (backstage) and a <body> (stage)'],
      ['browser', 'the browser, which shows the <title> on the tab and draws only the body'],
      ['css', 'styles.css, connected by the <link> line in the head']
    ],
    code: '<head>\n  <meta charset="utf-8">\n  <title>Get to know Me</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <h1>Get to know Me</h1>\n</body>',
    moral: 'The <head> holds information about the page (title, charset, author, the stylesheet link), and none of it is drawn on the page. The <body> holds everything people see.'
  },
  links: {
    title: 'The Messenger Who Ran the Menu',
    cast: ['link', 'browser', 'page'],
    paras: [
      '{link} was a messenger who worked at the top of every page, in the `<nav>`. Every morning {link} picked up two things: a sign to hold up and an address card.',
      'The sign was whatever sat between `<a>` and `</a>`: sometimes words, sometimes a picture. Today it was a photo, `<img src="img/Adrian.png" alt="Adrian">`. The address card was the href: `Adrian.html`.',
      'A visitor tapped the photo. {link} sprinted off, found the file `Adrian.html`, and threw the door open. Perfect.',
      'The next day someone had written the card as `adrian.html`, with a lowercase a. {link} searched the folder. "There\'s an Adrian.html, but nothing called adrian.html." {browser} gave the visitor the bad news: 404, Not Found. "On GitHub Pages, capital letters count," {browser} said. "The href has to match the file name exactly."',
      'Then a card arrived that just said `www.gonzaga.edu`. {link} looked around the folder for a file with that odd name, found nothing, and gave up. "If I\'m leaving the site, give me the whole address: `https://www.gonzaga.edu`. The https:// tells me to go out onto the internet instead of searching our folder."',
      'Last of all, {page} forgot to write `</a>` after the sign. {link} didn\'t know where the sign ended, so {link} kept holding up everything that came after it, the heading and the paragraphs too, and the whole page turned into one giant link.'
    ],
    reveal: [
      ['link', 'an <a> element: the sign is the text or image inside, the address card is href'],
      ['browser', 'the browser, which shows a 404 when the href doesn\'t match a real file'],
      ['page', 'the page that holds the menu']
    ],
    code: '<nav>\n  <a href="Adrian.html"><img src="img/Adrian.png" alt="Adrian"></a>\n</nav>\n<a href="https://www.gonzaga.edu">Gonzaga</a>',
    moral: '<a href="where">what you click</a>. The href must match the file name exactly, links to other sites need https://, and every <a> needs its </a>.'
  },
  paths: {
    title: 'Directions From Where You Stand',
    cast: ['link', 'page', 'browser'],
    paras: [
      '{link} never carried a map. {link} only ever got directions, and the directions always started from the folder where the current page lived.',
      'On `index.html`, in the main site folder, {page} said "`img/Me.png`". Easy: {link} walked into the img room and picked up Me.png.',
      'Then {page} moved into a smaller room, the notes folder, to write `week1.html`, and used the same directions as before: "`styles.css`". {link} looked around the notes room. A desk, week1.html, and nothing else. "There\'s no styles.css in here." The page came out plain black and white.',
      '"You moved," {browser} explained. "The stylesheet is out in the main folder. Step out first." So {page} wrote `../styles.css`. The `../` meant "go out one door, up into the parent folder." {link} stepped out, found styles.css right there, and the color came back.',
      'One day {page} pasted directions straight off a laptop: `C:\\Users\\you\\Desktop\\Me.png`. On the laptop, it worked. On the live site, {link} stared at it. "That\'s a room in your house. I\'m on a server across the country. I can\'t get in there." Every visitor saw a broken-image icon.',
      '"Also," {link} added, "web directions use forward slashes. Those backslashes are a Windows habit."'
    ],
    reveal: [
      ['link', 'the browser following an href or src one step at a time'],
      ['page', 'the HTML file whose folder is the starting point'],
      ['browser', 'the browser, which shows a broken image or a 404 when the path leads nowhere']
    ],
    code: '<!-- in index.html (main folder) -->\n<img src="img/Me.png" alt="Me">\n\n<!-- in notes/week1.html (one folder down) -->\n<link rel="stylesheet" href="../styles.css">',
    moral: 'A relative path starts from the page\'s own folder. folder/file goes in, ../ goes up one level, and never point at your own computer (C:\\…).'
  },
  stylesheet: {
    title: 'One Wardrobe, Four Rooms',
    cast: ['css', 'browser', 'page'],
    paras: [
      '{css} was the only designer in the building and kept a single wardrobe: `styles.css`. In it hung the house style: a navy-blue background, white text, a bright blue menu bar, centered headings.',
      'Four pages lived in the building: index, Adrian, Anselmo and Me. Every page that wanted the house style kept a subscription card in its head: `<link rel="stylesheet" href="styles.css">`.',
      'One morning {css} decided the blue should be a little darker. One change, in one file. By the time {browser} opened the doors, all four pages were wearing the new blue. Nobody touched a single page.',
      'Except the Anselmo page, which showed up in plain black text on white, in a font straight out of 1995. {browser} checked its head. The card said `href="style.css"`, with no s. "There\'s no wardrobe by that name," said {browser}, "so you get my default clothes."',
      'Anselmo\'s page added the missing s and instantly matched the others.',
      '{page} asked why not just write the colors on every page. {css} laughed. "Then a color change means editing every page, and you\'ll miss one. The content lives in the HTML. The look lives with me. One file, every page."'
    ],
    reveal: [
      ['css', 'styles.css, the one file of CSS rules'],
      ['browser', 'the browser, which uses its plain defaults when it can\'t find the stylesheet'],
      ['page', 'any HTML page; the <link> line in its head is the subscription card']
    ],
    code: '<!-- in the <head> of all four pages -->\n<link rel="stylesheet" href="styles.css">\n\n/* styles.css */\nbody { background-color: #1e3a8a; color: #FFFFFF; }',
    moral: 'One external stylesheet styles every page that links to it. The link line goes in the head: rel="stylesheet" says what it is, href says where it is. A page with a missing or misspelled link line falls back to plain browser defaults.'
  },
  cascade: {
    title: 'The Court of the Cascade',
    cast: ['browser', 'css', 'page'],
    paras: [
      'Court was in session. On trial: what color should the `<h1>` on {page}\'s home page be? Judge {browser} banged the gavel.',
      'First witness: `body { color: white; }`. "I set the color for the whole body. Everything inside inherits it, the h1 included." The judge nodded. "Noted. That\'s the color, unless someone speaks to the h1 directly."',
      'Up jumped `h1 { color: gray; }`. "I\'m talking to the h1 directly." "Then you beat an inherited color," ruled the judge. Gray.',
      'A second `h1 { color: white; }` stood up, further down in styles.css. "Same kind of selector as the last one, but I came later." The judge: "Equal specificity? Then the last one to speak wins." White again.',
      'From the very top of the file, `.title { color: gold; }` raised a hand. "I came earlier, but I\'m a class, and that h1 has class="title"." The judge didn\'t hesitate. "More specific beats later. A class outranks a plain tag." Gold.',
      'Finally, a voice from the tag itself: `style="color: green"`. An inline style. The courtroom went quiet. "Written right on the element," said the judge. "That outranks the whole stylesheet." Green.',
      '{css} sighed from the gallery. "Remember, every property gets its own trial. The font-size case is next door."'
    ],
    reveal: [
      ['browser', 'the browser, which settles every clash with the same rules'],
      ['css', 'styles.css, where most of the competing rules live'],
      ['page', 'the HTML page whose <h1 class="title"> is being styled']
    ],
    code: '.title { color: gold; }   /* top of file, but a class */\nbody   { color: white; }\nh1     { color: gray; }\nh1     { color: white; }\n\n<h1 class="title" style="color: green">Our Home</h1>',
    moral: 'When rules clash: the more specific rule wins (inline > id > class > tag). If they tie, the later rule wins. If nobody sets the property, it is inherited from the parent or falls back to the browser default.'
  }
};

var ROLES = {
  page: { input: 'castPage', def: 'Paige', label: 'the page' },
  link: { input: 'castLink', def: 'Linc', label: 'the link' },
  css: { input: 'castCss', def: 'Cass', label: 'the stylesheet' },
  browser: { input: 'castBrowser', def: 'Bea', label: 'the browser' }
};

/* ---------- quiz: answer is always options[0]; options get shuffled ---------- */
var QUIZ = [
  { c: 'tags', q: 'Which line correctly makes a paragraph?', o: ['`<p>Hello</p>`', '`<p>Hello<p>`', '`</p>Hello<p>`', '`<paragraph>Hello</paragraph>`'], e: 'The closing tag is the same word with a slash in front: `</p>`.' },
  { c: 'tags', q: 'Which of these tags does NOT get a closing tag?', o: ['`<img>`', '`<p>`', '`<a>`', '`<h1>`'], e: 'An image holds no content inside it, so `<img>` stands alone. So do `<br>`, `<meta>` and `<link>`.' },
  { c: 'tags', q: 'Which nesting is correct?', o: ['`<p><a href="Me.html">Me</a></p>`', '`<p><a href="Me.html">Me</p></a>`', '`<a><p href="Me.html">Me</a></p>`', '`<p><a href="Me.html">Me</p>`'], e: 'Boxes inside boxes: close the inner `<a>` before the outer `<p>`.' },
  { c: 'tags', q: 'In `<img src="img/Me.png" alt="Me">`, what are `src` and `alt`?', o: ['Attributes', 'Tags', 'Selectors', 'Folders'], e: 'Attributes sit inside the opening tag as name="value" and give the element extra information.' },
  { c: 'headbody', q: 'Where does the text inside `<title>` show up?', o: ['On the browser tab', 'As the big heading at the top of the page', 'In the footer', 'Nowhere at all'], e: 'The title lives in the head, so it isn\'t drawn on the page. It shows on the tab, in bookmarks and in search results. Use `<h1>` for the on-page heading.' },
  { c: 'headbody', q: 'Where does `<link rel="stylesheet" href="styles.css">` belong?', o: ['In the `<head>`', 'In the `<body>`, just before `</body>`', 'Inside the `<nav>`', 'Inside styles.css'], e: 'The link line is information about the page, not visible content, so it goes in the head.' },
  { c: 'headbody', q: 'Which of these belongs in the `<body>`?', o: ['The `<nav>` menu', '`<title>`', '`<meta charset="utf-8">`', 'The stylesheet `<link>`'], e: 'The body holds everything a visitor sees, and the menu is visible.' },
  { c: 'links', q: 'In `<a href="Adrian.html">Meet Adrian</a>`, what does the visitor click?', o: ['The words "Meet Adrian"', 'The words "Adrian.html"', 'The word "href"', 'Nothing until you add an image'], e: 'Whatever is between `<a>` and `</a>` is what you click. The href is where it goes.' },
  { c: 'links', q: 'You want to link to Gonzaga\'s website. Which works?', o: ['`<a href="https://www.gonzaga.edu">`', '`<a href="www.gonzaga.edu">`', '`<a href="gonzaga">`', '`<a src="https://www.gonzaga.edu">`'], e: 'Without https:// the browser looks for a file named "www.gonzaga.edu" in your folder. And links use href, not src.' },
  { c: 'links', q: 'How do you turn an image into a menu button?', o: ['Put the `<img>` between `<a href="…">` and `</a>`', 'Add `href` to the `<img>` tag', 'Put the `<a>` inside the `<img>`', 'Add `link="yes"` to the image'], e: 'The `<a>` wraps whatever should be clickable, and that can be an image.' },
  { c: 'links', q: 'The file is `Me.html` but the link says `href="me.html"`. On GitHub Pages, what happens?', o: ['A 404: GitHub Pages is case-sensitive', 'It works, because capitals never matter', 'The browser fixes the capital automatically', 'It opens index.html instead'], e: 'It may work on your laptop, but the live site treats Me.html and me.html as different files.' },
  { c: 'paths', q: 'A page in the main site folder uses `img/Me.png`. Where does the browser look?', o: ['In the img folder next to the page', 'On your Desktop', 'At the top of the internet', 'In the folder above the page'], e: 'Relative paths start in the page\'s own folder: go into img, then find Me.png.' },
  { c: 'paths', q: '`notes/week1.html` needs `styles.css`, which sits in the main site folder. Which href works?', o: ['`../styles.css`', '`styles.css`', '`notes/styles.css`', '`/notes/styles.css`'], e: 'The page lives in notes/, so first step up one folder with ../, then find styles.css.' },
  { c: 'paths', q: 'Why does `src="C:\\Users\\you\\Desktop\\Me.png"` break once the site is online?', o: ['It points to a file on your own computer, which visitors can\'t reach', 'Images can\'t be PNG files', 'Paths must start with C:/', 'The path is too long'], e: 'Copy the image into your site\'s img folder and use a relative path like `img/Me.png`.' },
  { c: 'paths', q: 'What does `../` mean in a path?', o: ['Go up one folder', 'Go into a folder named ".."', 'Always jump to the site\'s main folder', 'Stay in the same folder'], e: 'Each ../ climbs one level. `../../` climbs two.' },
  { c: 'stylesheet', q: 'Which line connects a page to its stylesheet?', o: ['`<link rel="stylesheet" href="styles.css">`', '`<a href="styles.css">`', '`<style src="styles.css">`', '`<css>styles.css</css>`'], e: '`<link>` with rel="stylesheet" and an href. `<a>` makes a clickable link instead.' },
  { c: 'stylesheet', q: 'You change the background color in styles.css. Which pages change?', o: ['Every page that links to styles.css', 'Only index.html', 'Only the page you have open', 'None, until you edit each page'], e: 'That is the whole point of one external stylesheet: change once, every linked page updates.' },
  { c: 'stylesheet', q: 'One page shows black Times New Roman on white, while the rest look branded. Most likely cause?', o: ['Its link line is missing, misspelled, or has the wrong path', 'Its `<h1>` is too big', 'The menu images are different sizes', 'CSS only works on index.html'], e: 'Unstyled = the browser couldn\'t load the stylesheet, so it fell back to its defaults.' },
  { c: 'stylesheet', q: 'In `h1 { color: #FFFFFF; }`, what is `h1`?', o: ['The selector', 'The property', 'The value', 'The attribute'], e: 'The selector picks which elements the rule applies to. `color` is the property, `#FFFFFF` is the value.' },
  { c: 'cascade', q: 'styles.css has `h1 { color: gray; }` and, later, `h1 { color: white; }`. What color is the h1?', o: ['White: same specificity, the later rule wins', 'Gray: the first rule wins', 'Both, striped', 'Black: they cancel out'], e: 'Equal specificity, so source order breaks the tie, and later wins.' },
  { c: 'cascade', q: 'With `body { color: white; }` and `p { color: black; }`, what color is a paragraph?', o: ['Black: a rule aimed at p beats an inherited color', 'White: body is the parent, so it wins', 'Gray, a mix of both', 'It depends on the font'], e: 'Inheritance only fills in when no rule targets the element directly.' },
  { c: 'cascade', q: 'For `<h1 class="title">`, the CSS has `.title { color: gold; }` first and `h1 { color: white; }` after it. Which wins?', o: ['Gold: a class is more specific than a tag', 'White: it comes later', 'White: tags always win', 'Neither: the browser default'], e: 'Specificity is checked before order. Order only breaks ties.' },
  { c: 'cascade', q: 'What does "inheritance" mean in CSS?', o: ['Some properties, like color and font, flow from a parent element down to its children', 'Pages copy each other\'s HTML', 'The newest file always wins', 'A page links to its parent page'], e: 'Set color or font-family on body and everything inside picks it up.' }
];

/* ---------- the pretend site folder (matches this repository) ---------- */
function F() { return { type: 'file' }; }
function D(children) { return { type: 'dir', children: children }; }
var SITE = D({
  'index.html': F(), 'Adrian.html': F(), 'Anselmo.html': F(), 'Me.html': F(), 'styles.css': F(),
  'img': D({ 'Our Home.png': F(), 'Adrian.png': F(), 'Anselmo.png': F(), 'Me.png': F() }),
  'notes': D({ 'week1.html': F() })
});
var NOTES = { 'notes': 'example folder', 'notes/week1.html': 'pretend page' };

/* ---------- debugger levels ---------- */
var GOOD_MENU = [
  '<nav>',
  '    <a href="index.html"><img src="img/Our Home.png" alt="Our Home"></a>',
  '    <a href="Adrian.html"><img src="img/Adrian.png" alt="Adrian"></a>',
  '    <a href="Anselmo.html"><img src="img/Anselmo.png" alt="Anselmo"></a>',
  '    <a href="Me.html"><img src="img/Me.png" alt="Me"></a>',
  '</nav>'
].join('\n');

var LEVELS = [
  {
    title: 'Capital trouble',
    file: 'index.html',
    brief: 'Two buttons work on your laptop but break on GitHub Pages. Make all four buttons show their picture and open the right page.',
    code: GOOD_MENU.replace('href="Adrian.html"', 'href="adrian.html"').replace('src="img/Me.png"', 'src="img/me.png"'),
    hints: ['GitHub Pages is case-sensitive: compare each name with the real file names in the folder.', 'Look at the Adrian link and the Me picture.']
  },
  {
    title: 'Lost in the folders',
    file: 'index.html',
    brief: 'Pictures are missing and one link leads nowhere. Every path here has a different problem.',
    code: GOOD_MENU.replace('img/Our Home.png', 'images/Our Home.png').replace('href="Adrian.html"', 'href="Adrian"').replace('img/Anselmo.png', 'img\\Anselmo.png').replace('img/Me.png', 'C:\\Users\\you\\Desktop\\Me.png'),
    hints: ['Peek at the site folder: what is the picture folder really called?', 'Web paths use forward slashes, and pages need their .html ending.', 'A path to C:\\Users only exists on your own laptop. Point at the copy in img/.']
  },
  {
    title: 'Punctuation problems',
    file: 'index.html',
    brief: 'The menu looks scrambled. A missing quote and a missing closing tag are hiding in here.',
    code: GOOD_MENU.replace('href="Adrian.html">', 'href="Adrian.html>').replace('alt="Anselmo"></a>', 'alt="Anselmo">'),
    hints: ['Count the quote marks on each line. Every opening " needs a closing ".', 'Every <a> needs its </a>.']
  },
  {
    title: 'The menu moved house',
    file: 'notes/week1.html',
    brief: 'This exact menu works on index.html. Now it has been pasted into notes/week1.html, one folder down, and nothing works. Fix every path.',
    code: GOOD_MENU,
    hints: ['This page lives in the notes folder. Paths now start from notes/.', 'Step up one folder first: ../ in front of every href and src.']
  },
  {
    title: 'Copy-paste chaos',
    file: 'Me.html',
    brief: 'Someone copied lines and edited them in a hurry. Each button should show the right picture, go to the matching page, and have alt text.',
    code: GOOD_MENU.replace('<a href="Anselmo.html"><img src="img/Anselmo.png"', '<a href="Adrian.html"><img src="img/Anselmo.png"').replace('<a href="Me.html"><img src="img/Me.png" alt="Me">', '<a herf="Me.html"><img src="img/Me.png">'),
    hints: ['Does every picture go to its own page? Check the Anselmo button.', 'Look closely at how "href" is spelled on the last line, and what that image is missing.']
  }
];

/* ---------- missing link line rounds ---------- */
var LINE_ROUNDS = [
  {
    title: 'The basics',
    brief: 'This page has no link line, so it loads with plain browser defaults. Type the line that connects it to the stylesheet.',
    file: 'Me.html',
    fs: D({ 'index.html': F(), 'Me.html': F(), 'styles.css': F(), 'img': D({ 'Me.png': F() }) }),
    css: 'styles.css',
    head: ['<meta charset="utf-8">', '<title>Me</title>', '@SLOT']
  },
  {
    title: 'One folder down',
    brief: 'This page lives inside the notes folder. The stylesheet does not.',
    file: 'notes/week1.html',
    fs: D({ 'index.html': F(), 'styles.css': F(), 'notes': D({ 'week1.html': F() }) }),
    css: 'styles.css',
    head: ['<meta charset="utf-8">', '<title>Week 1 notes</title>', '@SLOT']
  },
  {
    title: 'A css folder',
    brief: 'This site keeps its stylesheet in its own folder, under a different name.',
    file: 'index.html',
    fs: D({ 'index.html': F(), 'css': D({ 'brand.css': F() }), 'img': D({ 'logo.png': F() }) }),
    css: 'css/brand.css',
    head: ['<meta charset="utf-8">', '<title>Home</title>', '@SLOT']
  },
  {
    title: 'Spot the typo',
    brief: 'This page HAS a link line, and it\'s still unstyled. Type the corrected line.',
    file: 'Anselmo.html',
    fs: D({ 'index.html': F(), 'Anselmo.html': F(), 'styles.css': F() }),
    css: 'styles.css',
    broken: '<link rel="stylesheet" href="style.css">',
    head: ['<meta charset="utf-8">', '<title>Anselmo</title>', '@BROKEN']
  },
  {
    title: 'Something\'s missing',
    brief: 'The file name is right this time, but the browser still won\'t treat it as a stylesheet. Type the corrected line.',
    file: 'Adrian.html',
    fs: D({ 'index.html': F(), 'Adrian.html': F(), 'styles.css': F() }),
    css: 'styles.css',
    broken: '<link href="styles.css">',
    head: ['<meta charset="utf-8">', '<title>Adrian</title>', '@BROKEN']
  },
  {
    title: 'Both moved',
    brief: 'The page is in pages/, the stylesheet is in css/. Climb out, then climb in.',
    file: 'pages/about.html',
    fs: D({ 'index.html': F(), 'css': D({ 'theme.css': F() }), 'pages': D({ 'about.html': F() }) }),
    css: 'css/theme.css',
    head: ['<meta charset="utf-8">', '<title>About</title>', '@SLOT']
  }
];

/* =====================================================================
   2. HELPERS
   ===================================================================== */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
/* escape, then turn `backticks` into <code> */
function rich(s) {
  return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
}
var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function wait(ms) { return new Promise(function (r) { setTimeout(r, reduceMotion ? 0 : ms); }); }
function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}

/* ---------- saved progress ---------- */
var KEY = 'htmlStudyLab.v1';
var saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* private mode: fine */ } }
saved.debugDone = saved.debugDone || [];
saved.lineDone = saved.lineDone || [];
saved.quizBest = saved.quizBest || {};
saved.names = saved.names || {};

/* ---------- folder helpers ---------- */
function getNode(fs, path) {
  if (path === '') return fs;
  var n = fs, parts = path.split('/');
  for (var i = 0; i < parts.length; i++) {
    if (!n.children || !n.children[parts[i]]) return null;
    n = n.children[parts[i]];
  }
  return n;
}
function dirOf(p) { var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
function baseOf(p) { return p.slice(p.lastIndexOf('/') + 1); }
function join(dir, name) { return dir ? dir + '/' + name : name; }
function folderLabel(dir) { return dir === '' ? 'the main site folder' : 'the ' + baseOf(dir) + '/ folder'; }
function findFile(fs, name, prefix) {
  prefix = prefix || '';
  var kids = fs.children || {};
  for (var k in kids) {
    var p = join(prefix, k);
    if (kids[k].type === 'file' && k.toLowerCase() === name.toLowerCase()) return p;
    if (kids[k].type === 'dir') { var r = findFile(kids[k], name, p); if (r) return r; }
  }
  return null;
}
function findDir(fs, name, prefix) {
  prefix = prefix || '';
  var kids = fs.children || {};
  for (var k in kids) {
    if (kids[k].type !== 'dir') continue;
    var p = join(prefix, k);
    if (k === name) return p;
    var r = findDir(kids[k], name, p);
    if (r !== null) return r;
  }
  return null;
}
/* the shortest relative path from one file to another */
function relPath(fromFile, target) {
  var a = dirOf(fromFile) ? dirOf(fromFile).split('/') : [];
  var b = target.split('/');
  var i = 0;
  while (i < a.length && i < b.length - 1 && a[i] === b[i]) i++;
  var ups = a.length - i;
  var s = '';
  for (var u = 0; u < ups; u++) s += '../';
  return s + b.slice(i).join('/');
}

/* ---------- the path resolver: follows an href/src like a browser ---------- */
function resolvePath(fs, from, raw) {
  var href = (raw || '').trim();
  var start = dirOf(from);
  var steps = [{ at: from, text: 'Start on `' + from + '`.' }];
  function out(kind, message, extra) {
    var r = { kind: kind, steps: steps, message: message };
    if (extra) for (var k in extra) r[k] = extra[k];
    return r;
  }
  if (!href) return out('error', 'The path is empty, so this just points back at the same page.');
  if (/^mailto:/i.test(href)) return out('email', 'mailto: opens the visitor\'s email app, addressed to ' + (href.slice(7) || 'nobody') + '. No file is involved.');
  if (/^https?:\/\//i.test(href)) {
    steps.push({ at: from, text: 'It starts with `https://`, so this is a full web address.' });
    return out('external', 'The browser leaves your site and asks that server on the internet for the page. It never looks in your folder.');
  }
  if (/^[a-z]:[\\/]/i.test(href) || /^file:/i.test(href) || /^\/(users|home)\//i.test(href)) {
    steps.push({ at: from, text: 'This path points at a hard drive (`C:\\…`), not the site folder.', bad: true });
    return out('notfound', 'That is a file on YOUR computer. It may show up while you test on your laptop, but visitors (and GitHub Pages) can\'t reach your hard drive. Copy the file into the site folder and use a relative path, like img/Me.png.');
  }
  if (href.indexOf('\\') !== -1) {
    steps.push({ at: start, text: 'Found a backslash `\\`. Web paths only understand forward slashes.', bad: true });
    return out('notfound', 'Backslashes (\\) are a Windows habit and break on the web. Try: ' + href.replace(/\\/g, '/'));
  }
  if (href.charAt(0) === '/') {
    steps.push({ at: '', text: 'A leading `/` means "start at the very top of the web address", not at this page\'s folder.', bad: true });
    return out('notfound', 'Risky: on GitHub Pages your site lives one folder down (…github.io/repo-name/), so a leading / jumps above it and you get a 404. It only works when the site sits at the top of its own domain. Drop the leading / and the path works in both places.');
  }
  steps.push({ at: start, text: 'A relative path starts in the folder this page lives in: ' + folderLabel(start) + '.' });
  if (/^www\./i.test(href)) steps.push({ at: start, text: 'No `https://` in front, so "' + href.split('/')[0] + '" is treated as a FILE NAME here, not a website.', bad: true });

  var clean = href.split(/[?#]/)[0];
  var parts;
  try { parts = decodeURI(clean).split('/'); } catch (e) { parts = clean.split('/'); }
  var cur = start;
  for (var i = 0; i < parts.length; i++) {
    var seg = parts[i];
    var last = i === parts.length - 1;
    if (seg === '.' || (seg === '' && !last)) {
      if (seg === '.') steps.push({ at: cur, text: '`./` means "this same folder", so stay put.' });
      if (last) return out('notfound', 'The path ends at a folder, not a file. Add the file name.');
      continue;
    }
    if (seg === '..') {
      if (cur === '') {
        steps.push({ at: '', text: '`../` asks to climb above the main site folder, but nothing is up there.', bad: true });
        return out('notfound', 'Too many ../ for this page. You climbed right out of the site. Remove one ../.');
      }
      cur = dirOf(cur);
      steps.push({ at: cur, text: '`../` → climb up one folder, into ' + folderLabel(cur) + '.' });
      if (last) return out('notfound', 'The path ends at a folder, not a file. Add the file name.');
      continue;
    }
    if (seg === '' && last) return out('notfound', 'The path ends with /, which points at a folder, not a file. Add the file name after it.');

    var dirNode = getNode(fs, cur);
    var kids = (dirNode && dirNode.children) || {};
    var names = Object.keys(kids);
    var node = kids[seg];
    var p = join(cur, seg);
    if (!last) {
      if (node && node.type === 'dir') {
        cur = p;
        steps.push({ at: cur, text: '`' + seg + '/` → walk into the ' + seg + ' folder.' });
        continue;
      }
      var dirs = names.filter(function (n) { return kids[n].type === 'dir'; });
      var ciDir = dirs.filter(function (n) { return n.toLowerCase() === seg.toLowerCase(); })[0];
      steps.push({ at: cur, text: 'Look for a folder named `' + seg + '` in ' + folderLabel(cur) + '… none.', bad: true });
      var otherDir = findDir(fs, seg);
      return out('notfound', ciDir
        ? 'Close! The folder is "' + ciDir + '", not "' + seg + '". Capitals count on GitHub Pages.'
        : otherDir !== null
          ? 'There is no "' + seg + '" folder in ' + folderLabel(cur) + '. The ' + seg + ' folder is in ' + folderLabel(dirOf(otherDir)) + ', so from this page start with ' + relPath(from, otherDir + '/x').replace(/x$/, '') + '.'
          : 'There is no "' + seg + '" folder in ' + folderLabel(cur) + '. Folders here: ' + (dirs.length ? dirs.join(', ') : 'none') + '.');
    }
    if (node && node.type === 'file') {
      steps.push({ at: p, text: 'Found `' + seg + '`!', good: true });
      return out('found', 'Found it: ' + p, { target: p });
    }
    if (node && node.type === 'dir') {
      steps.push({ at: p, text: '`' + seg + '` is a folder, not a file.', bad: true });
      return out('notfound', 'That points at a folder. Add the file name inside it, e.g. ' + seg + '/' + (Object.keys(node.children)[0] || 'file') + '.');
    }
    steps.push({ at: cur, text: 'Look for `' + seg + '` in ' + folderLabel(cur) + '… not here.', bad: true });
    var stem = function (n) { return n.replace(/\.[^.]+$/, ''); };
    var ci = names.filter(function (n) { return n.toLowerCase() === seg.toLowerCase(); })[0];
    var noExt = names.filter(function (n) { return stem(n) === seg; })[0];
    var sameStem = names.filter(function (n) { return stem(n).toLowerCase() === stem(seg).toLowerCase(); })[0];
    var hint;
    if (ci) hint = 'Almost: the file is "' + ci + '" but the path says "' + seg + '". Capitals must match exactly on GitHub Pages.';
    else if (noExt) hint = 'Missing the ending? The file is "' + noExt + '".';
    else if (sameStem) hint = 'Check the ending: the file is "' + sameStem + '".';
    else {
      var where = findFile(fs, seg);
      if (where) hint = 'There IS a file called ' + baseOf(where) + ', but it lives in ' + folderLabel(dirOf(where)) + '. From this page the path would be ' + relPath(from, where) + '.';
      else {
        var files = names.filter(function (n) { return kids[n].type === 'file'; });
        hint = 'Files in ' + folderLabel(cur) + ': ' + (files.length ? files.join(', ') : 'none') + '.';
      }
    }
    return out('notfound', '404 Not Found. ' + hint);
  }
  return out('notfound', 'The path ends at a folder, not a file.');
}

/* ---------- folder tree drawing ---------- */
function icon(name, node) {
  if (node.type === 'dir') return '📁';
  if (/\.(png|jpe?g|gif|svg|webp)$/i.test(name)) return '🖼️';
  if (/\.css$/i.test(name)) return '🎨';
  return '📄';
}
function renderTree(fs, el, opts) {
  opts = opts || {};
  var notes = opts.notes || {};
  function li(name, node, path) {
    var label = path === '' ? 'site folder' : name + (node.type === 'dir' ? '/' : '');
    var note = notes[path] ? ' <span class="note">(' + esc(notes[path]) + ')</span>' : '';
    var html = '<li><span class="node ' + node.type + '" data-path="' + esc(path) + '"><span aria-hidden="true">' + icon(name, node) + '</span>' + esc(label) + note + '</span>';
    if (node.type === 'dir') {
      var keys = Object.keys(node.children).sort(function (a, b) {
        var da = node.children[a].type === 'dir', db = node.children[b].type === 'dir';
        return da === db ? 0 : da ? 1 : -1;
      });
      html += '<ul>' + keys.map(function (k) { return li(k, node.children[k], join(path, k)); }).join('') + '</ul>';
    }
    return html + '</li>';
  }
  el.innerHTML = '<ul class="tree">' + li('', fs, '') + '</ul>' + (opts.traveler ? '<div class="traveler" aria-hidden="true" style="opacity:0">href</div>' : '');
  if (opts.from) markNode(el, opts.from, 'from');
  if (opts.target) markNode(el, opts.target, 'target');
}
function nodeEl(el, path) {
  return $$('.node', el).filter(function (n) { return n.getAttribute('data-path') === path; })[0];
}
function markNode(el, path, cls) { var n = nodeEl(el, path); if (n) n.classList.add(cls); }

/* =====================================================================
   3. MODES
   ===================================================================== */

/* ---------- global concept picker ---------- */
var current = { id: saved.concept && CONCEPTS[saved.concept] ? saved.concept : 'paths', raw: '' };

function normalize(s) { return s.toLowerCase().replace(/[<>"'`]/g, ' ').replace(/\s+/g, ' ').trim(); }
function matchConcept(raw) {
  var s = raw.toLowerCase();
  if (/<\s*link\b|link rel|rel\s*=\s*"?stylesheet/.test(s)) return 'stylesheet';
  if (/<\s*a\b|a href/.test(s)) return 'links';
  if (/<\s*(head|body|title|meta)\b/.test(s)) return 'headbody';
  var n = normalize(raw);
  if (!n) return null;
  var best = null, bestScore = 0;
  ORDER.forEach(function (id) {
    var c = CONCEPTS[id];
    var names = c.aliases.concat([c.name.toLowerCase(), c.short.toLowerCase(), id]);
    names.forEach(function (a) {
      a = normalize(a);
      var score = 0;
      if (n === a) score = 100 + a.length;
      else if ((' ' + n + ' ').indexOf(' ' + a + ' ') !== -1) score = a.length + 10;
      else if (n.length > 2 && a.indexOf(n) === 0) score = n.length;
      if (score > bestScore) { bestScore = score; best = id; }
    });
  });
  return best;
}

function setupConceptBar() {
  var list = $('#conceptList');
  list.innerHTML = ORDER.map(function (id) { return '<option value="' + esc(CONCEPTS[id].name) + '">'; }).join('');
  var chips = $('#conceptChips');
  chips.innerHTML = ORDER.map(function (id) {
    return '<button type="button" class="chip" data-id="' + id + '" aria-pressed="false">' + esc(CONCEPTS[id].short) + '</button>';
  }).join('');
  chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    $('#conceptInput').value = '';
    setConcept(b.getAttribute('data-id'), '');
  });
  $('#conceptForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var raw = $('#conceptInput').value.trim();
    if (!raw) return;
    var id = matchConcept(raw);
    setConcept(id, raw);
  });
}

function setConcept(id, raw) {
  current = { id: id, raw: raw };
  if (id) { saved.concept = id; save(); }
  $$('#conceptChips .chip').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === id)); });
  var status = $('#conceptStatus');
  if (id) {
    var c = CONCEPTS[id];
    status.innerHTML = raw && normalize(raw) !== normalize(c.name)
      ? 'Showing <strong>' + esc(c.name) + '</strong> for “' + esc(raw) + '”.'
      : '';
  } else {
    status.innerHTML = 'No built-in lesson for “' + esc(raw) + '” yet. <strong>Listen</strong> still works; for the rest, pick a topic above.';
  }
  renderListen();
  renderStory();
  markRecommended();
  if (id) $('#quizFilter').value = id;
  if (quizState.filter !== $('#quizFilter').value) startQuiz();
}

function markRecommended() {
  var c = current.id && CONCEPTS[current.id];
  $$('.subtab').forEach(function (t) {
    $$('.rec, .sr-only', t).forEach(function (r) { r.remove(); });
    if (c && (c.see === t.getAttribute('data-sub') || c.practice === t.getAttribute('data-sub'))) {
      t.insertAdjacentHTML('beforeend', '<span class="rec" title="Suggested for ' + esc(c.short) + '"></span><span class="sr-only">(suggested)</span>');
    }
  });
}

/* ---------- tabs + #hash routing ---------- */
var MODES = ['listen', 'see', 'story', 'practice'];
var SUBS = { see: ['see-path', 'see-sheet', 'see-cascade'], practice: ['practice-quiz', 'practice-debug', 'practice-line'] };
var lastSub = { see: saved.seeSub || 'see-path', practice: saved.practiceSub || 'practice-quiz' };

function show(hash) {
  hash = (hash || '').replace('#', '');
  var mode = MODES.indexOf(hash) !== -1 ? hash : null;
  var sub = null;
  ['see', 'practice'].forEach(function (m) { if (SUBS[m].indexOf(hash) !== -1) { mode = m; sub = hash; } });
  if (!mode) mode = saved.mode || 'listen';
  saved.mode = mode;
  $$('.mode-tab').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-mode') === mode)); });
  MODES.forEach(function (m) { $('#' + m).hidden = m !== mode; });
  if (SUBS[mode]) {
    sub = sub || lastSub[mode];
    lastSub[mode] = sub;
    saved[mode + 'Sub'] = sub;
    $$('#' + mode + ' .subtab').forEach(function (t) { t.setAttribute('aria-selected', String(t.getAttribute('data-sub') === sub)); });
    SUBS[mode].forEach(function (s) { $('#' + s).hidden = s !== sub; });
    if (sub === 'see-sheet') requestAnimationFrame(drawSheetLines);
  }
  save();
}
function setupTabs() {
  $$('.mode-tab').forEach(function (t) {
    t.addEventListener('click', function () {
      var m = t.getAttribute('data-mode');
      history.replaceState(null, '', '#' + m);
      show(m);
    });
  });
  $$('.subtab').forEach(function (t) {
    t.addEventListener('click', function () {
      var s = t.getAttribute('data-sub');
      history.replaceState(null, '', '#' + s);
      show(s);
    });
  });
  window.addEventListener('hashchange', function () { show(location.hash); });
}

/* =================== LISTEN =================== */
var LEVEL_TEXT = {
  new: 'is brand new to HTML and has never written code before. Define every term the first time you use it.',
  some: 'has already built a small multi-page site and wants the idea to finally click. Skip the absolute basics, focus on the why.',
  review: 'is reviewing before a quiz. State each rule crisply and repeat the most testable ones.'
};
var ANGLE_TEXT = {
  analogy: 'Lead with the analogy in the notes and keep coming back to it. Give an everyday example before showing any code.',
  mistakes: 'Build the episode around the common mistakes. For each one, describe what the student would SEE on screen (a 404 page, a broken-image icon, an unstyled page) and exactly how to fix it.',
  code: 'Walk through the real example line by line, reading it aloud slowly and explaining what each part does.'
};

function genericConcept(raw) {
  return {
    name: raw,
    summary: 'Explain "' + raw + '" for a beginner web-design student. Keep it inside the scope of the course module: HTML tags, head vs body, links, relative file paths, one external stylesheet, and the CSS cascade.',
    points: ['What "' + raw + '" is, in one plain sentence.', 'Where it shows up in a small multi-page site (index.html, Me.html, styles.css, an img folder).', 'How to tell when it is working, and what it looks like when it is broken.'],
    analogy: 'Pick one everyday analogy and stick with it.',
    mistakes: ['The most common beginner mistake with "' + raw + '", and how to fix it.'],
    code: '(Use a short example from a simple site with index.html, Me.html, styles.css and an img folder.)',
    connects: 'Connect it back to tags, links, paths or the stylesheet wherever it fits.'
  };
}

function buildNotes(c) {
  return [
    'HTML STUDY NOTES: ' + c.name.toUpperCase(),
    'Course module: HTML-1 to HTML-3 (tags, head vs body, links, paths, the stylesheet, the cascade).',
    'Example site: index.html, Adrian.html, Anselmo.html, Me.html, styles.css, and an img folder with the menu pictures.',
    '',
    'THE BIG IDEA',
    c.summary,
    '',
    'KEY RULES',
    c.points.map(function (p) { return '- ' + p; }).join('\n'),
    '',
    'AN ANALOGY',
    c.analogy,
    '',
    'COMMON MISTAKES',
    c.mistakes.map(function (p) { return '- ' + p; }).join('\n'),
    '',
    'REAL EXAMPLE',
    c.code,
    '',
    'HOW IT CONNECTS',
    c.connects
  ].join('\n');
}

function buildPrompt(c, level, angle, quiz) {
  var lines = [
    'Make this episode only about "' + c.name + '" from the HTML study notes.',
    'The listener ' + LEVEL_TEXT[level],
    ANGLE_TEXT[angle],
    'Whenever you mention code, say the symbols out loud in words, for example "angle bracket p", "slash", "dot dot slash", "h-ref equals".',
    'Use the real file names from the notes (index.html, Me.html, styles.css, img/Me.png) so it sounds like the listener\'s own site.'
  ];
  if (quiz) lines.push('End with three quick check-yourself questions. After each one, pause for a moment, then give the answer and the reason.');
  lines.push('Keep it friendly and concrete. No jargon without a plain-English explanation.');
  return lines.join('\n');
}

function renderListen() {
  var c = current.id ? CONCEPTS[current.id] : genericConcept(current.raw || 'HTML basics');
  var level = $('#listenLevel').value, angle = $('#listenAngle').value, quiz = $('#listenQuiz').checked;
  $('#listenNotes').value = buildNotes(c);
  $('#listenPrompt').value = buildPrompt(c, level, angle, quiz);
  $('#listenTip').textContent = current.id
    ? 'Tip: one notebook can hold all six concepts. Add each concept\'s Block 1 as its own source, then change Block 2 to get a new episode.'
    : 'Tip: this concept isn\'t built in, so Block 1 is only an outline. Add your course page or slides as an extra source to give the hosts real material.';
}
function setupListen() {
  ['listenLevel', 'listenAngle', 'listenQuiz'].forEach(function (id) { $('#' + id).addEventListener('change', renderListen); });
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var ta = $('#' + b.getAttribute('data-copy'));
      var label = b.getAttribute('data-label') || b.textContent;
      b.setAttribute('data-label', label);
      var done = function () {
        b.textContent = 'Copied ✓ Now paste it';
        b.classList.add('copied');
        setTimeout(function () { b.textContent = label; b.classList.remove('copied'); }, 2200);
      };
      var fallback = function () {
        var d = ta.closest('details');
        if (d) d.open = true;
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* the text is selected, so the visitor can copy it */ }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done, fallback);
      } else fallback();
    });
  });
}

/* =================== SEE: a link finds a file =================== */
var PATH_PRESETS = [
  { from: 'index.html', href: 'img/Me.png', ok: true },
  { from: 'index.html', href: 'me.html', ok: false },
  { from: 'index.html', href: 'images/Me.png', ok: false },
  { from: 'notes/week1.html', href: '../styles.css', ok: true },
  { from: 'notes/week1.html', href: 'styles.css', ok: false },
  { from: 'index.html', href: 'C:\\Users\\you\\Desktop\\Me.png', ok: false }
];
var PAGES_IN_SITE = ['index.html', 'Adrian.html', 'Anselmo.html', 'Me.html', 'notes/week1.html'];
var pathRun = 0;

function setupPath() {
  $('#pathFrom').innerHTML = PAGES_IN_SITE.map(function (p) { return '<option>' + esc(p) + '</option>'; }).join('');
  $('#pathPresets').innerHTML = PATH_PRESETS.map(function (p, i) {
    return '<button type="button" class="chip" aria-pressed="false" data-i="' + i + '">' + esc(p.href) + '<span class="tag ' + (p.ok ? 'ok">✓ works' : 'no">✗ breaks') + '</span></button>';
  }).join('');
  $('#pathPresets').addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    $$('#pathPresets .chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
    var p = PATH_PRESETS[+b.getAttribute('data-i')];
    $('#pathFrom').value = p.from;
    $('#pathHref').value = p.href;
    runPath();
  });
  $('#pathGo').addEventListener('click', runPath);
  $('#pathHref').addEventListener('keydown', function (e) { if (e.key === 'Enter') runPath(); });
  $('#pathFrom').addEventListener('change', function () { resetPathStage(); });
  $('#pathHref').addEventListener('input', updatePathCode);
  resetPathStage();
}
function updatePathCode() {
  var h = $('#pathHref').value;
  var isImg = /\.(png|jpe?g|gif|svg|webp)$/i.test(h);
  var isCss = /\.css$/i.test(h);
  $('#pathCode').textContent = 'On ' + $('#pathFrom').value + ':  ' + (isImg ? '<img src="' + h + '" alt="">' : isCss ? '<link rel="stylesheet" href="' + h + '">' : '<a href="' + h + '">…</a>');
}
function resetPathStage() {
  renderTree(SITE, $('#pathTree'), { notes: NOTES, from: $('#pathFrom').value, traveler: true });
  $('#pathSteps').innerHTML = '<li>Click one of the examples above to start.</li>';
  $('#pathResult').hidden = true;
  updatePathCode();
}
function moveTraveler(wrap, path) {
  var t = $('.traveler', wrap), n = nodeEl(wrap, path);
  if (!t || !n) return;
  var wr = wrap.getBoundingClientRect(), nr = n.getBoundingClientRect();
  var x = nr.right - wr.left + 8, y = nr.top - wr.top + (nr.height - t.offsetHeight) / 2;
  var maxX = wrap.clientWidth - t.offsetWidth;
  if (x > maxX) x = Math.max(0, nr.left - wr.left - t.offsetWidth - 6);
  t.style.opacity = '1';
  t.style.transform = 'translate(' + x + 'px,' + y + 'px)';
}
async function runPath() {
  var run = ++pathRun;
  var from = $('#pathFrom').value, href = $('#pathHref').value;
  updatePathCode();
  var wrap = $('#pathTree');
  renderTree(SITE, wrap, { notes: NOTES, from: from, traveler: true });
  var list = $('#pathSteps'), res = $('#pathResult');
  list.innerHTML = '';
  res.hidden = true;
  var r = resolvePath(SITE, from, href);
  var t = $('.traveler', wrap);
  t.textContent = /\.(png|jpe?g|gif|svg|webp)$/i.test(href) ? 'src' : 'href';
  t.style.transition = 'none';
  moveTraveler(wrap, from);
  void t.offsetWidth;
  t.style.transition = '';
  for (var i = 0; i < r.steps.length; i++) {
    if (run !== pathRun) return;
    var s = r.steps[i];
    moveTraveler(wrap, s.at);
    $$('.node.visit', wrap).forEach(function (n) { n.classList.remove('visit'); });
    var n = nodeEl(wrap, s.at);
    if (n) n.classList.add(s.good ? 'found' : s.bad ? 'miss' : 'visit');
    list.insertAdjacentHTML('beforeend', '<li class="' + (s.good ? 'good' : s.bad ? 'bad' : '') + '">' + rich(s.text) + '</li>');
    await wait(950);
  }
  if (run !== pathRun) return;
  var good = r.kind === 'found';
  var info = r.kind === 'external' || r.kind === 'email';
  res.className = 'result ' + (good ? 'good' : info ? 'info' : 'bad');
  res.innerHTML = (good ? '✓ The browser found ' + esc(r.target) + '.' : info ? '↗ This one leaves your folder.' : '✗ Broken: the visitor gets ' + (/\.(png|jpe?g|gif|svg|webp)$/i.test(href) ? 'a broken-image icon.' : /\.css$/i.test(href) ? 'an unstyled page.' : 'a 404 page.')) +
    '<p>' + esc(good ? 'Path: ' + href + ' (from ' + from + ')' : r.message) + '</p>';
  res.hidden = false;
  if (!good && !info && !reduceMotion) { res.classList.remove('shake'); void res.offsetWidth; res.classList.add('shake'); }
}

/* =================== SEE: one stylesheet, four pages =================== */
var SHEET_PAGES = [
  { file: 'index.html', h1: 'Our Home' },
  { file: 'Adrian.html', h1: 'Adrian' },
  { file: 'Anselmo.html', h1: 'Anselmo' },
  { file: 'Me.html', h1: 'Get to know Me', extra: true }
];
function setupSheet() {
  $('#minis').innerHTML = SHEET_PAGES.map(function (p, i) {
    return '<div class="mini" data-i="' + i + '">' +
      '<div class="mini-name">' + esc(p.file) + '</div>' +
      '<label class="mini-toggle" title="&lt;link rel=&quot;stylesheet&quot; href=&quot;styles.css&quot;&gt;"><input type="checkbox" checked data-link="' + i + '">Linked to styles.css</label>' +
      (p.extra ? '<label class="mini-extra" title="&lt;style&gt;h1 { color: gold; }&lt;/style&gt;"><input type="checkbox" data-gold="' + i + '">Extra rule: gold heading</label>' : '') +
      '<div class="mini-page styled" id="mini' + i + '"><div class="mini-nav"><span>Home</span><span>Adrian</span><span>Anselmo</span><span>Me</span></div>' +
      '<div class="mini-h1">' + esc(p.h1) + '</div><div class="mini-p">Three roommates, one apartment.</div></div></div>';
  }).join('');
  ['sBg', 'sInk', 'sFont', 'sNav', 'sAlign'].forEach(function (id) {
    $('#' + id).addEventListener('input', broadcast);
    $('#' + id).addEventListener('change', broadcast);
  });
  $('#minis').addEventListener('change', function (e) {
    var link = e.target.getAttribute('data-link'), gold = e.target.getAttribute('data-gold');
    if (link !== null) {
      var page = $('#mini' + link);
      page.classList.toggle('styled', e.target.checked);
      applyVars(page);
      flash(page);
      drawSheetLines();
      countLinked(e.target.checked ? SHEET_PAGES[link].file + ' is linked again, so it matches the others.' : 'Without its <link> line, ' + SHEET_PAGES[link].file + ' can\'t find styles.css, so the browser shows its plain default look.');
    }
    if (gold !== null) {
      var pg = $('#mini' + gold);
      pg.classList.toggle('gold', e.target.checked);
      flash(pg);
      countLinked(e.target.checked ? 'Me.html now has its own extra rule, h1 { color: gold; }. It comes after styles.css, so it wins, but only on this one page.' : 'The extra rule is gone. Me.html matches the rest again.');
    }
  });
  window.addEventListener('resize', drawSheetLines);
  if (window.ResizeObserver) new ResizeObserver(drawSheetLines).observe($('#sheetStage'));
  $$('.mini-page').forEach(applyVars);
  countLinked();
}
function sheetValues() {
  return { bg: $('#sBg').value, ink: $('#sInk').value, font: $('#sFont').value, nav: $('#sNav').value, align: $('#sAlign').value };
}
function applyVars(page) {
  var v = sheetValues();
  page.style.setProperty('--s-bg', v.bg);
  page.style.setProperty('--s-ink', v.ink);
  page.style.setProperty('--s-font', v.font);
  page.style.setProperty('--s-nav', v.nav);
  page.style.setProperty('--s-align', v.align);
}
function flash(page) { page.classList.remove('flash'); void page.offsetWidth; page.classList.add('flash'); }
function linkedIndexes() { return $$('[data-link]').filter(function (c) { return c.checked; }).map(function (c) { return +c.getAttribute('data-link'); }); }
function countLinked(msg) {
  var n = linkedIndexes().length;
  $('#sheetCount').textContent = msg || (n + ' of 4 pages link to styles.css. Change one rule above and ' + (n === 1 ? '1 page updates.' : n + ' pages update.'));
}
var broadcastTimer = null;
function broadcast() {
  clearTimeout(broadcastTimer);
  broadcastTimer = setTimeout(function () {
    var idx = linkedIndexes();
    var paths = $$('#sheetLines path');
    idx.forEach(function (i) {
      var page = $('#mini' + i);
      if (reduceMotion || !paths[i]) { applyVars(page); flash(page); return; }
      pulse(paths[i], function () { applyVars(page); flash(page); });
    });
    // unlinked pages keep their values ready, but they don't show them
    SHEET_PAGES.forEach(function (p, i) { if (idx.indexOf(i) === -1) applyVars($('#mini' + i)); });
    countLinked('One edit in styles.css → ' + idx.length + (idx.length === 1 ? ' page' : ' pages') + ' updated. ' + (idx.length < 4 ? (4 - idx.length) + ' unlinked ' + (4 - idx.length === 1 ? 'page' : 'pages') + ' stayed plain.' : 'No page was edited.'));
  }, 120);
}
function pulse(path, done) {
  var svg = $('#sheetLines');
  var len = path.getTotalLength();
  var dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  dot.setAttribute('r', '6');
  svg.appendChild(dot);
  var t0 = null, dur = 650;
  function step(ts) {
    if (!t0) t0 = ts;
    var k = Math.min(1, (ts - t0) / dur);
    var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    var pt = path.getPointAtLength(len * e);
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
    if (k < 1) requestAnimationFrame(step);
    else { dot.remove(); done(); }
  }
  requestAnimationFrame(step);
}
function drawSheetLines() {
  var stage = $('#sheetStage');
  if (!stage || stage.offsetParent === null) return;
  var svg = $('#sheetLines');
  var sr = stage.getBoundingClientRect();
  var cr = $('#cssCard').getBoundingClientRect();
  var x1 = cr.left + cr.width / 2 - sr.left, y1 = cr.bottom - sr.top;
  var linked = linkedIndexes();
  svg.innerHTML = $$('.mini').map(function (m, i) {
    var r = m.getBoundingClientRect();
    var x2 = r.left + r.width / 2 - sr.left, y2 = r.top - sr.top;
    var my = (y1 + y2) / 2;
    return '<path class="' + (linked.indexOf(i) !== -1 ? 'on' : 'off') + '" d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + my + ' ' + x2 + ' ' + my + ' ' + x2 + ' ' + y2 + '"/>';
  }).join('');
}

/* =================== SEE: the cascade =================== */
var CASCADE = [
  { say: 'No CSS yet. The browser uses its own defaults: black text on white and a big bold heading. Press <strong>Next rule</strong> to start adding CSS.' },
  { rule: { src: 'styles.css · line 1', sel: 'body', spec: 1, order: 1, color: '#ffffff', bg: '#1e3a8a', text: 'body { color: white; background: #1e3a8a; }' },
    say: '<code>body</code> sets the color to white. The h1 and the p have no color rule of their own, so they <strong>inherit</strong> white from their parent, body.' },
  { rule: { src: 'styles.css · line 8', sel: 'h1', spec: 1, order: 8, color: '#b9b9b9', text: 'h1 { color: gray; }' },
    say: 'A rule aimed <strong>directly</strong> at h1 beats an inherited color. The h1 turns gray. The p still inherits white from body.' },
  { rule: { src: 'styles.css · line 20', sel: 'h1', spec: 1, order: 20, color: '#ffffff', text: 'h1 { color: white; }' },
    say: 'Another h1 rule with the <strong>same specificity</strong>, but later in the file. Tie, so <strong>the later rule wins</strong>. White again.' },
  { rule: { src: '<style> in the head, after the <link> line', sel: 'h1', spec: 1, order: 100, color: '#ffd166', text: 'h1 { color: gold; }' },
    say: 'A <code>&lt;style&gt;</code> block placed after the <code>&lt;link&gt;</code> line is read after all of styles.css. Same specificity, later, so gold.' },
  { rule: { src: 'styles.css · line 0, the very top', sel: '.title', spec: 10, order: 0, color: '#8fd3ff', text: '.title { color: lightblue; }' },
    say: 'This rule sits at the very <strong>top</strong> of styles.css, earlier than everything. But <code>.title</code> is a class, and the h1 has <code>class="title"</code>. A class is more specific than a tag, and <strong>specificity beats order</strong>. Light blue.' },
  { rule: { src: 'style="" attribute on the <h1> itself', sel: 'inline', spec: 1000, order: 1000, color: '#b8f5a0', text: 'style="color: lightgreen"' },
    say: 'An <strong>inline style</strong> written on the element beats every stylesheet rule. Light green. (That power is exactly why we keep styles in styles.css instead: inline styles are hard to override.)' }
];
var cascadeStep = 0;
function setupCascade() {
  $('#cascadeNext').addEventListener('click', function () { if (cascadeStep < CASCADE.length - 1) { cascadeStep++; renderCascade(); } });
  $('#cascadeBack').addEventListener('click', function () { if (cascadeStep > 0) { cascadeStep--; renderCascade(); } });
  $('#cascadeReset').addEventListener('click', function () { cascadeStep = 0; renderCascade(); });
  renderCascade();
}
function renderCascade() {
  var active = CASCADE.slice(1, cascadeStep + 1).map(function (s) { return s.rule; });
  var h1Rules = active.filter(function (r) { return r.sel !== 'body'; });
  var winner = h1Rules.slice().sort(function (a, b) { return (b.spec - a.spec) || (b.order - a.order); })[0];
  var body = active.filter(function (r) { return r.sel === 'body'; })[0];
  var h1Color = winner ? winner.color : body ? body.color : '#111111';
  var pColor = body ? body.color : '#111111';
  var bg = body ? body.bg : '#ffffff';

  var sorted = active.slice().sort(function (a, b) { return a.order - b.order; });
  $('#cascadeRules').innerHTML = sorted.length ? sorted.map(function (r) {
    var cls, verdict;
    if (r.sel === 'body') {
      cls = 'inherit';
      verdict = winner ? 'h1 ignores this (it has its own rule). p inherits it.' : 'Inherited by the h1 and the p.';
    } else if (r === winner) {
      cls = 'win'; verdict = 'WINS the h1 color';
    } else {
      cls = 'lose';
      verdict = 'Loses: ' + (winner.spec > r.spec ? 'less specific than ' + (winner.sel === 'inline' ? 'an inline style' : winner.sel) : 'same specificity, but earlier');
    }
    return '<li class="' + cls + '"><div class="src">' + esc(r.src) + '</div><code>' + esc(r.text) + '</code><div class="verdict">' + esc(verdict) + '</div></li>';
  }).join('') : '<li class="empty">No CSS rules yet. Only browser defaults.</li>';

  var inline = active.some(function (r) { return r.sel === 'inline'; });
  $('#cascadeHtml').textContent = '<body>\n  <h1 class="title"' + (inline ? ' style="color: lightgreen"' : '') + '>Our Home</h1>\n  <p>Three roommates, one apartment.</p>\n</body>';
  var page = $('#cascadePage');
  page.style.background = bg;
  page.style.fontFamily = body ? 'system-ui, sans-serif' : '';
  $('#cpH1').style.color = h1Color;
  $('#cpP').style.color = pColor;
  var h = $('#cpH1'); h.classList.remove('bump'); void h.offsetWidth; h.classList.add('bump');
  $('#cascadeSay').innerHTML = CASCADE[cascadeStep].say;
  $('#cascadeCount').textContent = 'Step ' + (cascadeStep + 1) + ' of ' + CASCADE.length;
  $('#cascadeBack').disabled = cascadeStep === 0;
  $('#cascadeNext').disabled = cascadeStep === CASCADE.length - 1;
}

/* =================== STORY =================== */
function castNames() {
  var out = {};
  Object.keys(ROLES).forEach(function (k) {
    var v = $('#' + ROLES[k].input).value.trim();
    out[k] = v || ROLES[k].def;
  });
  return out;
}
function fillNames(s, names, html) {
  return s.replace(/\{(page|link|css|browser)\}/g, function (m, k) {
    return html ? '<span class="cast-name cast-' + k + '">' + esc(names[k]) + '</span>' : names[k];
  });
}
var speaking = false;
function renderStory() {
  var out = $('#storyOut');
  stopSpeaking();
  if (!current.id) {
    out.innerHTML = '<p class="story-empty">There\'s no story for “' + esc(current.raw) + '” yet. Pick one of the six concepts above: ' +
      ORDER.map(function (id) { return esc(CONCEPTS[id].short); }).join(', ') + '.</p>';
    return;
  }
  var st = STORIES[current.id], names = castNames();
  out.innerHTML =
    '<h3>' + esc(st.title) + '</h3>' +
    '<p class="kicker">Starring ' +
      st.cast.map(function (k) { return '<span class="cast-name cast-' + k + '">' + esc(names[k]) + '</span> (' + ROLES[k].label + ')'; }).join(', ') + '</p>' +
    st.paras.map(function (p) { return '<p>' + fillNames(rich(p), names, true) + '</p>'; }).join('') +
    '<div class="moral"><strong>The lesson</strong>' + esc(st.moral) + '</div>' +
    '<div class="story-actions"><button type="button" class="btn" id="storyRead">🔊 Read it to me</button>' +
    '<button type="button" class="btn primary" id="storyQuiz">Quiz me on this ▶</button></div>' +
    '<details class="more inline"><summary>Who is who, and the real code</summary><h4>Who is who</h4><ul>' +
      st.reveal.map(function (r) { return '<li><span class="cast-name cast-' + r[0] + '">' + esc(names[r[0]]) + '</span> is ' + esc(r[1]) + '.</li>'; }).join('') +
    '</ul><h4>The code behind the story</h4><pre>' + esc(st.code) + '</pre></details>';
  var read = $('#storyRead');
  if (!('speechSynthesis' in window)) read.hidden = true;
  read.addEventListener('click', function () {
    if (speaking) { stopSpeaking(); return; }
    var text = st.title + '. ' + st.paras.map(function (p) { return fillNames(p, names, false).replace(/`/g, ''); }).join(' ') + ' The rule: ' + st.moral;
    var u = new SpeechSynthesisUtterance(text);
    u.rate = 1;
    u.onend = u.onerror = function () { speaking = false; read.textContent = '🔊 Read it to me'; };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    speaking = true;
    read.textContent = '⏹ Stop reading';
  });
  $('#storyQuiz').addEventListener('click', function () {
    $('#quizFilter').value = current.id;
    startQuiz();
    history.replaceState(null, '', '#practice-quiz');
    show('practice-quiz');
    window.scrollTo({ top: $('#practice').offsetTop - 10, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
}
function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  speaking = false;
  var b = $('#storyRead');
  if (b) b.textContent = '🔊 Read it to me';
}
function setupStory() {
  Object.keys(ROLES).forEach(function (k) {
    var inp = $('#' + ROLES[k].input);
    inp.value = saved.names[k] || '';
    inp.addEventListener('input', function () {
      saved.names[k] = inp.value.trim();
      save();
      renderStory();
    });
  });
}

/* =================== PRACTICE: progress line =================== */
function renderProgress() {
  var best = saved.quizBest.all;
  $('#progressLine').textContent = 'Your progress: menu levels ' + saved.debugDone.length + ' of ' + LEVELS.length +
    ' · stylesheet rounds ' + saved.lineDone.length + ' of ' + LINE_ROUNDS.length +
    (best ? ' · best quiz ' + best : '') + '. Saved in this browser.';
  renderPills('#debugPills', LEVELS.length, saved.debugDone, debugLevel, loadLevel);
  renderPills('#linePills', LINE_ROUNDS.length, saved.lineDone, lineRound, loadRound);
}
function renderPills(sel, n, done, cur, onPick) {
  var el = $(sel);
  var html = '';
  for (var i = 0; i < n; i++) {
    html += '<button type="button" class="pill' + (done.indexOf(i) !== -1 ? ' done' : '') + '" aria-current="' + (i === cur) + '" aria-label="Level ' + (i + 1) + (done.indexOf(i) !== -1 ? ', solved' : '') + '">' + (done.indexOf(i) !== -1 ? '✓' : i + 1) + '</button>';
  }
  el.innerHTML = html;
  $$('.pill', el).forEach(function (b, i) { b.onclick = function () { onPick(i); }; });
}
function markDone(list, i) { if (list.indexOf(i) === -1) { list.push(i); save(); } }

/* =================== PRACTICE: quiz =================== */
var quizState = { filter: null, qs: [], i: 0, score: 0, missed: [], answered: false };
function setupQuiz() {
  $('#quizFilter').innerHTML = '<option value="all">All six concepts</option>' + ORDER.map(function (id) {
    return '<option value="' + id + '">' + esc(CONCEPTS[id].name) + '</option>';
  }).join('');
  $('#quizFilter').addEventListener('change', startQuiz);
}
function startQuiz() {
  var f = $('#quizFilter').value;
  var pool = QUIZ.filter(function (q) { return f === 'all' || q.c === f; });
  var qs = shuffle(pool);
  if (f === 'all') qs = qs.slice(0, 10);
  quizState = { filter: f, qs: qs, i: 0, score: 0, missed: [], answered: false };
  renderQuestion();
}
function renderQuestion() {
  var s = quizState, body = $('#quizBody');
  $('#quizScore').textContent = 'Score: ' + s.score + ' / ' + s.qs.length;
  if (s.i >= s.qs.length) {
    var key = s.filter;
    var prev = saved.quizBest[key];
    var prevN = prev ? parseInt(prev, 10) : -1;
    if (s.score > prevN) { saved.quizBest[key] = s.score + '/' + s.qs.length; save(); }
    var pct = s.score / s.qs.length;
    body.innerHTML = '<div class="quiz-end"><h3>' + s.score + ' out of ' + s.qs.length + (pct === 1 ? ': perfect!' : pct >= .7 ? ': solid.' : ': keep going.') + '</h3>' +
      (s.missed.length ? '<p>Worth another look:</p><ul>' + s.missed.map(function (q) {
        return '<li>' + rich(q.q) + ' <button type="button" class="btn" data-story="' + q.c + '">Story</button> <button type="button" class="btn" data-see="' + CONCEPTS[q.c].see + '">See it</button></li>';
      }).join('') + '</ul>' : '<p>Nothing missed. Try the debugger next.</p>') +
      '<div class="btn-row"><button type="button" class="btn primary" id="quizAgain">Another round</button></div></div>';
    $('#quizAgain').onclick = startQuiz;
    $$('[data-story]', body).forEach(function (b) { b.onclick = function () { setConcept(b.getAttribute('data-story'), ''); history.replaceState(null, '', '#story'); show('story'); }; });
    $$('[data-see]', body).forEach(function (b) { b.onclick = function () { var t = b.getAttribute('data-see'); history.replaceState(null, '', '#' + t); show(t); }; });
    renderProgress();
    return;
  }
  var q = s.qs[s.i];
  var opts = shuffle(q.o.map(function (o, k) { return { text: o, right: k === 0 }; }));
  body.innerHTML = '<p class="q-count">Question ' + (s.i + 1) + ' of ' + s.qs.length + ' · ' + esc(CONCEPTS[q.c].short) + '</p>' +
    '<div class="q-bar" aria-hidden="true"><span style="width:' + Math.round(s.i / s.qs.length * 100) + '%"></span></div>' +
    '<p class="q-text">' + rich(q.q) + '</p><div class="opts">' +
    opts.map(function (o, k) { return '<button type="button" class="opt" data-k="' + k + '">' + rich(o.text) + '</button>'; }).join('') +
    '</div><div id="quizExplain"></div>';
  $$('.opt', body).forEach(function (b) {
    b.onclick = function () {
      if (s.answered) return;
      s.answered = true;
      var o = opts[+b.getAttribute('data-k')];
      if (o.right) s.score++; else s.missed.push(q);
      $$('.opt', body).forEach(function (x) {
        x.disabled = true;
        if (opts[+x.getAttribute('data-k')].right) x.classList.add('right');
      });
      if (!o.right) b.classList.add('wrong');
      $('#quizExplain').innerHTML = '<div class="explain"><strong class="' + (o.right ? 'ok">Right.' : 'no">Not quite.') + '</strong> ' + rich(q.e) + '</div>' +
        '<div class="btn-row"><button type="button" class="btn primary" id="quizNext">' + (s.i === s.qs.length - 1 ? 'See my score' : 'Next question') + ' ▶</button></div>';
      $('#quizScore').textContent = 'Score: ' + s.score + ' / ' + s.qs.length;
      var next = $('#quizNext');
      next.onclick = function () { s.i++; s.answered = false; renderQuestion(); };
      next.focus();
    };
  });
}

/* =================== PRACTICE: broken-menu debugger =================== */
var debugLevel = 0, hintIndex = 0, debugTimer = null;
var MENU_PAGES = ['index.html', 'Adrian.html', 'Anselmo.html', 'Me.html'];
var IMG_FOR = { 'index.html': 'Our Home.png', 'Adrian.html': 'Adrian.png', 'Anselmo.html': 'Anselmo.png', 'Me.html': 'Me.png' };
var ALLOWED_A = ['href', 'target', 'title', 'class', 'id', 'rel'];

function setupDebugger() {
  var ta = $('#debugCode');
  ta.addEventListener('input', function () { clearTimeout(debugTimer); debugTimer = setTimeout(checkMenu, 250); syncGutter(); });
  ta.addEventListener('scroll', function () { $('#debugGutter').scrollTop = ta.scrollTop; });
  ta.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey && ta.selectionStart === ta.selectionEnd) {
      e.preventDefault();
      var p = ta.selectionStart;
      ta.value = ta.value.slice(0, p) + '    ' + ta.value.slice(p);
      ta.selectionStart = ta.selectionEnd = p + 4;
      checkMenu();
    }
  });
  $('#debugReset').onclick = function () { loadLevel(debugLevel); };
  $('#debugHint').onclick = function () {
    var h = LEVELS[debugLevel].hints;
    $('#debugHintText').textContent = 'Hint ' + (Math.min(hintIndex, h.length - 1) + 1) + ': ' + h[Math.min(hintIndex, h.length - 1)];
    hintIndex++;
  };
  $('#debugShow').onclick = function () {
    var lv = LEVELS[debugLevel];
    ta.value = lv.file.indexOf('/') !== -1 ? GOOD_MENU.replace(/(href|src)="/g, '$1="../') : GOOD_MENU;
    $('#debugHintText').textContent = 'Here is a working version. Compare it line by line with the original (Reset level brings that back).';
    checkMenu(true);
  };
  $('#debugPreview').addEventListener('click', function (e) {
    var b = e.target.closest('.menu-item');
    if (b) $('#debugClick').innerHTML = b.getAttribute('data-msg');
  });
  loadLevel(Math.min(saved.debugLevel || 0, LEVELS.length - 1));
}
function loadLevel(i) {
  debugLevel = i;
  hintIndex = 0;
  saved.debugLevel = i; save();
  var lv = LEVELS[i];
  $('#debugTitle').textContent = 'Level ' + (i + 1) + ': ' + lv.title;
  $('#debugBrief').textContent = lv.brief;
  $('#debugFile').textContent = lv.file;
  $('#debugCode').value = lv.code;
  $('#debugHintText').textContent = '';
  $('#debugClick').textContent = 'Click a menu button to see where it goes.';
  renderTree(SITE, $('#debugTree'), { notes: NOTES, from: lv.file });
  checkMenu();
  renderProgress();
}
function syncGutter(bad) {
  var n = $('#debugCode').value.split('\n').length;
  bad = bad || [];
  var html = '';
  for (var i = 1; i <= n; i++) html += '<div' + (bad.indexOf(i) !== -1 ? ' class="err"' : '') + '>' + i + '</div>';
  $('#debugGutter').innerHTML = html;
  $('#debugGutter').scrollTop = $('#debugCode').scrollTop;
}
function editDistance(a, b) {
  var d = [], i, j;
  for (i = 0; i <= a.length; i++) d[i] = [i];
  for (j = 0; j <= b.length; j++) d[0][j] = j;
  for (i = 1; i <= a.length; i++) {
    for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
function stemOf(name) { return name.replace(/\.[^.]+$/, ''); }

function checkMenu(fromShow) {
  var lv = LEVELS[debugLevel];
  var code = $('#debugCode').value;
  var lines = code.split('\n');
  var issues = [];
  var oddLines = [];
  /* on a line with a missing quote, everything else is a side effect: report only the quote */
  function add(line, msg, isQuote) {
    if (!isQuote && line && oddLines.indexOf(line) !== -1) return;
    issues.push({ line: line, msg: msg });
  }
  var linkErrors = 0;

  lines.forEach(function (ln, i) {
    var q = (ln.match(/"/g) || []).length;
    if (q % 2) { oddLines.push(i + 1); add(i + 1, 'Odd number of quote marks. One is missing, so an attribute swallows the text after it.', true); }
  });
  var aLines = [];
  lines.forEach(function (ln, i) { var m = ln.match(/<a\b/gi); if (m) m.forEach(function () { aLines.push(i + 1); }); });
  var totalOpen = (code.match(/<a\b/gi) || []).length, totalClose = (code.match(/<\/a\s*>/gi) || []).length;
  if (totalOpen > totalClose) {
    var flagged = 0;
    lines.forEach(function (ln, i) {
      var opens = (ln.match(/<a\b/gi) || []).length, closes = (ln.match(/<\/a\s*>/gi) || []).length;
      if (opens > closes) { flagged++; add(i + 1, 'This <code>&lt;a&gt;</code> is never closed. Add <code>&lt;/a&gt;</code> after the image.'); }
    });
    if (!flagged) add(0, 'One <code>&lt;a&gt;</code> is never closed with <code>&lt;/a&gt;</code>.');
  }
  if (!/<nav\b/i.test(code) || !/<\/nav\s*>/i.test(code)) add(0, 'The menu should be wrapped in <code>&lt;nav&gt;</code> … <code>&lt;/nav&gt;</code>.');

  var doc = new DOMParser().parseFromString('<!DOCTYPE html><html><body>' + code + '</body></html>', 'text/html');
  var anchors = $$('a', doc);
  var items = [];
  var linkedPages = {};

  anchors.forEach(function (a, idx) {
    var line = aLines[idx] || 0;
    var item = { alt: '', img: null, imgOk: false, dest: null, destOk: false, msg: [] };
    Array.prototype.forEach.call(a.attributes, function (at) {
      var nm = at.name;
      if (ALLOWED_A.indexOf(nm) !== -1) return;
      if (oddLines.indexOf(line) === -1 && /^[a-z-]+$/.test(nm)) {
        var near = editDistance(nm, 'href') <= 2;
        add(line, '<code>' + esc(nm) + '</code> isn\'t an attribute the browser knows.' + (near ? ' Did you mean <code>href</code>?' : ''));
      }
    });
    var href = a.getAttribute('href');
    if (href === null) {
      linkErrors++;
      add(line, 'This link has no <code>href</code>, so it goes nowhere when clicked.');
      item.msg.push('No href: clicking does nothing.');
    } else {
      var r = resolvePath(SITE, lv.file, href);
      if (r.kind === 'found') {
        if (/\.html$/i.test(r.target)) {
          item.dest = r.target; item.destOk = true;
          linkedPages[r.target] = (linkedPages[r.target] || 0) + 1;
        } else add(line, 'This link opens <code>' + esc(r.target) + '</code>, which isn\'t a page.');
      } else {
        item.dest = href;
        linkErrors++;
        add(line, 'Link <code>href="' + esc(href) + '"</code>: ' + esc(r.message));
      }
    }
    var img = a.querySelector('img');
    if (!img) {
      add(line, 'There\'s no <code>&lt;img&gt;</code> inside this link, so the menu button has no picture.');
    } else {
      var src = img.getAttribute('src');
      item.alt = img.getAttribute('alt') || '';
      if (!img.hasAttribute('alt') || !item.alt.trim()) add(line, 'This image has no <code>alt</code> text. Screen readers (and visitors whose image fails) need it.');
      if (src === null) add(line, 'This image has no <code>src</code>.');
      else {
        var ri = resolvePath(SITE, lv.file, src);
        if (ri.kind === 'found' && /\.(png|jpe?g|gif)$/i.test(ri.target)) { item.img = ri.target; item.imgOk = true; }
        else add(line, 'Image <code>src="' + esc(src) + '"</code>: ' + esc(ri.kind === 'found' ? 'that file isn\'t an image.' : ri.message));
      }
      if (item.imgOk && item.destOk && IMG_FOR[baseOf(item.dest)] && IMG_FOR[baseOf(item.dest)] !== baseOf(item.img)) {
        add(line, 'The picture says <strong>' + esc(stemOf(baseOf(item.img))) + '</strong> but the link goes to <code>' + esc(baseOf(item.dest)) + '</code>.');
      }
    }
    items.push(item);
  });

  if (anchors.length !== 4) add(0, 'The menu should have exactly 4 links (it has ' + anchors.length + ').');
  Object.keys(linkedPages).forEach(function (p) { if (linkedPages[p] > 1) add(0, 'Two buttons go to <code>' + esc(p) + '</code>.'); });
  /* only worth saying once every link at least reaches a real page */
  if (!linkErrors && !oddLines.length) MENU_PAGES.forEach(function (p) { if (!linkedPages[p]) add(0, 'Nothing links to <code>' + esc(p) + '</code> yet.'); });

  /* preview */
  $('#debugPreview').innerHTML = items.map(function (it) {
    var pic = it.imgOk
      ? '<img src="' + esc(encodeURI(it.img)) + '" alt="' + esc(it.alt) + '">'
      : '<div class="broken-img">' + (it.alt ? esc(it.alt) : '✕ no picture') + '</div>';
    var ok = it.destOk;
    var destTxt = it.dest ? baseOf(it.dest) : 'nowhere';
    var msg = ok
      ? 'This button opens <strong>' + esc(it.dest) + '</strong>' + (it.imgOk ? '.' : ', but its picture is broken.')
      : 'This button leads to a <strong>404</strong> (or nowhere): <code>' + esc(it.dest || 'no href') + '</code>.';
    return '<button type="button" class="menu-item" data-msg="' + esc(msg) + '">' + pic +
      '<span class="dest ' + (ok ? 'ok' : 'no') + '">' + (ok ? '→ ' : '✕ ') + esc(destTxt) + '</span></button>';
  }).join('') || '<div class="broken-img" style="color:#fff">The menu is empty.</div>';

  /* bug report (dedupe, sorted by line) */
  var seen = {};
  issues = issues.filter(function (x) { var k = x.line + x.msg; if (seen[k]) return false; seen[k] = 1; return true; })
    .sort(function (a, b) { return (a.line || 99) - (b.line || 99); });
  var solved = issues.length === 0;
  $('#debugIssues').innerHTML = solved
    ? '<li class="win">✓ All four buttons show their picture and open the right page.' + (fromShow ? '' : ' Level solved!') + '</li>'
    : issues.map(function (x) { return '<li>' + (x.line ? '<span class="ln">line ' + x.line + '</span>' : '') + x.msg + '</li>'; }).join('');
  syncGutter(issues.map(function (x) { return x.line; }));

  if (solved && !fromShow) {
    var first = saved.debugDone.indexOf(debugLevel) === -1;
    markDone(saved.debugDone, debugLevel);
    if (first) renderProgress();
    if (debugLevel < LEVELS.length - 1) {
      $('#debugIssues').insertAdjacentHTML('beforeend', '<li class="win" style="font-weight:400"><button type="button" class="btn primary" id="debugNext">Next level ▶</button></li>');
      $('#debugNext').onclick = function () { loadLevel(debugLevel + 1); };
    } else if (saved.debugDone.length === LEVELS.length) {
      $('#debugIssues').insertAdjacentHTML('beforeend', '<li class="win">All five levels fixed. You can debug a menu.</li>');
    }
  }
}

/* =================== PRACTICE: find the missing link line =================== */
var lineRound = 0;
function setupLine() {
  $('#lineForm').addEventListener('submit', function (e) { e.preventDefault(); checkLine(); });
  $('#lineShow').onclick = function () {
    var r = LINE_ROUNDS[lineRound];
    $('#lineInput').value = answerFor(r);
    setFeedback('bad', 'Here is the answer. Read it, then press <strong>Check</strong> and say out loud why each part is there.');
    $('#lineInput').focus();
  };
  $('#lineNext').onclick = function () { loadRound((lineRound + 1) % LINE_ROUNDS.length); };
  loadRound(Math.min(saved.lineRound || 0, LINE_ROUNDS.length - 1));
}
function answerFor(r) { return '<link rel="stylesheet" href="' + relPath(r.file, r.css) + '">'; }
function setFeedback(kind, html) { var f = $('#lineFeedback'); f.className = 'feedback ' + (kind || ''); f.innerHTML = html || ''; }
function renderHead(r, filled) {
  var html = '&lt;head&gt;\n' + r.head.map(function (l) {
    if (l === '@SLOT') return '  <span class="slot' + (filled ? ' filled' : '') + '">' + (filled ? esc(filled) : '   ??? the missing line ???   ') + '</span>';
    if (l === '@BROKEN') return '  <span class="' + (filled ? 'slot filled' : 'bad-line') + '">' + esc(filled || r.broken) + '</span>';
    return '  ' + esc(l);
  }).join('\n') + '\n&lt;/head&gt;\n&lt;body&gt;\n  …\n&lt;/body&gt;';
  $('#lineHead').innerHTML = html;
}
function loadRound(i) {
  lineRound = i;
  saved.lineRound = i; save();
  var r = LINE_ROUNDS[i];
  $('#lineTitle').textContent = 'Round ' + (i + 1) + ': ' + r.title;
  $('#lineBrief').textContent = r.brief;
  $('#lineFile').textContent = r.file;
  renderTree(r.fs, $('#lineTree'), { from: r.file });
  renderHead(r);
  $('#lineInput').value = '';
  $('#lineNext').hidden = true;
  setFeedback('', '');
  $('#linePreview').classList.remove('styled', 'flash');
  $('#linePreview .mini-h1').textContent = r.head[1].replace(/<\/?title>/g, '');
  renderProgress();
}
function checkLine() {
  var r = LINE_ROUNDS[lineRound];
  var raw = $('#lineInput').value.trim();
  var fail = function (msg) {
    setFeedback('bad', msg);
    var f = $('#lineFeedback');
    if (!reduceMotion) { f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
  };
  if (!raw) return fail('Type the line first.');
  if (/<\s*a\b/i.test(raw)) return fail('That\'s an <code>&lt;a&gt;</code> tag. It makes something clickable in the body. A stylesheet connects with <code>&lt;link&gt;</code> in the head.');
  if (/<\s*style\b/i.test(raw)) return fail('<code>&lt;style&gt;</code> holds CSS written right inside the page. It can\'t load a file. Use <code>&lt;link rel="stylesheet" href="…"&gt;</code>.');
  if (/<\s*script\b/i.test(raw)) return fail('<code>&lt;script&gt;</code> loads JavaScript, not CSS. Use <code>&lt;link&gt;</code>.');
  if (raw.charAt(0) !== '<') return fail('Start the tag with an angle bracket: <code>&lt;link …&gt;</code>');
  if (!/>\s*$/.test(raw)) return fail('The tag never closes. End it with <code>&gt;</code>.');
  if ((raw.match(/"/g) || []).length % 2) return fail('Check your quote marks. One is missing.');
  var doc = new DOMParser().parseFromString('<!DOCTYPE html><html><head>' + raw + '</head><body></body></html>', 'text/html');
  var link = doc.head.querySelector('link');
  if (!link) return fail('I can\'t find a <code>&lt;link&gt;</code> tag. Check the spelling of <code>link</code>.');
  var extras = Array.prototype.map.call(link.attributes, function (a) { return a.name; })
    .filter(function (n) { return ['rel', 'href', 'type', 'media'].indexOf(n) === -1; });
  var rel = link.getAttribute('rel');
  if (rel === null) return fail('Missing <code>rel="stylesheet"</code>. Without it, the browser doesn\'t know this file is a stylesheet, so it ignores it.' + (extras.length ? ' (Is <code>' + esc(extras[0]) + '</code> a typo?)' : ''));
  if (rel.toLowerCase().split(/\s+/).indexOf('stylesheet') === -1) return fail('<code>rel</code> should be <code>"stylesheet"</code>, not <code>"' + esc(rel) + '"</code>.');
  var href = link.getAttribute('href');
  if (href === null) {
    if (link.hasAttribute('src')) return fail('<code>&lt;link&gt;</code> uses <code>href</code>, not <code>src</code>.');
    return fail('Missing <code>href</code>. Where is the file?' + (extras.length ? ' (Is <code>' + esc(extras[0]) + '</code> a typo?)' : ''));
  }
  var res = resolvePath(r.fs, r.file, href);
  if (res.kind !== 'found') return fail('The path <code>' + esc(href) + '</code> doesn\'t reach the stylesheet. ' + esc(res.message));
  if (res.target !== r.css) return fail('That finds <code>' + esc(res.target) + '</code>, which isn\'t the stylesheet.');

  setFeedback('good', '✓ Connected! From <code>' + esc(r.file) + '</code>, <code>' + esc(href) + '</code> reaches <code>' + esc(r.css) + '</code>, and the page picks up the house style.');
  renderHead(r, raw);
  var pv = $('#linePreview');
  pv.classList.add('styled');
  flash(pv);
  markDone(saved.lineDone, lineRound);
  renderProgress();
  $('#lineNext').hidden = false;
  $('#lineNext').textContent = saved.lineDone.length === LINE_ROUNDS.length && lineRound === LINE_ROUNDS.length - 1 ? 'Play again from round 1 ▶' : 'Next round ▶';
  $('#lineNext').focus();
}

/* =================== start =================== */
setupConceptBar();
setupTabs();
setupListen();
setupPath();
setupSheet();
setupCascade();
setupStory();
setupQuiz();
setupDebugger();
setupLine();
setConcept(current.id, '');
startQuiz();
show(location.hash);
})();
