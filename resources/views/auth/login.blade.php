<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    @vite(['resources/css/login.css'])
    <title>Connexion administrateur · Portfolio</title>
</head>
<body class="admin-login-page">
    <main class="login-layout">
        <section class="login-card" aria-labelledby="login-title">
            <a class="login-back" href="/" aria-label="Retour à l’accueil">
                <span aria-hidden="true">←</span> Portfolio
            </a>

            <div class="login-heading">
                <span class="login-mark" aria-hidden="true"><span></span><span></span><span></span></span>
                <p class="login-eyebrow">ESPACE ADMINISTRATEUR</p>
                <h1 id="login-title">Bon retour</h1>
                <p class="login-subtitle">Connectez-vous à votre espace.</p>
            </div>

            @if ($errors->any())
                <div class="login-error" role="alert">{{ $errors->first() }}</div>
            @endif

            <form class="login-form" method="POST" action="{{ route('login.store') }}">
                @csrf

                <div class="login-field">
                    <label for="email">Adresse e-mail</label>
                    <input id="email" type="email" name="email" value="{{ old('email') }}" autocomplete="username" placeholder="vous@exemple.com" required autofocus>
                </div>

                <div class="login-field">
                    <label for="password">Mot de passe</label>
                    <input id="password" type="password" name="password" autocomplete="current-password" placeholder="Votre mot de passe" required>
                </div>

                <button class="login-submit" type="submit">
                    <span>Se connecter</span>
                    <span class="login-submit-arrow" aria-hidden="true">→</span>
                </button>
            </form>

            <p class="login-security"><span aria-hidden="true">✦</span> Connexion sécurisée à votre portfolio</p>

        </section>
    </main>
</body>
</html>
