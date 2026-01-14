<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{
    public function getContactInfo()
    {
        $contactInfo = [
            [
                'icon' => 'faLocationDot',
                'title' => 'Address',
                'description' => 'Phnom Penh, Cambodia'
            ],
            [
                'icon' => 'faEnvelope',
                'title' => 'My Email',
                'description' => 'rothamom22@gmail.com'
            ],
            [
                'icon' => 'faPhone',
                'title' => 'Call Me Now',
                'description' => '+855 12 345 678'
            ]
        ];

        return response()->json($contactInfo);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'location' => 'required|string|max:255',
            // Remove budget validation
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $contact = Contact::create($request->all());

            return response()->json([
                'success' => true,
                'message' => 'Thank you! Your message has been sent successfully.',
                'data' => $contact
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to send message. Please try again.'
            ], 500);
        }
    }

    public function index()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->get();
        return response()->json($contacts);
    }
}