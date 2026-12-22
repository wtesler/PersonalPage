/**
 * Centralized site content and portfolio data.
 * Projects are populated from public GitHub repositories at https://github.com/wtesler.
 * Bio, career timeline, and social links can be customized below.
 */

export const PROFILE = {
	name: 'Will Tesler',
	monogram: 'will tesler.',
	role: 'Software Engineer & Systems Builder',
	headline: 'Building fast, resilient software across web, desktop, and systems.',
	summary:
		'I am a software engineer focused on crafting fast, practical software—from high-performance Rust networking tools and 10-foot desktop apps to clean web libraries and offline-first mobile utilities.',
	location: 'United States',
	availability: 'Open to interesting conversations & collaborations',
	email: 'willtesler@gmail.com',
	github: 'https://github.com/wtesler',
	linkedin: 'https://linkedin.com/in/willtesler', // Placeholder: update with your profile URL
	headshot: '/images/headshot.png'
};

export const NAV_LINKS = [
	{ name: 'Home', path: '/' },
	{ name: 'About', path: '/about' },
	{ name: 'Portfolio', path: '/portfolio' }
];

export const PRINCIPLES = [
	{
		number: '01',
		title: 'Platform-first engineering',
		description:
			'Lean on native OS, network, and web-platform primitives before reaching for heavy abstractions—yielding faster execution and longer-lived code.'
	},
	{
		number: '02',
		title: 'Clarity over cleverness',
		description:
			'Interfaces and architectures should communicate their intent immediately. Good software removes friction instead of adding ceremony.'
	},
	{
		number: '03',
		title: 'Performance as craft',
		description:
			'Whether tuning Linux UDP packet relays or browser paint times, latency and responsiveness shape how trustworthy software feels.'
	}
];

export const PROJECTS = [
	{
		id: 'udp-relay',
		title: 'udp-relay',
		year: '2026',
		category: 'Systems',
		featured: true,
		image: '/images/projects/udp-relay.jpg',
		imageAlt: 'Network packet flow and telemetry visual for the udp-relay Rust server',
		summary:
			'High-performance Linux UDP relay server written in Rust with generation-tagged session tokens, O(1) control plane, and Prometheus observability.',
		details:
			'Engineered a low-latency UDP relay server in Rust targeting Linux networking primitives (recvmmsg, sendmmsg, SO_REUSEPORT, eventfd). Designed for safe, high-throughput session routing without broadcast overhead, paired with a companion C# client (RudpClientCsharp).',
		role: 'Creator & Author',
		highlights: [
			'Anti-ABA 5-bit generation-tagged session tokens verified on every Data, Heartbeat, and Disconnect packet',
			'Decoupled O(1) HTTP/JSON control plane with unpredictable 64-bit worker-routed join codes and optional Bearer auth',
			'Built-in JSON and Prometheus metrics endpoints (/metrics, /metrics/prometheus) with graceful SIGINT/SIGTERM shutdown'
		],
		tech: ['Rust', 'Linux UDP', 'SO_REUSEPORT', 'Prometheus'],
		liveUrl: null,
		repoUrl: 'https://github.com/wtesler/udp-relay'
	},
	{
		id: 'home-theater',
		title: 'HomeTheater (TvKioskWrapper)',
		year: '2026',
		category: 'Desktop',
		featured: true,
		image: '/images/projects/home-theater.jpg',
		imageAlt: '10-foot living room streaming launchpad UI for HomeTheater HTPC wrapper',
		summary:
			'Borderless Windows 10/11 10-foot HTPC kiosk wrapper around Edge WebView2 with 4K UHD HDR PlayReady SL3000 playback and custom D-Pad navigators.',
		details:
			'Built with C#, .NET 10, and WPF to turn a Windows HTPC into a dedicated couch streaming client controlled by physical TV remotes. Launches both web streaming apps (HBO Max, Prime Video, YouTube on TV) and native 10-foot desktop apps like Plex HTPC from a unified Launchpad.',
		role: 'Creator & Author',
		highlights: [
			'Hardware-backed PlayReady SL3000 DRM and GPU decode flags for native 4K UHD & HDR playback with zero browser chrome',
			'Injected semantic D-Pad navigation core with per-service adapters, high-contrast focus ring, and automatic 10-foot on-screen keyboard',
			'Global F1/F2 remote hotkeys, audio/picture settings overlay, isolated profiles, and seamless external app launching'
		],
		tech: ['C#', '.NET 10', 'WPF', 'WebView2', 'JavaScript'],
		liveUrl: null,
		repoUrl: 'https://github.com/wtesler/HomeTheater'
	},
	{
		id: 'speed-test',
		title: 'speed-test',
		year: '2026',
		category: 'Desktop',
		featured: true,
		image: '/images/projects/speed-test.jpg',
		imageAlt: 'Dark-mode network speed test desktop UI built with Rust and Iced',
		summary:
			'Minimal, high-performance desktop network speed test application written in Rust, powered by the Measurement Lab (M-Lab) NDT7 protocol.',
		details:
			'A native compiled desktop utility for measuring real-time download throughput, upload throughput, and network latency using the open M-Lab NDT7 protocol, wrapped in a sleek dark-mode interface built with Iced 0.13.',
		role: 'Creator & Author',
		highlights: [
			'Implements reliable network throughput and latency measurement over the M-Lab NDT7 protocol',
			'Live streaming metrics for download speed, upload speed, and round-trip latency',
			'Native Rust desktop binary built with Iced 0.13 for minimal memory and startup overhead'
		],
		tech: ['Rust', 'Iced', 'NDT7', 'Desktop UI'],
		liveUrl: null,
		repoUrl: 'https://github.com/wtesler/speed-test'
	},
	{
		id: 'hot-tub-manager',
		title: 'HotTubManager',
		year: '2026',
		category: 'Mobile',
		featured: false,
		image: null,
		imageAlt: '',
		summary:
			'100% offline Android maintenance companion tailored to the LS450DX spa, featuring guided checklists, water chemistry tracking, and reliable reminders.',
		details:
			'Bespoke Kotlin Android app designed around zero cloud dependencies. Tracks six recurring maintenance cadences with gated safety checklists, countdown timers, local Room/DataStore persistence, and AlarmManager + WorkManager reminder reconciliation.',
		role: 'Creator & Author',
		highlights: [
			'Local-first persistence with Android Room and DataStore—no accounts or cloud servers required',
			'Exact and fallback AlarmManager reminders paired with WorkManager safety-net reconciliation',
			'Interactive 7-step startup sequence, recurring cartridge/filter schedules, and water-chemistry dosing timers'
		],
		tech: ['Kotlin', 'Android', 'Room', 'WorkManager'],
		liveUrl: null,
		repoUrl: 'https://github.com/wtesler/HotTubManager'
	},
	{
		id: 'web-fetch-client',
		title: 'web-fetch-client',
		year: '2025',
		category: 'Open Source',
		featured: false,
		image: null,
		imageAlt: '',
		summary:
			'Zero-dependency REST client built on the native Web Fetch API that adds automatic retries, request timeouts, and ergonomic JSON handling.',
		details:
			'Published on npm as a lightweight, dependency-free wrapper around the standard fetch API. Exposes a single clean request function with automatic JSON serialization/parsing, query parameter encoding, configurable retries, timeouts, and automatic rejection on HTTP >= 400.',
		role: 'Author & Maintainer',
		highlights: [
			'Zero external dependencies—runs anywhere the standard Web Fetch API is supported',
			'Built-in retry logic, timeout support, and automatic HTTP error status rejection',
			'Published to npm with a minimal single-function API surface'
		],
		tech: ['JavaScript', 'Fetch API', 'npm'],
		liveUrl: 'https://www.npmjs.com/package/web-fetch-client',
		repoUrl: 'https://github.com/wtesler/web-fetch-client'
	},
	{
		id: 'cranny',
		title: 'cranny',
		year: '2024',
		category: 'Open Source',
		featured: false,
		image: null,
		imageAlt: '',
		summary:
			'Node.js server architecture designed around segmentation, isolation, and safe request handling.',
		details:
			'An exploration into structuring Node.js backend services with strong request boundaries, modular route isolation, and defensive error handling.',
		role: 'Creator & Author',
		highlights: [
			'Emphasizes clean segmentation between request handling layers and business logic',
			'Designed for predictable isolation and safe request lifecycle management',
			'Lightweight JavaScript implementation with minimal runtime overhead'
		],
		tech: ['JavaScript', 'Node.js', 'Server Architecture'],
		liveUrl: null,
		repoUrl: 'https://github.com/wtesler/cranny'
	}
];

export const EXPERIENCE = [
	{
		period: '2024 — Present',
		role: 'Senior Software Engineer',
		company: 'Acme Web Systems (Placeholder)',
		summary:
			'Leading frontend architecture and web platform initiatives, mentoring engineers, and shipping high-impact customer-facing web applications.'
	},
	{
		period: '2021 — 2024',
		role: 'Software Engineer',
		company: 'Northstar Digital (Placeholder)',
		summary:
			'Built full-stack web products, modernized legacy frontends into modular component architectures, and improved Core Web Vitals across key user journeys.'
	},
	{
		period: '2019 — 2021',
		role: 'Web Developer',
		company: 'Studio Foundry (Placeholder)',
		summary:
			'Collaborated closely with product designers to deliver responsive marketing sites, interactive prototypes, and bespoke web tools.'
	}
];

export const CAPABILITIES = [
	{
		group: 'Web & UI',
		items: ['Svelte / SvelteKit', 'JavaScript & TypeScript', 'Semantic HTML & Modern CSS', 'WebView2 & Desktop UI', 'REST & Web APIs']
	},
	{
		group: 'Systems & Native',
		items: ['Rust & Linux Networking', 'C# / .NET & WPF', 'Kotlin & Android', 'UDP / WebSocket Relays', 'Performance Profiling']
	},
	{
		group: 'Craft & Reliability',
		items: ['Observability & Metrics', 'Offline-First Persistence', 'Zero-Dependency Libraries', 'Accessibility & UX', 'Clean Architecture']
	}
];
