import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import services from './services.mjs';
import products from './products.mjs';

const deploy = process.argv.includes('--deploy');
const output = deploy ? 'dist' : '.';
if (deploy) {
  mkdirSync(join(output, 'assets'), { recursive: true });
  mkdirSync(join(output, 'assets/products'), { recursive: true });
  const files = [
    'site.js', 'style.css', 'assets/mark.svg', 'assets/dm-sans.woff2',
    'assets/OFL.txt', 'assets/newsreader-roman.woff2', 'assets/newsreader-italic.woff2', 'assets/newsreader-OFL.txt'
  ];
  for (const file of files) copyFileSync(file, join(output, file));
}

const company = {
  name: 'DIGITAL DREAMWEAVERS LLC',
  director: 'BREONA ORA MCPHERSON',
  email: 'digitaldreamweavers7@gmail.com',
  phone: '9540343435',
  entity: 'LC014725432',
  address: '9920 Watson Rd Ste 206, Saint Louis, MO 63126-1857, USA'
};
const {name, email, phone, address, entity} = company;
const map = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
const paths = {
  north: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12h18m-7-7 7 7-7 7',
  down: 'M12 3v18m-7-7 7 7 7-7',
  chevron: 'm6 9 6 6 6-6',
  up: 'M12 21V3m-7 7 7-7 7 7',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  mail: 'M2 6q0-2 2-2h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2ZM2 6l10 7L22 6',
  pin: 'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  phone: 'M8 3 10 8 7.5 10.5a14 14 0 0 0 6 6L16 14l5 2v4q0 2-3 1.5A19 19 0 0 1 2.5 6Q2 3 4 3Z'
};
const icon = key => `<svg aria-hidden="true" class="icon ${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
const button = (href, text, arrow='north', style='') =>
  `<a class="button ${style}" href="${href}">${text} ${icon(arrow)}</a>`;
const label = text => `<div class="label">${text}</div>`;
const brand = `<a class="brand" href="index.html"><img src="assets/mark.svg" width="46" height="46" alt="">Digital DreamWeavers</a>`;
const links = services.map(s => `<a href="${s.id}.html">${s.title}</a>`).join('');
const header = id => {
  const current = page => page === id ? ' aria-current="page"' : '';
  return `<header id="top">
    <div class="wrap bar">
      ${brand}
      <button type="button" class="toggle" aria-label="Menu" aria-expanded="false" aria-controls="navigation"><span></span><span></span></button>
      <nav id="navigation" aria-label="Main">
        <a href="index.html"${current('index')}>Home</a>
        <details class="dropdown">
          <summary class="${services.some(s=>s.id===id)?'active':''}">Services ${icon('chevron')}</summary>
          <div>${links}</div>
        </details>
        <a href="products.html"${current('products')}>Products</a>
        <a href="about.html"${current('about')}>About Us</a>
        <a href="contact.html"${current('contact')}>Contact</a>
      </nav>
      ${button('contact.html','Start a project')}
    </div>
  </header>`;
};
const footer = `<footer>
  <div class="wrap">
    <div class="columns">
      <div>${brand}<p>${name}<br>Entity No. ${entity}</p></div>
      <div><h2>Company</h2><a href="index.html">Home</a><a href="products.html">Products</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div>
      <div><h2>Services</h2>${links}</div>
      <div><h2>Get in touch</h2><a href="mailto:${email}">${email}</a><a href="tel:+1${phone}">${phone}</a><a href="${map}" target="_blank" rel="noopener">${address}</a></div>
    </div>
    <div class="legal"><span>© 2026 ${name}</span><a href="#top">Back to top ${icon('up')}</a></div>
  </div>
</footer>`;
const cta = id => `<section class="cta"><div class="wrap"><h2>Have a project <em>in mind?</em></h2>${button('contact.html'+(services.some(s=>s.id===id)?'?service='+id:''),'Get in touch','north','light')}</div></section>`;
const studio = `<img class="studio" src="assets/studio.webp" width="1402" height="1122" loading="lazy" alt="Pencil sketches of website layouts beside landscape prints and a camera">`;
const photos = {
  marketing: ['Planning a campaign', 'A laptop displaying a fragrance campaign beside print samples and color swatches'],
  web: ['Designing for every screen', 'A furniture website in desktop and mobile layouts'],
  ai: ['Mapping a workflow', 'A hand-drawn diagram of the steps from inquiry to appointment']
};
const gallery = `<figure class="gallery" aria-label="Studio photography" aria-roledescription="carousel">
  <div class="frames">
    ${services.map(({image},i)=>`<img src="assets/${image}.webp" width="1402" height="1122" alt="${photos[image][1]}" data-caption="${photos[image][0]}" ${i?'hidden':'fetchpriority="high"'}>`).join('')}
    <svg class="rays" viewBox="0 0 84 78" aria-hidden="true"><path d="M13 44Q14 22 23 5M34 54Q51 31 68 21M44 72Q61 66 79 66"/></svg>
  </div>
  <figcaption>
    <span aria-live="polite" aria-atomic="true"><span class="count">01 / 03</span><span class="caption">${photos.marketing[0]}</span></span>
    <div><button type="button" aria-label="Previous photo">${icon('right')}</button><button type="button" aria-label="Next photo">${icon('right')}</button></div>
  </figcaption>
</figure>`;
const steps = items => `<div class="cards">${items.map(([heading, body], i) =>
  `<div class="item"><span>0${i+1}</span><h3>${heading}</h3><p>${body}</p></div>`
).join('')}</div>`;

const guide = ({ label: category, title, intro, sections }) => `
  <section class="wrap split story guide">
    <div>${label(category)}<h2>${title}</h2><p>${intro}</p></div>
    <div>${sections.map(([heading, text]) => `
      <section><h3>${heading}</h3><p>${text}</p></section>`).join('')}
    </div>
  </section>`;

const questions = (heading, items) => `
  <section class="tint">
    <div class="wrap split story faq">
      <div>${label('Frequently asked questions')}<h2>${heading}</h2></div>
      <div>${items.map(([question, answer]) => `
        <details>
          <summary>${question} ${icon('chevron')}</summary>
          <p>${answer}</p>
        </details>`).join('')}
      </div>
    </div>
  </section>`;

const categories = [...new Set(products.map(product => product.category))];
const productGrid = items => `
  <div class="product-grid">
    ${items.map(({id, name, description, category}) => `
      <article class="product" data-category="${category}">
        <button type="button" class="product-open" aria-haspopup="dialog">
          <img src="assets/products/${id}-1.webp" alt="" loading="lazy">
          <span>${category}</span>
          <strong>${name} ${icon('north')}</strong>
        </button>
        <template>
          <div class="product-images">
            ${[2,3,4].map(n => `<button type="button"><img src="assets/products/${id}-${n}.webp" alt="${name}, view ${n}"></button>`).join('')}
          </div>
          <div class="product-info">
            ${label(category)}
            <h2 id="product-title">${name}</h2>
            <p>${description}</p>
            ${button('contact.html?product='+id+'#inquiry', 'Request a quote')}
          </div>
        </template>
      </article>`).join('')}
  </div>
  <dialog class="product-dialog" aria-labelledby="product-title">
    <button type="button" class="close-product" aria-label="Close product details" autofocus>×</button>
    <div class="product-detail"></div>
  </dialog>`;

// Check the page body only. The shared navigation and footer use the same logo.
const usedPhotos = [];
function collectPhotos(id, content) {
  for (const [, file] of content.matchAll(/<img\b[^>]*\bsrc="(assets\/[^"]+)"/g)) {
    // The featured products use the same gallery as the full catalog.
    if (id === 'products' && usedPhotos.some(photo => photo.id === 'index' && photo.file === file)) continue;
    const bytes = readFileSync(file);
    const previous = usedPhotos.find(photo => photo.bytes.equals(bytes));
    if (previous) {
      throw new Error(`Duplicate photo: ${id} (${file}) and ${previous.id} (${previous.file})`);
    }
    usedPhotos.push({ id, file, bytes });
    if (deploy) copyFileSync(file, join(output, file));
  }
}

function page(id, title, description, content) {
  collectPhotos(id, content);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} | Digital DreamWeavers LLC</title>
  <meta name="description" content="${description}">
  <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
  <script src="site.js" defer></script>
  <script type="application/ld+json">${JSON.stringify({
    '@context':'https://schema.org', '@type':'Organization', name, email, telephone:'+1'+phone, address, identifier:entity
  })}</script>
</head>
<body class="page-${id}">
  <a class="skip" href="#main">Skip to content</a>
  ${header(id)}
  <main id="main">
    ${content}
    ${id==='contact'||id==='index'||id==='products'?'':cta(id)}
  </main>
  ${footer}
</body>
</html>
`;
  // Keep .html links when opening the local files directly.
  const result = deploy
    ? html.replace(/href="([a-z0-9-]+)\.html(?=["?#])/g,
        (_, slug) => slug === 'index' ? 'href="/' : `href="/${slug}`)
    : html;
  writeFileSync(join(output, id + '.html'), result);
}

page('index', 'Digital Growth Agency', 'Digital DreamWeavers brings digital marketing, website development and AI automation together to help your business grow.', `
  <section class="wrap hero">
    <div class="intro">
      <div class="eyebrow">${icon('pin')} Saint Louis, Missouri</div>
      <h1>Digital growth,<br><em>human <span>touch.<svg viewBox="0 0 230 20" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M1 15Q94 -9 224 7Q233 10 224 12Q111 4 6 19Q0 20 1 15"/></svg></span></em></h1>
      <p>We’re a small digital agency helping businesses find customers and stay in touch through marketing, website development, and AI automation.</p>
      <div class="actions">
        ${button('#services','Explore services','down')}
        <a class="textlink" href="about.html">About us ${icon('north')}</a>
      </div>
    </div>
    ${gallery}
  </section>
  <section id="services" class="tint">
    <div class="wrap service-index">
      <div>${label('Our services')}
      <h2>What we <em>do.</em></h2>
      <p>Some businesses struggle to get found. Others get plenty of visitors but few inquiries, or more messages than their team can handle. Start with the service that addresses your biggest obstacle.</p></div>
      <div class="service-list">
        ${services.map((s,i) => `<a href="${s.id}.html">
          <span class="num">0${i+1}</span>
          <div><h3>${s.title}</h3><p>${s.summary} ${s.preview}</p></div>${icon('north')}
        </a>`).join('')}
      </div>
    </div>
  </section>
  <section class="wrap scope featured-products">
    ${label('Technology products')}
    <div class="product-heading">
      <h2>Computers &amp; <em>accessories.</em></h2>
      ${button('products.html', 'View all '+products.length+' products', 'right')}
    </div>
    ${productGrid(products.slice(0,4))}
  </section>
  <section class="wrap split">
    ${studio}
    <div>${label('About us')}<h2>A closer look at <em>how we work.</em></h2>
    <p>Digital DreamWeavers is a digital agency based in Saint Louis, Missouri. We help businesses attract customers online and make it easier for their teams to follow up.</p>
    <p>One of our first questions is what happened the last time someone contacted you. Following a single inquiry from the first click to the final reply often reveals a simple change that could help your next customer.</p>
    <p>For instance, if every caller asks about delivery, we’ll look at the product page together. A short explanation beside the order button might answer the question sooner. If delivery depends on the customer’s location, a ZIP code lookup could be more useful. The right choice depends on what your team actually does when someone calls.</p>
    <a class="textlink" href="about.html">More about us ${icon('right')}</a></div>
  </section>
  <section class="case">
    <div class="wrap example">
      <img src="assets/hero.webp" width="1122" height="1402" loading="lazy" alt="A woodworker measuring a board for a custom bookcase">
      <div>${label('A working example')}
      <h2>From a search to <em>a booked visit</em></h2>
      <p class="lead">Imagine a homeowner looking for a custom bookcase. A local woodworking studio has the skills to build it, but the homeowner has never heard of them. Here’s how the two could meet.</p>
      ${steps([
        ['Finding the studio', 'The homeowner searches for built-in bookshelves nearby. A search ad shows the studio’s specialty and service area, with a link to a gallery of fitted shelving.'],
        ['Exploring the options', 'On the website, the homeowner sees a project in a room like theirs. The page explains how measurements, materials and installation affect the quote. They request a visit and share their approximate wall dimensions.'],
        ['Arranging a visit', 'The request lands in the studio’s inbox with the project details attached. An AI assistant drafts a summary for the designer, who checks the measurements and offers two times for a visit.']
      ])}</div>
    </div>
  </section>
  <section class="wrap split story">
    <div>${label('Getting started')}<h2>What would make a difference this month?</h2></div>
    <div><p>You might want to fill a few open appointments, launch a new service or spend less time copying details between tools. Tell us which outcome matters most and what you’ve tried so far.</p>
    <p>We’ll help you choose a first step and decide how to judge it. For the woodworking studio, that could mean tracking how many inquiries turn into site visits and asking the designer whether they have enough information to prepare.</p>
    <div class="actions">${button('contact.html','Tell us about your goal')}</div></div>
  </section>
  ${questions('Where should we start?', [
    ['People visit our site, but few get in touch. What should we check?', 'Pick one page that gets regular visits and open it on your phone. Can you tell who the service is for, what the next step involves and how to take it? Try contacting the business yourself. A broken link, a missing price detail or a form that asks for information too early can each interrupt an otherwise promising visit.'],
    ['We’re busy already. How could a digital project help?', 'Tell us which tasks keep interrupting your day. A clearer booking page could cut down on phone calls about availability. A better intake form might give your team enough information to prepare an estimate in one sitting. We can use the number of follow-up messages per job to see whether the change helped.'],
    ['Can we start with just one service?', 'Yes. A business launching a class might only need a registration page and a way to confirm places. Once you know where the first students heard about it, you can decide whether to promote the next class through search ads, an email to past students or a link on your existing site.'],
    ['What should we bring to the first conversation?', 'A link to your site, a question customers often ask and one example of work you’d like to do more of are a good start. If you’re opening a new business, describe the first customer you hope to serve and how you’d like them to reach you.']
  ])}`);

page('products', 'Technology Products', 'Browse laptops, mini PCs and computer accessories. View product photos and request a quote from Digital DreamWeavers.', `
  <section class="wrap scope catalog">
    ${label('Technology products')}
    <h1>Computers &amp; <em>accessories.</em></h1>
    <div class="filters" role="group" aria-label="Filter products">
      <button type="button" data-category="" aria-pressed="true">All (${products.length})</button>
      ${categories.map(category => `<button type="button" data-category="${category}" aria-pressed="false">${category}</button>`).join('')}
    </div>
    ${productGrid(products)}
  </section>`);

page('about', 'About Us', 'Learn why Digital DreamWeavers connects marketing, websites and automation for growing businesses.', `
  <section class="wrap about-intro">
    <div>${label('About us')}<h1>A small agency in <em>Saint Louis.</em></h1></div>
    <div>
      <p>Digital DreamWeavers began as a small team with a shared goal. We wanted to help businesses tell their story online and stay connected with the people who respond to it.</p>
      <p>Today, our Saint Louis team brings designers, developers and marketers together on the same project. We follow the customer’s experience from the first campaign idea to the moment they get a reply.</p>
    </div>
    <img class="studio" src="assets/about-studio.webp" width="1942" height="809" alt="Sunlit design studio with a long worktable, paper samples and a view of the Gateway Arch">
  </section>
  <section class="tint">
    <div class="wrap split story">
      <div>${label('The problem we saw')}<h2>Good leads were getting lost.</h2></div>
      <div><p>Marketing brings in a lead. Sales copies the details into a spreadsheet and follows up by hand. Meanwhile, support is answering the same questions over and over. When those tools don’t work together, a promising conversation can easily get buried.</p>
      <p>That’s why we connect digital marketing, website development and AI automation. A visitor can find your business, ask a question and reach the right person without having to start over.</p>
      <p>Think about the difference between “Thanks for reaching out” and “We’ve sent your kitchen measurements to the cabinet designer. They’ll contact you to arrange a visit.” The second reply works because someone decided what information to collect, who should receive it and what that person will do next. Those are decisions we make with you early in a project.</p>
      <a class="textlink" href="index.html#services">Explore our services ${icon('right')}</a></div>
    </div>
  </section>
  <section class="wrap scope approach">
    ${label('Our approach')}<h2>How we work with your team</h2>
    <p class="lead">The people who answer your phones, prepare quotes and handle support requests know where customers get stuck. We bring those observations into the project early, while there’s still time to change the plan.</p>
    ${steps([
      ['Listen to your customers', 'We ask your team for questions they hear every week. If callers regularly ask whether you cover their neighborhood, that’s a good reason to make your service area easy to find on every relevant page.'],
      ['Review the work together', 'We share an outline, draft or working example while you can still shape it. Your team checks the language, tries the steps a customer would take and points out anything that feels unfamiliar or incomplete.'],
      ['Learn from the follow-up', 'Once a change is in use, we compare what people do with what we expected. If more people complete a form but staff still need to call everyone for missing details, we revisit the questions on the form.']
    ])}
  </section>
  <section class="tint">
    <div class="wrap split story">
      <div>${label('What matters to us')}<h2>A project your team can take forward</h2></div>
      <div>
        <p>You should know why we recommend a change, what it will take to make it and how it fits into your day. When there are several ways to solve a problem, we explain the trade-offs in everyday language so you can choose what works for your business.</p>
        <p>We also plan for the people who will look after the work. For a new website, that might mean showing an editor how to update a service page. For an automated inbox, it might mean walking a manager through how to spot and correct a misrouted request.</p>
      </div>
    </div>
  </section>
  ${guide({
    label: 'Behind a decision',
    title: 'What a working session looks like',
    intro: 'Imagine a neighborhood music school asking us to make it easier for families to book a first lesson. The director wants more trial bookings. The receptionist wants fewer scheduling mix-ups. Both goals belong in the same conversation.',
    sections: [
      ['Start at the front desk', 'We’d ask the receptionist to walk us through a recent booking. A parent might know that their child wants to play guitar but have no idea which class fits a nine-year-old beginner. That detail changes the order of the questions on the page. Age and experience can come before the class name.'],
      ['Put two ideas side by side', 'One option is a live calendar showing every open lesson. Another is a short request form that lets a teacher recommend a time. A calendar works well when the available times are reliable. If a teacher needs to check instrument availability first, the request form could save a family a second trip.'],
      ['Agree on a useful result', 'We’d ask the school to keep track of trial lessons that actually take place and how often staff have to move a booking. If the number of requests rises but families keep choosing the wrong class, we have a specific question to revisit at the next review.']
    ]
  })}`);

for (const s of services) {
  page(s.id, s.title, s.summary, `
    <section class="wrap split detail">
      <div><a class="crumb" href="index.html#services">${icon('right')} All services</a>
        <h1>${s.title}</h1><p>${s.intro}</p>
        ${button('contact.html?service='+s.id, 'Discuss Your Project')}
      </div>
      <img src="assets/${s.cover}.webp" width="1448" height="1086" alt="${s.coverAlt}">
    </section>
    <section class="tint"><div class="wrap scope offerings">
      <div>${label('Our approach')}<h2>What’s <em>included</em></h2>
      <p class="lead">${s.focus}</p></div>
      ${steps(s.details)}
    </div></section>
    <section class="wrap split story">
      <div>${label('An example')}<h2>${s.exampleTitle}</h2></div>
      <div>${s.example.map(paragraph => `<p>${paragraph}</p>`).join('')}</div>
    </section>
    ${guide(s.guide)}
    ${questions('Planning your project', s.faq)}`);
}

page('contact', 'Contact Us', 'Get in touch with Digital DreamWeavers LLC in Saint Louis, Missouri about your next project.', `
  <section class="wrap split contact">
    <div>${label('Contact us')}<h1>Let’s <em>talk.</em></h1>
      <p>Tell us about your project or ask for a product quote. For computer equipment, include the quantity and any specifications you need.</p>
      <address>
        <div>${icon('person')}<span><b>Director</b>${company.director}</span></div>
        <a href="mailto:${email}">${icon('mail')}<span><b>Email</b>${email}</span></a>
        <a href="tel:+1${phone}">${icon('phone')}<span><b>Phone</b>${phone}</span></a>
        <a href="${map}" target="_blank" rel="noopener">${icon('pin')}<span><b>Address</b>${address}</span></a>
      </address>
      <p class="entity">${name}<br>Entity No. ${entity}</p>
    </div>
    <form id="inquiry" action="mailto:${email}" method="post" enctype="text/plain">
      <h2>How can we help?</h2>
      <label>Your name<input name="sender" autocomplete="name" maxlength="80" required pattern=".*\\S.*" placeholder="Full name"></label>
      <label>Email address<input name="email" type="email" autocomplete="email" maxlength="150" required placeholder="you@company.com"></label>
      <label>Service or product<select name="service">
        <option value="">General inquiry</option>
        <optgroup label="Services">
        ${services.map(s=>`<option value="${s.id}">${s.title}</option>`).join('')}
        </optgroup>
        <optgroup label="Technology products" id="product-options">
          ${products.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}
        </optgroup>
      </select></label>
      <label>Message<textarea name="message" rows="4" required maxlength="1000" placeholder="What can we help you with?"></textarea></label>
      <button class="button" type="submit">Continue to Email ${icon('north')}</button>
      <p role="status">Your email app will open so you can review and send your message.</p>
    </form>
  </section>
  <section class="tint">
    <div class="wrap split story">
      <div>${label('Your first message')}<h2>What should I include?</h2></div>
      <div>
        <p>Start with who you serve and one problem you’d like to solve. If you have a website, include a link to the page you want us to look at. A launch date or a rough budget range can help us narrow down the options if you already have one in mind.</p>
        <p>Here’s an example of a useful first message.</p>
        <blockquote>“We run a photography studio in Saint Louis. Couples like our portfolio, but most email us to ask the same questions about availability and packages. Could you help us make booking easier before wedding season?”</blockquote>
      </div>
    </div>
  </section>
  ${guide({
    label: 'Project notes',
    title: 'A useful detail for each service',
    intro: 'Pick the description closest to your project. One concrete detail about your day can tell us more than a long list of features. You can always add more context when we reply.',
    sections: [
      ['For a marketing campaign', 'Tell us which customers you’d like to reach, where you can serve them and what you’d like them to book or buy. A café trying to fill quiet weekday mornings has a different goal from one looking for weekend catering orders. If you’ve tried advertising before, a short note about which inquiries turned into work is helpful.'],
      ['For a new or existing website', 'Share one task you’d like visitors to finish on the site. If it’s hard to do today, tell us where they get stuck and which device they use. For a new site, describe what a first-time visitor would need to know before making a decision. You can also mention any booking or payment tools you want to keep.'],
      ['For an automation project', 'Walk us through a typical request from the moment it arrives. Mention where someone copies information, waits for approval or looks up a detail in another tool. A made-up example is enough. It helps to know how often the task comes up and which decisions you want your team to keep making.']
    ]
  })}
  ${questions('Before you get in touch', [
    ['What if my project involves several services?', 'Choose General inquiry and describe what you want a customer to be able to do. If you’re planning a campaign and need a new page for it, tell us which offer you want to promote and where the inquiries should go.'],
    ['How do I send my message?', 'Select Continue to Email to open a draft in your email app. Check the details and press Send there. If the draft doesn’t open, copy your message into a new email and send it to <a href="mailto:' + email + '">' + email + '</a>.'],
    ['What happens after I send an inquiry?', 'We read your message and follow up with any questions about the goal, timing or tools involved. For a larger project, we may suggest a conversation to agree on priorities before outlining the scope and next steps.'],
    ['How do I ask for a project estimate?', 'Describe the smallest version of the project that would be useful to you. For example, you might need a page accepting event registrations this month and a full event archive later. Separating the essentials from future ideas helps us explain what affects the estimate and which parts could wait.'],
    ['What if I have a fixed launch date?', 'Include the date, what’s happening that day and who needs to approve the work. If you’re sending a printed invitation, for instance, the registration link may need to be ready before the invitations go to print. Let us know about those earlier deadlines too.'],
    ['Can I share examples or files?', 'Yes. You can add a public link to your message or attach a screenshot to your email draft. Please remove private customer details and leave out passwords or account credentials.']
  ])}`);
