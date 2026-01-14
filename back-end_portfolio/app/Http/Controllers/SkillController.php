<?php

namespace App\Http\Controllers;

use App\Models\Skill;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::orderBy('category')
                      ->orderBy('order')
                      ->get()
                      ->groupBy('category');

        return response()->json($skills);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'level' => 'required|integer|min:0|max:100',
            'category' => 'required|in:frontend,backend,tools',
            'order' => 'nullable|integer',
        ]);

        $skill = Skill::create($validated);
        
        return response()->json($skill, 201);
    }
}