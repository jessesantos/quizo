<?php
// API PHP para consumir o LLM da Google

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Load environment variables
$env = parse_ini_file('.env');
$api_key = $env['GEMINI_API_KEY'] ?? getenv('GEMINI_API_KEY');

if (!$api_key) {
    http_response_code(500);
    echo json_encode(['error' => 'API key not configured']);
    exit;
}

$gemini_api_url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' . $api_key;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    $prompt = $input['prompt'] ?? '';
    
    if (empty($prompt)) {
        http_response_code(400);
        echo json_encode(['error' => 'Prompt is required']);
        exit;
    }
    
    // Prepare the request to Gemini API
    $data = [
        'contents' => [
            [
                'parts' => [
                    ['text' => $prompt]
                ]
            ]
        ]
    ];
    
    // Make the request to Gemini API
    $options = [
        'http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/json',
            'content' => json_encode($data)
        ]
    ];
    
    $context = stream_context_create($options);
    $result = file_get_contents($gemini_api_url, false, $context);
    
    if ($result === FALSE) {
        http_response_code(500);
        echo json_encode(['error' => 'Failed to call Gemini API']);
        exit;
    }
    
    // Return the result
    echo $result;
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}