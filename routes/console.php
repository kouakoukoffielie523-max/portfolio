<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Validator;
use App\Models\User;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('admin:create', function () {
    $name = trim((string) $this->ask('Nom complet'));
    $email = mb_strtolower(trim((string) $this->ask('Adresse e-mail')));
    $password = (string) $this->secret('Mot de passe (12 caractères minimum)');
    $passwordConfirmation = (string) $this->secret('Confirmer le mot de passe');

    $validator = Validator::make([
        'name' => $name,
        'email' => $email,
        'password' => $password,
        'password_confirmation' => $passwordConfirmation,
    ], [
        'name' => 'required|string|max:255',
        'email' => 'required|email|max:255|unique:users,email',
        'password' => 'required|string|min:12|confirmed',
    ], [
        'email.unique' => 'Cette adresse e-mail possède déjà un compte.',
        'password.min' => 'Le mot de passe doit contenir au moins 12 caractères.',
        'password.confirmed' => 'Les mots de passe ne correspondent pas.',
    ]);

    if ($validator->fails()) {
        foreach ($validator->errors()->all() as $error) {
            $this->error($error);
        }

        return 1;
    }

    User::create([
        'name' => $name,
        'email' => $email,
        'password' => $password,
    ]);

    $this->info('Compte administrateur créé. Vous pouvez maintenant vous connecter.');

    return 0;
})->purpose('Créer un compte administrateur pour le tableau de bord');

Artisan::command('admin:reset-password {email}', function (string $email) {
    $user = User::where('email', mb_strtolower(trim($email)))->first();

    if (! $user) {
        $this->error('Aucun compte ne correspond à cette adresse e-mail.');

        return 1;
    }

    $password = (string) $this->secret('Nouveau mot de passe (12 caractères minimum)');
    $passwordConfirmation = (string) $this->secret('Confirmer le mot de passe');

    $validator = Validator::make([
        'password' => $password,
        'password_confirmation' => $passwordConfirmation,
    ], [
        'password' => 'required|string|min:12|confirmed',
    ], [
        'password.min' => 'Le mot de passe doit contenir au moins 12 caractères.',
        'password.confirmed' => 'Les mots de passe ne correspondent pas.',
    ]);

    if ($validator->fails()) {
        foreach ($validator->errors()->all() as $error) {
            $this->error($error);
        }

        return 1;
    }

    $user->password = $password;
    $user->save();

    $this->info('Mot de passe administrateur réinitialisé.');

    return 0;
})->purpose('Réinitialiser le mot de passe d’un compte administrateur');
