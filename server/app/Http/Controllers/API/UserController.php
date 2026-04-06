<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    //
    public function show()
    {
        try {
            $user = User::with('detail')->where('id', auth()->user()->id)->first();

            if (!$user) {
                return $this->sendError('User not found', [], 404);
            }

            return $this->sendResponse($user, 'User retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
    public function update(Request $request)
    {
        try {
            $user = User::with('detail')->where('id', auth()->user()->id)->first();

            if (!$user) {
                return $this->sendError('User not found', [], 404);
            }
            $password = $request->password ? bcrypt($request->password) : $user->password;

            $user->update([
                'name' => $request->name ? $request->name : $user->name,
                'password' => $password
            ]);

            $user->detail()->updateOrCreate(
                ['user_id' => $user->id],
                [
                    'billing_name' => $request->billing_name,
                    'billing_phone' => $request->billing_phone,
                    'billing_email' => $request->billing_email,
                ]
            );

            // refresh data
            // $user = User::with('detail')->where('id', auth()->user()->id)->first();

            return $this->sendResponse($user, 'User updated successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
