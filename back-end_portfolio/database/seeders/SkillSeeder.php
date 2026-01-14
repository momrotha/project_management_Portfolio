<?php

namespace Database\Seeders;

use App\Models\Skill;
use Illuminate\Database\Seeder;

class SkillSeeder extends Seeder
{
    public function run()
    {
        $skills = [
            // Frontend
            ['name' => 'HTML', 'level' => 90, 'category' => 'frontend', 'order' => 1],
            ['name' => 'CSS / Tailwind', 'level' => 85, 'category' => 'frontend', 'order' => 2],
            ['name' => 'JavaScript', 'level' => 80, 'category' => 'frontend', 'order' => 3],
            ['name' => 'React', 'level' => 75, 'category' => 'frontend', 'order' => 4],
            
            // Backend
            ['name' => 'PHP', 'level' => 70, 'category' => 'backend', 'order' => 1],
            ['name' => 'MySQL', 'level' => 75, 'category' => 'backend', 'order' => 2],
            ['name' => 'Laravel', 'level' => 65, 'category' => 'backend', 'order' => 3],
            
            // Tools
            ['name' => 'Git & GitHub', 'level' => 80, 'category' => 'tools', 'order' => 1],
            ['name' => 'Figma', 'level' => 70, 'category' => 'tools', 'order' => 2],
            ['name' => 'VS Code', 'level' => 90, 'category' => 'tools', 'order' => 3],
        ];

        foreach ($skills as $skill) {
            Skill::create($skill);
        }
    }
}