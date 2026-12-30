<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow, noarchive">
    <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
    @vite(['resources/css/project-create.css'])
    <title>Ajouter un projet · Portfolio</title>
</head>
<body class="project-create-page">
    <main class="project-create-layout">
        <a class="project-create-back" href="{{ route('dashboard') }}">← Retour au dashboard</a>
        <section class="project-create-card" aria-labelledby="project-create-title">
            <header class="project-create-heading">
                <p class="project-create-eyebrow">PORTFOLIO · ADMINISTRATION</p>
                <h1 id="project-create-title">Ajouter un projet</h1>
                <p>Présentez une réalisation dans votre portfolio.</p>
            </header>

            @if($errors->any())
                <div class="project-create-errors" role="alert">
                    @foreach($errors->all() as $error)
                        <p>{{ $error }}</p>
                    @endforeach
                </div>
            @endif

            <form class="project-create-form" method="POST" action="{{ route('projects.store') }}" enctype="multipart/form-data">
                @csrf
                <div class="project-create-field">
                    <label for="title">Titre</label>
                    <input id="title" name="title" type="text" value="{{ old('title') }}" autocomplete="off" required>
                </div>
                <div class="project-create-field">
                    <label for="description">Description</label>
                    <textarea id="description" name="description" rows="5" required>{{ old('description') }}</textarea>
                </div>
                <div class="project-create-field">
                    <label for="image">Image du projet</label>
                    <input id="image" class="project-create-file" name="image" type="file" accept="image/jpeg,image/png,image/webp">
                    <small>Formats acceptés : JPG, PNG ou WebP.</small>
                </div>
                <div class="project-create-field">
                    <label for="project_url">Lien du projet <span>(facultatif)</span></label>
                    <input id="project_url" name="project_url" type="url" value="{{ old('project_url') }}" placeholder="https://exemple.com">
                </div>
                <button class="project-create-submit" type="submit">Ajouter au portfolio <span aria-hidden="true">↗</span></button>
            </form>
        </section>
    </main>
</body>
</html>
