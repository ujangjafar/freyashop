<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     */
  public function handle(Request $request, Closure $next): Response
{
    // Jika dia admin, biarkan masuk
    if (auth()->check() && auth()->user()->role === 'admin') {
        return $next($request);
    }

    // JANGAN lempar ke /dashboard lagi kalau bukan admin! Lempar ke Home.
    return redirect()->route('user.home')->with('error', 'Access Denied');
}
}
