<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\SkillController;
use Illuminate\Support\Facades\Route;

// Skills
Route::get('/skills', [SkillController::class, 'index']);

// Contact
Route::get('/contact-info', [ContactController::class, 'getContactInfo']);
Route::post('/contact', [ContactController::class, 'store']);
Route::get('/contacts', [ContactController::class, 'index']); // For admin
