<?php

use App\Http\Controllers\PageController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

foreach (array_keys(PageController::PAGES) as $path) {
    Route::get($path, fn () => app(PageController::class)->show($path));
}

Route::get('/sitemap.xml', SitemapController::class);

// The old SPA served everything from /index.html — keep any indexed copies pointing home.
Route::redirect('/index.html', '/', 301);

use App\Services\ReferralValidator;

// Discord referral links (opadrinhoroleplay.pt/<username>): remember the
// inviter in a cookie and land on the homepage, which shows the invite banner.
Route::get('/{username}', function (string $username) {
    if (!ReferralValidator::isValidUser($username)) {
        abort(404);
    }

    return redirect('/')->withCookie(cookie('referral_username', $username, 60 * 24 * 30));
})->where('username', '[a-zA-Z0-9_]{3,32}');
