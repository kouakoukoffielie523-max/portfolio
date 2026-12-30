<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    @vite(['resources/css/dashboard.css', 'resources/js/dashboard-liquid-ether.jsx'])
    <title>Dashboard admin · Portfolio</title>
</head>
<body class="dashboard-page">
    <div class="dashboard-liquid-ether" data-dashboard-liquid-ether aria-hidden="true"></div>
    <div class="dashboard-shell">
        <aside class="dashboard-rail" aria-label="Navigation admin">
            <a class="dashboard-mark" href="{{ route('dashboard') }}" aria-label="Dashboard">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.2 12 5l8 7.2M6.5 10.5V19h11v-8.5M10 19v-5h4v5"/></svg>
            </a>
            <nav class="rail-links">
                <a class="rail-link is-active" href="{{ route('dashboard') }}" aria-label="Messages" title="Messages">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9l-5 3v-14ZM8 10h8M8 13h5"/></svg>
                </a>
                <a class="rail-link" href="{{ url('/') }}" aria-label="Voir le portfolio" title="Voir le portfolio">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.8 12h16.4M12 3.5c2.1 2.3 3.2 5.1 3.2 8.5s-1.1 6.2-3.2 8.5C9.9 18.2 8.8 15.4 8.8 12s1.1-6.2 3.2-8.5Z"/></svg>
                </a>
            </nav>
            <form class="rail-logout" method="POST" action="{{ route('logout') }}">
                @csrf
                <button class="rail-link" type="submit" aria-label="Se déconnecter" title="Se déconnecter">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 5H5v14h5M14 8l4 4-4 4M8 12h10"/></svg>
                </button>
            </form>
        </aside>

        <main class="dashboard-main">
            <header class="dashboard-topbar glass-surface">
                <div class="welcome-block">
                    <div class="admin-avatar" aria-hidden="true">{{ strtoupper(substr(auth()->user()->name ?? 'A', 0, 1)) }}</div>
                    <div>
                        <p class="eyebrow">ESPACE ADMINISTRATEUR</p>
                        <h1>Bonjour, {{ auth()->user()->name ?? 'Admin' }}</h1>
                    </div>
                </div>
                <div class="topbar-actions">
                    <span class="topbar-date">{{ now()->locale('fr')->translatedFormat('l j F') }}</span>
                    <a class="topbar-home" href="{{ url('/') }}">Voir le portfolio <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            @if(session('success'))
                <div class="dashboard-notice" role="status">{{ session('success') }}</div>
            @endif

            <section class="dashboard-heading">
                <div>
                    <p class="eyebrow">VOTRE ACTIVITÉ</p>
                    <h2>Vue d’ensemble</h2>
                    <p class="section-subtitle">Retrouvez les messages et gérez les projets de votre portfolio.</p>
                </div>
                <a class="primary-action" href="{{ route('projects.create') }}"><span aria-hidden="true">＋</span> Ajouter un projet</a>
            </section>

            <section class="stats-grid" aria-label="Résumé du portfolio">
                <article class="stat-card glass-surface">
                    <div class="stat-icon stat-icon--blue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9l-5 3v-14ZM8 10h8M8 13h5"/></svg></div>
                    <div><p class="stat-label">Messages reçus</p><strong>{{ $messageCount }}</strong></div>
                    <span class="stat-caption">au total</span>
                </article>
                <article class="stat-card glass-surface">
                    <div class="stat-icon stat-icon--lavender"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8h8v8H8zM4 9h4M16 15h4"/></svg></div>
                    <div><p class="stat-label">Projets publiés</p><strong>{{ $projectCount }}</strong></div>
                    <span class="stat-caption">dans le portfolio</span>
                </article>
                <article class="stat-card glass-surface">
                    <div class="stat-icon stat-icon--mint"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg></div>
                    <div><p class="stat-label">Dernière réception</p><strong class="stat-latest">{{ $messages->first()?->created_at?->locale('fr')->diffForHumans() ?? 'Aucun message' }}</strong></div>
                    <span class="stat-caption">message le plus récent</span>
                </article>
            </section>

            <section class="content-grid">
                <section class="messages-panel glass-surface" aria-labelledby="messages-title">
                    <div class="panel-heading">
                        <div>
                            <p class="eyebrow">BOÎTE DE RÉCEPTION</p>
                        <h2 id="messages-title">Messages reçus <span class="count-pill">{{ $messages->total() }}</span></h2>
                        </div>
                        <span class="panel-dot" aria-label="Messages récents"></span>
                    </div>

                    <div class="message-list">
                        @forelse($messages as $message)
                            <article class="message-card">
                                <div class="message-avatar" aria-hidden="true">{{ strtoupper(substr($message->name, 0, 1)) }}{{ strtoupper(substr($message->prenom, 0, 1)) }}</div>
                                <div class="message-content">
                                    <div class="message-meta">
                                        <div><h3>{{ $message->prenom }} {{ $message->name }}</h3><a href="mailto:{{ $message->email }}">{{ $message->email }}</a></div>
                                        <div class="message-actions">
                                            <time datetime="{{ $message->created_at?->toIso8601String() }}">{{ $message->created_at?->format('d/m/Y · H:i') }}</time>
                                            <form class="message-delete-form" method="POST" action="{{ route('messages.remove-from-dashboard', $message) }}" onsubmit="return confirm('Supprimer ce message ?')">
                                                @csrf
                                                <button class="message-delete" type="submit" aria-label="Supprimer le message de {{ $message->prenom }} {{ $message->name }}">Supprimer</button>
                                            </form>
                                        </div>
                                    </div>
                                    <p class="message-text">{{ $message->message }}</p>
                                </div>
                            </article>
                        @empty
                            <div class="empty-state">
                                <div class="empty-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9l-5 3v-14ZM8 10h8M8 13h5"/></svg></div>
                                <h3>La boîte de réception est vide</h3>
                                <p>Les messages envoyés depuis le formulaire apparaîtront ici.</p>
                            </div>
                        @endforelse
                    </div>

                    @if($messages->hasPages())
                        <div class="pagination-wrap">{{ $messages->links() }}</div>
                    @endif
                </section>

                <aside class="quick-panel glass-surface">
                    <div class="quick-illustration" aria-hidden="true"><span class="orbit orbit-one"></span><span class="orbit orbit-two"></span><span class="orbit-core">✦</span></div>
                    <p class="eyebrow">PORTFOLIO</p>
                    <h2>Faites évoluer votre espace</h2>
                    <p>Retrouvez vos messages et les informations essentielles de votre portfolio au même endroit.</p>
                    <div class="quick-divider"></div>
                    <a class="quick-link" href="{{ url('/') }}"><span class="quick-link-icon">↗</span><span><strong>Ouvrir le site</strong><small>Voir le portfolio public</small></span><span class="quick-arrow">→</span></a>
                </aside>
            </section>

            <footer class="dashboard-footer"><span>Portfolio · Espace admin</span><span>© {{ now()->year }} · Tous droits réservés</span></footer>
        </main>
    </div>
</body>
</html>
