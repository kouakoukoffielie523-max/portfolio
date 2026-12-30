<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Ajouter un projet</title>
</head>
<body>
    <h1>Ajouter un projet</h1>

    @foreach($errors->all() as $error)
        <p>{{ $error }}</p>
    @endforeach

    <form method="POST"
          action="{{ route('projects.store') }}"
          enctype="multipart/form-data">
        @csrf

        <p>
            <label>Titre</label><br>
            <input name="title" value="{{ old('title') }}" required>
        </p>

        <p>
            <label>Description</label><br>
            <textarea name="description" required>{{ old('description') }}</textarea>
        </p>

        <p>
            <label>Image du projet</label><br>
            <input type="file" name="image"
                   accept=".jpg,.jpeg,.png,.webp">
        </p>

        <p>
            <label>Lien du projet</label><br>
            <input type="url" name="project_url"
                   value="{{ old('project_url') }}"
                   placeholder="https://example.com">
        </p>

        <button type="submit">Ajouter</button>
    </form>

    <a href="{{ route('dashboard') }}">Retour au dashboard</a>
</body>
</html>