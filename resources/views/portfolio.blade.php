<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="author" content="Kouakou Koffi Elie">
    <meta name="description" content="Portfolio de Kouakou Koffi Elie, développeur web Full Stack et motion designer à Yamoussoukro. Découvrez ses projets, ses compétences et son univers créatif.">
    <meta name="robots" content="index, follow, max-image-preview:large">
    <meta name="theme-color" content="#111629">
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="canonical" href="{{ url('/') }}">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Portfolio de Kouakou Koffi Elie">
    <meta property="og:title" content="Kouakou Koffi Elie — Développeur Web Full Stack &amp; Motion Designer">
    <meta property="og:description" content="Découvrez les projets et compétences de Kouakou Koffi Elie, développeur web Full Stack et motion designer à Yamoussoukro.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:image" content="{{ asset('images/about-portrait.png') }}">
    <meta property="og:image:alt" content="Portrait de Kouakou Koffi Elie">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Kouakou Koffi Elie — Développeur Web Full Stack &amp; Motion Designer">
    <meta name="twitter:description" content="Découvrez ses projets, ses compétences et son univers créatif.">
    <meta name="twitter:image" content="{{ asset('images/about-portrait.png') }}">
    @php
        $portfolioStructuredData = [
            '@context' => 'https://schema.org',
            '@type' => 'Person',
            'name' => 'Kouakou Koffi Elie',
            'url' => url('/'),
            'image' => asset('images/about-portrait.png'),
            'jobTitle' => 'Développeur web Full Stack et motion designer',
            'description' => 'Développeur web Full Stack et motion designer à Yamoussoukro, passionné par Laravel, JavaScript et la création numérique.',
            'address' => [
                '@type' => 'PostalAddress',
                'addressLocality' => 'Yamoussoukro',
                'addressCountry' => 'CI',
            ],
            'knowsAbout' => ['PHP', 'Laravel', 'JavaScript', 'Développement web', 'Motion design', 'Modélisation 3D'],
        ];
    @endphp
    <script type="application/ld+json">@json($portfolioStructuredData, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)</script>
    <style>
        body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; background: #edf3f9; color: #15263a; }
        #accueil.hero-grid { position: relative; isolation: isolate; overflow: hidden; min-height: 100vh; min-height: 100svh; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between; padding: 100px clamp(20px, 7vw, 112px); background: #111629; color: white; }
        .hero-grid__motion, .hero-grid__shade { position: absolute; inset: 0; pointer-events: none; }
        .hero-grid__shade { background: linear-gradient(90deg, #0b172bd9, #0b172b55 48%, #0b172bc4); z-index: 1; }
        .hero-identity, .hero-contact { position: relative; z-index: 2; }
        .hero-identity--motion { text-align: right; }
        .hero-identity h1, .hero-identity h2 { margin: 0; }
        .hero-contact { position: absolute; left: 50%; bottom: 5vh; transform: translateX(-50%); }
        .hero-contact a { display: inline-block; color: white; border: 1px solid #b6dcff; border-radius: 99px; padding: 13px 26px; text-decoration: none; white-space: nowrap; }
        .portfolio-header { position: absolute; z-index: 20; top: 10px; width: 100%; box-sizing: border-box; }
    </style>
    @viteReactRefresh
    @vite(['resources/css/portfolio-entry.css', 'resources/js/app.js', 'resources/css/contact.css'])
    <title>Kouakou Koffi Elie — Développeur Web Full Stack &amp; Motion Designer</title>
</head>
<body>
        <header class="portfolio-header"><div class="mobile-card-nav" data-mobile-card-nav data-contact="{{ route('contact.create') }}" data-admin="{{ route('login') }}"></div>
        <div data-gooey-nav>
            <nav aria-label="Navigation principale">
                <a href="#accueil">Accueil</a>
                <a href="#apropos">À propos</a>
                <a href="#competences">Compétences</a>
                <a href="#projets">Projets</a>
            </nav>
        </div>
        <div class="header-actions header-actions-right">
            <a class="header-action header-action-secondary" href="{{ route('login') }}">Espace admin</a>
        </div>
    </header>

    <main>
        <section id="accueil" class="hero-static hero-grid">
            <div class="hero-grid__motion" data-home-grid aria-hidden="true"></div>
            <div class="hero-grid__shade" aria-hidden="true"></div>
            <div class="hero-identity hero-identity--dev">
                <span class="hero-eyebrow">Kouakou Koffi Elie</span>
                <h1>Développeur web Full Stack</h1>
            </div>
            <div class="hero-identity hero-identity--motion">
                <span class="hero-eyebrow">Création numérique</span>
                <h2>Motion Design</h2>
            </div>
            <div class="hero-contact">
                <a href="{{ route('contact.create') }}">Me contacter</a>
            </div>
        </section>

        <section id="apropos" aria-labelledby="apropos-title">
            <div class="about-layout">
                <header class="about-heading" data-about-reveal>
                    <span class="about-kicker">Profil</span>
                    <h2 id="apropos-title">À propos <br>de moi</h2>
                </header>
                <div data-about-lanyard></div>
                <div class="about-content">
                    <p class="about-lead" data-about-reveal>Je suis Kouakou Koffi Elie, étudiant en deuxième année de licence (L2) à l’Université internationale de Yamoussoukro.</p>
                    <p data-about-reveal>Passionné par le développement web, la création numérique et le motion design, je développe mes compétences en PHP, Laravel, JavaScript et modélisation 3D.</p>
                    <p data-about-reveal>Curieux et motivé, j’aime apprendre de nouvelles technologies et les mettre en pratique à travers des projets créatifs. Mon objectif est de concevoir des expériences web modernes, fonctionnelles et visuellement captivantes.</p>
                    <p class="about-motto" data-about-reveal>Ma devise de développeur ? Chaque bug est une occasion d’améliorer mon code. et ma patience !</p>
                </div>
            </div>
        </section>

        <section id="competences">
            <div class="skills-heading">
                <h2>Mes compétences</h2>
                <p>Du développement web au motion design, voici les technologies et outils que j’utilise pour créer mes projets.</p>
            </div>
            <div data-skill-logo-loop></div>
            </section>

        <section id="projets" aria-labelledby="projets-title">
            <div class="projects-heading">
                <h2 id="projets-title">Mes projets</h2>
                <p>Une sélection de mes réalisations en développement web et en création numérique.</p>
            </div>
            <div data-project-folder></div>
            <div class="projects-grid">
                @foreach($projects as $project)
                    <article class="project-card" data-project-title="{{ $project->title }}">
                        @if($project->image)
                            <div class="project-card__visual">
                                <img src="{{ \Illuminate\Support\Facades\Storage::disk(config('filesystems.project_disk', 'public'))->url($project->image) }}" alt="{{ $project->title }}" loading="lazy" decoding="async">
                            </div>
                        @else
                            <div class="project-card__visual project-card__placeholder" aria-hidden="true">
                                <span>{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                            </div>
                        @endif
                        <div class="project-card__body">
                            <h3>{{ $project->title }}</h3>
                            <p>{{ $project->description }}</p>
                            @if($project->project_url)
                                <a class="project-card__link" href="{{ $project->project_url }}">Voir le projet</a>
                            @endif
                        </div>
                    </article>
                @endforeach
            </div>
        </section>

        <section id="contact" aria-labelledby="contact-title">
            <div class="contact-callout">
                <div class="contact-callout__copy">
                    <h2 id="contact-title">Me contacter</h2>
                    <p>Un projet web ou une idée créative ? Écrivez-moi pour en discuter.</p>
                </div>
                <a class="contact-callout__button" href="{{ route('contact.create') }}">Envoyer un message</a>
            </div>
        </section>
    </main>

    <footer class="portfolio-footer">
        <div class="portfolio-footer__bottom">
            <p>&copy; {{ date('Y') }} Portfolio</p>
            <a class="portfolio-footer__top" href="#accueil"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span>Retour en haut</span></a>
        </div>
    </footer>
</body>
</html>
