<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DashboardAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_guest_is_redirected_to_login_from_dashboard(): void
    {
        $this->get(route('dashboard'))
            ->assertRedirect(route('login'));
    }

    public function test_user_can_sign_in_and_view_dashboard(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'secret-password',
        ]);

        $this->post(route('login.store'), [
            'email' => 'admin@example.com',
            'password' => 'secret-password',
        ])->assertRedirect(route('dashboard'));

        $this->get(route('dashboard'))
            ->assertOk()
            ->assertSee('Messages reçus');
    }

    public function test_invalid_credentials_do_not_authenticate_user(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'secret-password',
        ]);

        $this->post(route('login.store'), [
            'email' => 'admin@example.com',
            'password' => 'wrong-password',
        ])->assertSessionHasErrors('email');

        $this->get(route('dashboard'))
            ->assertRedirect(route('login'));
    }

    public function test_contact_submission_is_saved_and_shown_on_dashboard(): void
    {
        $user = User::factory()->create();

        $this->post(route('contact.store'), [
            'name' => 'Jean',
            'prenom' => 'Dupont',
            'email' => 'jean@example.com',
            'message' => 'Bonjour, je souhaite vous contacter.',
        ])->assertRedirect(route('contact.create'))
            ->assertSessionHas('success');

        $this->assertDatabaseHas('contact_messages', [
            'name' => 'Jean',
            'prenom' => 'Dupont',
            'email' => 'jean@example.com',
            'message' => 'Bonjour, je souhaite vous contacter.',
        ]);

        $this->actingAs($user)
            ->get(route('dashboard'))
            ->assertOk()
            ->assertSee('jean@example.com')
            ->assertSee('Bonjour, je souhaite vous contacter.');
    }

    public function test_admin_can_be_created_with_interactive_command(): void
    {
        $this->artisan('admin:create')
            ->expectsQuestion('Nom complet', 'Admin')
            ->expectsQuestion('Adresse e-mail', 'admin@example.com')
            ->expectsQuestion('Mot de passe (12 caractères minimum)', 'secure-password-123')
            ->expectsQuestion('Confirmer le mot de passe', 'secure-password-123')
            ->expectsOutput('Compte administrateur créé. Vous pouvez maintenant vous connecter.')
            ->assertSuccessful();

        $this->assertDatabaseHas('users', [
            'name' => 'Admin',
            'email' => 'admin@example.com',
        ]);

        $this->assertTrue(
            \Illuminate\Support\Facades\Hash::check(
                'secure-password-123',
                User::where('email', 'admin@example.com')->value('password'),
            ),
        );
    }

    public function test_admin_password_can_be_reset_with_interactive_command(): void
    {
        User::factory()->create([
            'email' => 'admin@example.com',
            'password' => 'old-password',
        ]);

        $this->artisan('admin:reset-password admin@example.com')
            ->expectsQuestion('Nouveau mot de passe (12 caractères minimum)', 'new-secure-password')
            ->expectsQuestion('Confirmer le mot de passe', 'new-secure-password')
            ->expectsOutput('Mot de passe administrateur réinitialisé.')
            ->assertSuccessful();

        $this->assertTrue(
            \Illuminate\Support\Facades\Hash::check(
                'new-secure-password',
                User::where('email', 'admin@example.com')->value('password'),
            ),
        );
    }
}
