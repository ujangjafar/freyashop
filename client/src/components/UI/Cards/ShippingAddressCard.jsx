import { IconEdit, IconX } from "@tabler/icons-react";
import React from "react";
import { Link } from "react-router-dom";

export default function ShippingAddressCard({
  userAddress,
  hasActionBtn,
  handleDelete,
  selectedUserAddress,
  handleSelectAddress,
}) {
  // Format address location safely
  const formatLocation = () => {
    const parts = [];
    if (userAddress?.shipping_subdistrict_name) {
      parts.push(userAddress.shipping_subdistrict_name);
    }
    if (userAddress?.shipping_city_name) {
      parts.push(userAddress.shipping_city_name);
    }
    if (userAddress?.shipping_province_name) {
      parts.push(userAddress.shipping_province_name);
    }
    return parts.length > 0 ? parts.join(", ") : "Location not specified";
  };

  return (
    <div className="bg-base-300 rounded-lg p-6">
      <label htmlFor={userAddress?.id} className="flex items-start gap-4">
        {hasActionBtn === false && (
          <input
            type="radio"
            name="radio-1"
            id={userAddress?.id}
            className="radio"
            onChange={handleSelectAddress}
            value={userAddress?.id}
          />
        )}
        <div className="flex items-center justify-between w-full">
          <div className="space-y-2">
            <p className="font-semibold text-base">
              {userAddress?.title ||
                userAddress?.shipping_name ||
                "Unnamed Address"}
            </p>
            <p className="text-sm">
              {userAddress?.shipping_address || "No address specified"}
            </p>
            <p className="text-sm">{formatLocation()}</p>
            {userAddress?.shipping_phone && (
              <p className="text-sm">{userAddress.shipping_phone}</p>
            )}
          </div>
          {hasActionBtn && (
            <div className="flex items-center gap-2">
              <Link
                to={`/my-account/addresses/${userAddress?.id}/edit`}
                className="btn btn-sm btn-ghost"
              >
                <IconEdit stroke={1} />
              </Link>
              <button
                onClick={() => handleDelete(userAddress?.id)}
                className="btn btn-sm btn-ghost"
              >
                <IconX stroke={1} />
              </button>
            </div>
          )}
        </div>
      </label>
    </div>
  );
}
