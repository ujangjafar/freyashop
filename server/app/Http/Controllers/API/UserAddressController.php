<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\Province;
use App\Models\User;
use App\Models\UserShippingAddress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UserAddressController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
        try {
            $userShippingAddresses = UserShippingAddress::where('user_id', auth()->user()->id)->get();

            return $this->sendResponse($userShippingAddresses, 'User shipping addresses retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        try {
            $validator = Validator::make($request->all(), [
                'title' => 'max:100',
                'shipping_name' => 'max:100',
                'shipping_phone' => 'numeric|digits_between:10,15',
                'shipping_email' => 'max:100|email',
                'shipping_address' => 'max:255',
                'shipping_province_id' => 'nullable|exists:provinces,id',
                'shipping_city_id' => 'nullable|exists:cities,id',
                'shipping_subdistrict_name' => 'max:255',
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $user = User::with('addresses')->find(auth()->user()->id);

            if ($user->addresses->count() >= 5) {
                return $this->sendError('Address limit reached', [], 400);
            }

            $data = $request->all();

            // Only look up IDs if they are provided
            if (!empty($data['shipping_province_id'])) {
                $province = Province::find($data['shipping_province_id']);
                if ($province) {
                    $data['shipping_province_name'] = $province->province;
                }
            }

            if (!empty($data['shipping_city_id'])) {
                $city = City::find($data['shipping_city_id']);
                if ($city) {
                    $data['shipping_city_name'] = $city->type . ' ' . $city->city_name;
                }
            }

            $user->addresses()->create($data);

            return $this->sendResponse($user, 'Address added successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error: ' . $th->getMessage(), [], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
        try {
            $userShippingAddress = UserShippingAddress::find($id);

            if (!$userShippingAddress) {
                return $this->sendError('User shipping address not found', [], 404);
            }

            return $this->sendResponse($userShippingAddress, 'User shipping address retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
        try {
            $validator = Validator::make($request->all(), [
                'title' => 'max:100',
                'shipping_name' => 'max:100',
                'shipping_phone' => 'numeric|digits_between:10,15',
                'shipping_email' => 'max:100|email',
                'shipping_address' => 'max:255',
                'shipping_province_id' => 'nullable|exists:provinces,id',
                'shipping_city_id' => 'nullable|exists:cities,id',
                'shipping_subdistrict_name' => 'max:255',
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $userAddress = UserShippingAddress::find($id);

            if (!$userAddress) {
                return $this->sendError('User shipping address not found', [], 404);
            }

            $data = $request->all();
            $province = Province::find($data['shipping_province_id']);
            $city = City::find($data['shipping_city_id']);

            $data['shipping_province_name'] = $province->province;
            $data['shipping_city_name'] = $city->type . ' ' . $city->city_name;

            $userAddress->fill($data);
            $userAddress->save();

            return $this->sendResponse($userAddress, 'User address has been updated successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $userAddress = UserShippingAddress::find($id);
            if (!$userAddress) {
                return $this->sendError('User shipping address not found', [], 404);
            }

            $userAddress->delete();

            return $this->sendResponse($userAddress, 'User address has been deleted successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
