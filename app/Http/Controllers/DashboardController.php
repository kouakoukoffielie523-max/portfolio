<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\Project;
use Illuminate\Support\Facades\Storage;

class DashboardController extends Controller
{
    public function index()
    {
        $hiddenIds = $this->dashboardRemovedMessageIds();
        $visibleMessages = ContactMessage::query()->whereNotIn('id', $hiddenIds);
        $messageCount = (clone $visibleMessages)->count();
        $messages = $visibleMessages->latest()->paginate(10);
        $projectCount = Project::count();

        return view('dashboard', compact('messages', 'messageCount', 'projectCount'));
    }

    public function removeMessageFromDashboard(ContactMessage $message)
    {
        $hiddenIds = $this->dashboardRemovedMessageIds();
        $messageId = (int) $message->getKey();

        if (!in_array($messageId, $hiddenIds, true)) {
            $hiddenIds[] = $messageId;
            Storage::disk(config('filesystems.dashboard_state_disk', 'local'))
                ->put('dashboard-removed-messages.json', json_encode($hiddenIds));
        }

        return redirect()->route('dashboard')->with('success', 'Message supprimé.');
    }

    private function dashboardRemovedMessageIds(): array
    {
        $disk = Storage::disk(config('filesystems.dashboard_state_disk', 'local'));
        $path = 'dashboard-removed-messages.json';

        if (!$disk->exists($path)) {
            return [];
        }

        $ids = json_decode($disk->get($path), true);

        if (!is_array($ids)) {
            return [];
        }

        return array_values(array_unique(array_filter(array_map('intval', $ids), fn ($id) => $id > 0)));
    }

}
