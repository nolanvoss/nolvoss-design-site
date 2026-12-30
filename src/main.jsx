import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const projects = [
	{
		name: 'PPLSI Member Account',
		type: 'Engineering',
		stack: 'REACT / COMPONENT SYSTEM / UX / RESPONSIVE DESIGN',
		description: 'Redesign and usability improvements for the PPLSI LegalShield and IDShield member account experience, focused on faster access to benefits and account actions. The component-led refresh increased user interaction by 40%.',
		image: '/images/pplsi-thumbnail.png',
		alt: 'PPLSI LegalShield member account overview',
		href: 'https://accounts.legalshield.com/',
		role: 'Front-End Development · UX / UI · Component Architecture · Usability Testing',
		process: 'Created reusable account components for PPLSI’s LegalShield and IDShield member experience, improving hierarchy, accessibility, and repeatability across key workflows. The work streamlined sign-in, account overview, notification preferences, profile management, quick actions, billing, membership information, and plan discovery, helping members find and use services more quickly.',
		delivery: 'Responsive component system · Sign-in · Account overview · Quick actions · Membership cards · Notifications · Billing · Plan discovery',
		gallery: [
			{ src: '/images/pplsi/sign-in.png', alt: 'PPLSI member sign-in screen', caption: 'Member sign-in experience' },
			{ src: '/images/pplsi/overview.png', alt: 'PPLSI LegalShield account overview', caption: 'Account overview and quick actions' },
			{ src: '/images/pplsi/notifications.png', alt: 'PPLSI notification preferences', caption: 'Notification and communication preferences' },
			{ src: '/images/pplsi/profile.png', alt: 'PPLSI profile navigation', caption: 'Profile and account navigation' },
			{ src: '/images/pplsi/quick-actions.png', alt: 'PPLSI quick actions and memberships', caption: 'Quick actions and membership information' },
			{ src: '/images/pplsi/billing.png', alt: 'PPLSI billing and plans interface', caption: 'Billing and plan management' },
			{ src: '/images/pplsi/get-started.png', alt: 'PPLSI mobile get-started screen', caption: 'Mobile plan discovery and onboarding' },
		],
	},
	{
		name: 'Thirty Legions Studios',
		type: 'Engineering',
		stack: 'REACT / VITE / NETLIFY',
		description: 'A responsive website for Thirty Legions Studios offering professional mobile recording, mixing, mastering, live sessions, live shows, and podcast production.',
		image: '/images/thirty-legions-homepage.jpg',
		alt: 'Thirty Legions Studios homepage screenshot',
		href: 'https://thirtylegions.com/',
		role: 'Design · Front-End Development · React Architecture',
		process: 'Designed and developed a focused creative-services website that presents recording, mixing, mastering, live-session, live-show, and podcast offerings clearly. The interface combines direct calls to action, portfolio and pricing pathways, service information, and a streamlined contact experience.',
		delivery: 'Responsive React application · Service sections · Portfolio · Gear · Pricing · Contact form',
		gallery: [
			{ src: '/images/thirty-legions-homepage.jpg', alt: 'Thirty Legions Studios homepage screenshot', caption: 'Homepage design and primary navigation' },
			{ src: '/images/thirty-legions-about.png', alt: 'Full-page screenshot of the Thirty Legions Studios About page', caption: 'About page — full-page view', fullPage: true },
			{ src: '/images/thirty-legions-pricing.png', alt: 'Full-page screenshot of the Thirty Legions Studios Pricing page', caption: 'Pricing page — full-page view', fullPage: true },
			{ src: '/images/thirty-legions-portfolio.png', alt: 'Full-page screenshot of the Thirty Legions Studios Portfolio page', caption: 'Portfolio page — full-page view', fullPage: true },
		],
	},
	{
		name: 'IIL Printing',
		type: 'Web design',
		stack: 'PHP / CSS / WORDPRESS',
		description: 'Website for IIL Printing, a printing service providing high-quality printed materials for evolving client needs.',
		image: '/images/iil-printing.webp',
		alt: 'IIL Printing website design',
		href: 'https://www.nolvoss.com/iil-printing/',
	},
	{
		name: 'IIL On-Demand',
		type: 'Web design',
		stack: 'HTML5 / CSS / BOOTSTRAP',
		description: 'Landing page designed to promote IIL’s on-demand courses.',
		image: '/images/iil-on-demand.webp',
		alt: 'IIL On-Demand learning landing page',
		href: 'https://www.nolvoss.com/ondemand-lp/',
	},
	{
		name: 'Gated Content',
		type: 'Web design',
		stack: 'HTML5 / CSS / BOOTSTRAP',
		description: 'Gated content page created for IIL lead generation.',
		image: '/images/gated-content.webp',
		alt: 'Gated content webinar landing page',
		href: 'https://www.nolvoss.com/gated-content-landing-page/',
	},
	{
		name: 'IIL Website Theme',
		type: 'Web design',
		stack: 'THEME DESIGN / UX / DEVELOPMENT',
		description: 'Theme design for International Institute for Learning, a global provider of training, consulting, coaching, and customized course development.',
		image: '/images/iil-theme.webp',
		alt: 'IIL website theme and homepage design',
		href: 'https://www.nolvoss.com/iil-theme-design/',
		role: 'Art Direction · UX / UI · Theme Customization',
		process: 'Collaborated with a team to translate IIL’s brand and educational content into a flexible website theme. The system needed to support a broad course catalog, publishing workflows, and a consistent experience across the public site and store.',
		delivery: 'Responsive theme design · Homepage · Course presentation · Store experience · Component concepts',
		gallery: [
			{ src: '/images/iil-theme-homepage.webp', alt: 'IIL website theme homepage', caption: 'Homepage and primary navigation system' },
			{ src: '/images/iil-theme-course.webp', alt: 'IIL course page design', caption: 'Course information and presentation' },
			{ src: '/images/iil-theme-store.webp', alt: 'IIL store homepage design', caption: 'Store homepage and merchandising layout' },
		],
	},
	{
		name: 'IIL Online Event',
		type: 'Web design',
		stack: 'HTML5 / CSS / JAVASCRIPT / UX-UI',
		description: 'Reusable online event page template created for IIL webinars and digital events.',
		image: '/images/iil-online-events.webp',
		alt: 'IIL online event page design',
		href: 'https://www.nolvoss.com/iil-online-event-page-design/',
	},
	{
		name: 'IIL Blog',
		type: 'Web design',
		stack: 'CMS / UX / EDITORIAL DESIGN',
		description: 'Design and layout for IIL’s blog.',
		image: '/images/iil-blog.webp',
		alt: 'IIL blog design',
		href: 'https://www.nolvoss.com/iil-blog/',
	},
	{
		name: 'Esswein Associates',
		type: 'Web design',
		stack: 'PHP / CSS / HTML / MYSQL / WORDPRESS',
		description: 'Portfolio website for Esswein Associates, showcasing residential landscape design work and supporting promotional materials.',
		image: '/images/esswein.webp',
		alt: 'Esswein Associates website design',
		href: 'https://www.nolvoss.com/esswein/',
	},
	{
		name: 'New Life Running',
		type: 'Web design',
		stack: 'WORDPRESS / THEME CUSTOMIZATION',
		description: 'Custom WordPress theme for New Life Running, designed around the physical and psychological benefits of running.',
		image: '/images/new-life-running.webp',
		alt: 'New Life Running website design',
		href: 'https://www.nolvoss.com/newliferunning/',
	},
	{
		name: 'The North Star',
		type: 'Web design',
		stack: 'WIX / UX-UI / IMAGE COMPOSITING',
		description: 'Electronic press kit for The North Star, featuring UI/UX design and custom image composites.',
		image: '/images/north-star.webp',
		alt: 'The North Star website design',
		href: 'https://www.nolvoss.com/north-star/',
	},
	{
		name: 'Scrambler / Seequill',
		type: 'Web design',
		stack: 'HTML / FLASH / ACTIONSCRIPT 3',
		description: 'Microsite promoting the bands Scrambler and Seequill and their upcoming album and tour schedule.',
		image: '/images/scrambler-seequill.webp',
		alt: 'Scrambler Seequill microsite design',
		href: 'https://www.nolvoss.com/scrambler-seequill/',
	},
	{
		name: 'Email Campaign Design',
		type: 'Graphic design',
		stack: 'EMAIL / HTML / RESPONSIVE',
		description: 'Responsive email campaign layouts designed for clear communication across devices.',
		image: '/images/email-design.webp',
		alt: 'Email campaign design',
		href: 'https://www.nolvoss.com/email-design/',
	},
	{
		name: 'IIL Stream Email',
		type: 'Graphic design',
		stack: 'EMAIL / LAYOUT / MARKETING',
		description: 'A branded email campaign created for IIL training and learning audiences.',
		image: '/images/iil-stream-email.webp',
		alt: 'IIL Stream email design',
		href: 'https://www.nolvoss.com/iil-stream-email/',
	},
	{
		name: 'Email Layout System',
		type: 'Graphic design',
		stack: 'EMAIL / TEMPLATE / SYSTEM',
		description: 'A flexible email layout system built for repeatable campaign production.',
		image: '/images/email-layout.webp',
		alt: 'Email layout system',
		href: 'https://www.nolvoss.com/email-design-layout/',
	},
	{
		name: 'Echo Chaser Promo',
		type: 'Graphic design',
		stack: 'ART DIRECTION / PROMOTION',
		description: 'Promotional artwork developed for the Echo Chaser music project.',
		image: '/images/echo-chaser-promo.webp',
		alt: 'Echo Chaser promotional artwork',
		href: 'https://www.nolvoss.com/echo-chaser-promo/',
	},
	{
		name: 'Online Event Trailer',
		type: 'Graphic design',
		stack: 'MOTION / EDITORIAL / DIGITAL',
		description: 'Digital promotional creative for an international online event.',
		image: '/images/online-event-trailer.webp',
		alt: 'Online event trailer graphic',
		href: 'https://www.nolvoss.com/online-event-trailer-1/',
	},
	{
		name: 'Echo Chaser Album Artwork',
		type: 'Graphic design',
		stack: 'ALBUM ART / BRANDING / PRINT',
		description: 'Album artwork and visual identity for Echo Chaser.',
		image: '/images/echo-chaser-artwork.webp',
		alt: 'Echo Chaser album artwork',
		href: 'https://www.nolvoss.com/echo-chaser-album-artwork/',
	},
	{
		name: 'Stereoswitchboard',
		type: 'Graphic design',
		stack: 'ALBUM ART / BRANDING',
		description: 'Album artwork and brand presentation for Stereoswitchboard.',
		image: '/images/stereoswitchboard-artwork.webp',
		alt: 'Stereoswitchboard album artwork',
		href: 'https://www.nolvoss.com/stereoswitchboard-album-artwork/',
	},
	{
		name: 'IIL Print Collateral',
		type: 'Graphic design',
		stack: 'PRINT / CORPORATE / LAYOUT',
		description: 'A cohesive family of corporate print materials and promotional collateral.',
		image: '/images/corporate-flyers.webp',
		alt: 'IIL corporate print collateral',
		href: 'https://www.nolvoss.com/corporate-flyer-designs/',
	},
	{
		name: 'Amonly CMJ Showcase',
		type: 'Graphic design',
		stack: 'FLYER / MUSIC / PRINT',
		description: 'Event flyer and promotional print design for an Amonly CMJ showcase.',
		image: '/images/amonly-flyer-1.webp',
		alt: 'Amonly CMJ showcase flyer',
		href: 'https://www.nolvoss.com/amonly-cmj-showcase-1-1/',
	},
	{
		name: 'Amonly CMJ Campaign',
		type: 'Graphic design',
		stack: 'CAMPAIGN / PRINT / MUSIC',
		description: 'A coordinated print campaign for Amonly showcase events.',
		image: '/images/amonly-flyer-2.webp',
		alt: 'Amonly CMJ campaign artwork',
		href: 'https://www.nolvoss.com/amonly-cmj-showcase-2/',
	},
	{
		name: 'Amonly Recharge',
		type: 'Graphic design',
		stack: 'ALBUM / PRINT / PROMOTION',
		description: 'Visual artwork and promotional design for the Amonly Recharge release.',
		image: '/images/amonly-recharge.webp',
		alt: 'Amonly Recharge artwork',
		href: 'https://www.nolvoss.com/amonly-cmj-showcase-1/',
	},
	{
		name: 'Amonly SXSW Mailer',
		type: 'Graphic design',
		stack: 'MAILER / EVENT / PRINT',
		description: 'A colorful mailer and event campaign created for SXSW.',
		image: '/images/sxsw-mailer.webp',
		alt: 'Amonly SXSW mailer',
		href: 'https://www.nolvoss.com/sxsw-flyer-and-mailer-design/',
	},
	{
		name: 'BBC Ad — Geek Magazine',
		type: 'Graphic design',
		stack: 'EDITORIAL / ADVERTISING / PRINT',
		description: 'Magazine advertising artwork produced for BBC programming.',
		image: '/images/bbc-geek.webp',
		alt: 'BBC advertisement in Geek Magazine',
		href: 'https://www.nolvoss.com/bbc-ad-geek-magazine/',
	},
	{
		name: 'BBC History of Christianity',
		type: 'Graphic design',
		stack: 'PACKAGING / DVD / 3D',
		description: 'Packaging and dimensional presentation artwork for a BBC DVD collection.',
		image: '/images/bbc-christianity.webp',
		alt: 'BBC History of Christianity DVD packaging',
		href: 'https://www.nolvoss.com/bbc-history-of-christianity-dvd-set/',
	},
	{
		name: 'Psalm Zero Flyer',
		type: 'Graphic design',
		stack: 'FLYER / MUSIC / SOCIAL',
		description: 'Promotional flyer and social artwork for Psalm Zero.',
		image: '/images/psalm-zero.webp',
		alt: 'Psalm Zero promotional flyer',
		href: 'https://www.nolvoss.com/flyer-psalm-zero/',
	},
	{
		name: 'Anicon Flyer',
		type: 'Graphic design',
		stack: 'FLYER / MUSIC / PRINT',
		description: 'Graphic promotional material for an Anicon music event.',
		image: '/images/anicon-flyer.webp',
		alt: 'Anicon event flyer',
		href: 'https://www.nolvoss.com/flyer-anicon/',
	},
	{
		name: 'Bushwick Social Club',
		type: 'Graphic design',
		stack: 'FLYER / BRANDING / PRINT',
		description: 'Identity and event promotion graphics for Bushwick Social Club.',
		image: '/images/bushwick-social-club.webp',
		alt: 'Bushwick Social Club flyer',
		href: 'https://www.nolvoss.com/bushwick-social-club-flyer/',
	},
	{
		name: 'BCA Cookbook',
		type: 'Graphic design',
		stack: 'EDITORIAL / PRINT / 3D',
		description: 'Cookbook editorial design and dimensional visual presentation.',
		image: '/images/cookbook.webp',
		alt: 'BCA Cookbook design',
		href: 'https://www.nolvoss.com/cookbook/',
	},
	{
		name: 'The Court of Morjana',
		type: 'Graphic design',
		stack: 'LOGO / BRAND / IDENTITY',
		description: 'A distinctive logo and identity system for The Court of Morjana.',
		image: '/images/morjana-logo.webp',
		alt: 'Court of Morjana logo',
		href: 'https://www.nolvoss.com/logo-the-court-of-morjana/',
	},
	{
		name: 'ACLA',
		type: 'Graphic design',
		stack: 'LOGO / BRAND / IDENTITY',
		description: 'Logo design and visual identity development for ACLA.',
		image: '/images/acla-logo.webp',
		alt: 'ACLA logo design',
		href: 'https://www.nolvoss.com/acla/',
	},
	{
		name: 'Agile / Scrum',
		type: 'Graphic design',
		stack: 'LOGO / BRAND / EDUCATION',
		description: 'A modern logo and visual identity for Agile / Scrum training.',
		image: '/images/agile-scrum-logo.webp',
		alt: 'Agile Scrum logo',
		href: 'https://www.nolvoss.com/agile-scrum-logo/',
	},
	{
		name: 'Leadership & Innovation',
		type: 'Graphic design',
		stack: 'LOGO / BRAND / EDUCATION',
		description: 'Logo and brand design for a leadership and innovation program.',
		image: '/images/leadership-logo.webp',
		alt: 'Leadership and Innovation logo',
		href: 'https://www.nolvoss.com/leadership-innovation-logo/',
	},
	{
		name: 'TV-60',
		type: 'Graphic design',
		stack: 'LOGO / MEDIA / BRAND',
		description: 'A bold media-oriented logo and identity for TV-60.',
		image: '/images/tv-60-logo.webp',
		alt: 'TV-60 logo design',
		href: 'https://www.nolvoss.com/tv-60-logo/',
	},
	{
		name: 'Altar Boy',
		type: 'Graphic design',
		stack: 'LOGO / MUSIC / BRAND',
		description: 'Logo exploration and visual identity for Altar Boy.',
		image: '/images/altar-boy-logo.webp',
		alt: 'Altar Boy logo artwork',
		href: 'https://www.nolvoss.com/altar-boy-logo/',
	},
	{
		name: 'Anicon T-Shirt',
		type: 'Graphic design',
		stack: 'APPAREL / ILLUSTRATION / PRINT',
		description: 'T-shirt artwork and apparel design for Anicon.',
		image: '/images/anicon-shirt.webp',
		alt: 'Anicon t-shirt design',
		href: 'https://www.nolvoss.com/anicon-tshirt-design/',
	},
];

const toSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function ProjectPage({ project, light, setLight }) {
	const [viewer, setViewer] = useState(null);
	const role = project.role || (project.type === 'Engineering' ? 'Design · Front-End Development · UX / UI' : project.type === 'Web design' ? 'Art Direction · UX / UI · Web Design' : 'Art Direction · Graphic Design · Production');
	const delivery = project.delivery || project.stack;
	const process = project.process || 'The work was developed with an emphasis on clear hierarchy, visual consistency, accessibility, and a polished final presentation appropriate to the intended audience.';

	useEffect(() => {
		if (!viewer) return;
		const closeOnEscape = (event) => event.key === 'Escape' && setViewer(null);
		window.addEventListener('keydown', closeOnEscape);
		return () => window.removeEventListener('keydown', closeOnEscape);
	}, [viewer]);

	return (
		<div className={light ? 'site light' : 'site'}>
			<header>
				<a className="logo" href="#home" aria-label="Nolan Voss home">NV<span>.</span></a>
				<nav aria-label="Main navigation">
					<a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
					<button onClick={() => setLight(!light)} aria-label="Toggle color theme">{light ? '☾' : '☀'}</button>
				</nav>
			</header>
			<main>
				<section className="project-detail">
					<a className="back-link" href="#work">← Back to selected work</a>
					<div className="detail-heading">
						<div><small>CASE STUDY / {project.type.toUpperCase()}</small><h1>{project.name}<span>.</span></h1></div>
						<small>{project.stack}</small>
					</div>
					<div className="detail-layout">
						<button className="detail-cover image-button" type="button" onClick={() => setViewer({ src: project.image, alt: project.alt })} aria-label={`View full-size ${project.alt}`}>
							<img src={project.image} alt={project.alt} /><span className="view-label">VIEW FULL SIZE ↗</span>
						</button>
						<div className="detail-overview">
							<div><small>01 / OVERVIEW</small></div>
							<div>
								<h2>Project<br />overview<span>.</span></h2>
								<p>{project.description}</p>
								<div className="detail-meta">
									<div><small>ROLE</small><p>{role}</p></div>
									<div><small>DELIVERABLES</small><p>{delivery}</p></div>
								</div>
								<small>02 / PROCESS</small><p>{process}</p>
								<small>03 / TOOLS &amp; TECHNOLOGY</small><p>{project.stack}</p>
							</div>
						</div>
					</div>
					{project.gallery && <div className="detail-gallery">{project.gallery.map((item, index) => (
						<figure className={item.fullPage ? 'full-page-figure' : undefined} key={item.src}>
							<button className={`gallery-image image-button${item.fullPage ? ' full-page-image' : ''}`} type="button" onClick={() => setViewer(item)} aria-label={`View full-size ${item.alt}`}>
								<img src={item.src} alt={item.alt} /><span className="view-label">VIEW FULL SIZE ↗</span>
							</button>
							<figcaption><small>0{index + 1} / {item.caption}</small></figcaption>
						</figure>
					))}</div>}
					<div className="detail-actions"><a className="cta" href="#work">Back to work</a></div>
				</section>
			</main>
			<footer>© {new Date().getFullYear()} NOLAN VOSS <a href="#home">BACK TO TOP ↑</a></footer>
			{viewer && <div className="image-viewer" role="dialog" aria-modal="true" aria-label="Full-size image viewer" onClick={() => setViewer(null)}>
				<button className="viewer-close" type="button" onClick={() => setViewer(null)} aria-label="Close image viewer">×</button>
				<img src={viewer.src} alt={viewer.alt} onClick={(event) => event.stopPropagation()} />
			</div>}
		</div>
	);
}

function App() {
	const [filter, setFilter] = useState('All');
	const [light, setLight] = useState(false);
	const [hash, setHash] = useState(window.location.hash);

	useEffect(() => {
		const updateHash = () => setHash(window.location.hash);
		window.addEventListener('hashchange', updateHash);
		return () => window.removeEventListener('hashchange', updateHash);
	}, []);

	if (hash.startsWith('#/project/')) {
		const slug = hash.replace('#/project/', '');
		const project = projects.find((item) => toSlug(item.name) === slug);
		if (project) return <ProjectPage project={project} light={light} setLight={setLight} />;
	}

	return (
		<div className={light ? 'site light' : 'site'}>
			<header>
				<a className="logo" href="#home" aria-label="Nolan Voss home">NV<span>.</span></a>
				<nav aria-label="Main navigation">
					<a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a>
					<button onClick={() => setLight(!light)} aria-label="Toggle color theme">{light ? '☾' : '☀'}</button>
				</nav>
			</header>
			<main id="home">
				<section className="hero">
					<div className="eyebrow"><i /> AVAILABLE FOR OPPORTUNITIES</div>
					<h1>DESIGN.<br />DEVELOP<span>.</span></h1>
					<div className="intro">
						<p>Nolan Voss — Senior Front-End Engineer &amp; Designer.<br />Creative thinking. Technical execution.</p>
						<a className="cta" href="#work">Explore my work ↘</a>
					</div>
					<div className="meta">BASED IN NEW YORK CITY <span>DESIGN × TECHNOLOGY</span></div>
				</section>
				<section id="work">
					<div className="sectionhead"><h2>Selected work<span>.</span></h2><small>01 / PORTFOLIO</small></div>
					<div className="filters" aria-label="Filter projects">
						{['All', 'Engineering', 'Web design', 'Graphic design'].map((item) => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
					</div>
					<div className="projects">
						{projects.filter((project) => filter === 'All' || project.type === filter).map((project, index) => (
							<article key={project.name}>
								<a className="art" href={`#/project/${toSlug(project.name)}`} aria-label={`View ${project.name} case study`}>
									<img src={project.image} alt={project.alt} /><small>CASE STUDY / {project.type.toUpperCase()}</small>
								</a>
								<div className="projecttitle"><h3>{project.name}</h3><small>0{index + 1}</small></div>
								<small>{project.stack}</small><p>{project.description}</p>
								<a className="case-link" href={`#/project/${toSlug(project.name)}`}>View case study ↗</a>
							</article>
						))}
					</div>
				</section>
				<section id="about" className="about"><small>02 / ABOUT</small><h2>Where design<br />meets code<span>.</span></h2><p>Detail-oriented Senior Front-End Engineer with 15+ years of experience in UX, web design, and digital product development, including 5+ years building modern applications using React, Node.js, and .NET. Proven expertise in component architecture, responsive design, and analytics-driven UX optimization using tools such as GA4, Tableau, Heap, and Microsoft Clarity.</p><p>I approach development with a strong design foundation, believing that great digital products are built at the intersection of usability, performance, and visual clarity.</p><small>CORE SKILLS</small><p>React · JavaScript · HTML5 · CSS3 / SCSS · Node.js · .NET / ASP.NET · REST APIs · UX / UI · Design Systems · Prototyping · GA4 · Tableau · Heap · Microsoft Clarity · Adobe Creative Suite · Git · Agile / Scrum</p></section>
				<section id="contact"><small>03 / CONTACT</small><h2>Let's build<br />something<span>.</span></h2><a className="cta" href="mailto:nolan_voss@hotmail.com">Get in touch ↗</a></section>
			</main>
			<footer>© {new Date().getFullYear()} NOLAN VOSS <a href="#home">BACK TO TOP ↑</a></footer>
		</div>
	);
}

createRoot(document.getElementById('root')).render(<App />);