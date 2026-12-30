<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function create()
    {
        return view('projects.create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'project_url' => 'nullable|url:http,https|max:2048',
        ]);

        $data['image'] = $request->hasFile('image')
            ? $request->file('image')->store('projects', config('filesystems.project_disk', 'public'))
            : null;

        Project::create($data);

        return redirect()->route('dashboard')
            ->with('success', 'Projet ajouté !');
    }
}
