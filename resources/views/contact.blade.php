<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Contactez Kouakou Koffi Elie pour parler d’un projet web, d’une collaboration ou de motion design.">
    <meta name="robots" content="index, follow">
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    <link rel="canonical" href="{{ route('contact.create') }}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:title" content="Me contacter — Kouakou Koffi Elie">
    <meta property="og:description" content="Échangeons sur votre projet web ou créatif.">
    <meta property="og:url" content="{{ route('contact.create') }}">
    @viteReactRefresh
    @vite(['resources/css/contact.css', 'resources/css/contact-scene.css', 'resources/css/contact-lightfall.css'])
    @vite(['resources/js/contact-sling.jsx', 'resources/js/contact-aero.jsx'])
    <title>Me contacter — Kouakou Koffi Elie</title>
</head>
<body class="contact-page">
    <main class="contact-page__inner">
        <div data-contact-aero style="display:block"></div>
        <div class="contact-scene" style="display:none" aria-hidden="true">
            <img src="{{ asset('images/contact-landscape.svg') }}" alt="">
            <span>Bienvenue</span>
        </div>
        <div class="contact-panel">
            <a class="contact-page__back" href="/#contact">← Retour au portfolio</a>
            <header class="contact-panel__header">
                <p class="contact-panel__greeting">Bonjour !</p>
                <h1>Me contacter</h1>
                <p class="contact-page__intro">Présentez-moi votre idée ou envoyez-moi un message.</p>
            </header>
            @if(session('success'))
                <p class="contact-notice" role="status">{{ session('success') }}</p>
            @endif
            @if($errors->any())
                <div class="contact-notice contact-notice--error" role="alert">
                    @foreach($errors->all() as $error)
                        <div>{{ $error }}</div>
                    @endforeach
                </div>
            @endif
            <form class="contact-form" method="POST" action="{{ route('contact.store') }}">
                @csrf
                <div class="contact-form__row">
                    <div class="contact-form__field">
                        <label for="contact-name">Nom</label>
                        <input id="contact-name" name="name" autocomplete="family-name" value="{{ old('name') }}" required>
                    </div>
                    <div class="contact-form__field">
                        <label for="contact-prenom">Prénom</label>
                        <input id="contact-prenom" name="prenom" autocomplete="given-name" value="{{ old('prenom') }}" required>
                    </div>
                </div>
                <div class="contact-form__field">
                    <label for="contact-email">Adresse e-mail</label>
                    <input id="contact-email" type="email" name="email" autocomplete="email" value="{{ old('email') }}" required>
                </div>
                <div class="contact-form__field">
                    <label for="contact-message">Message</label>
                    <textarea id="contact-message" name="message" required>{{ old('message') }}</textarea>
                </div>
                                <div data-contact-sling></div>
                <noscript><button class="contact-submit" type="submit">Envoyer le message</button></noscript>
            </form>
        </div>
    </main>
</body>
</html>



