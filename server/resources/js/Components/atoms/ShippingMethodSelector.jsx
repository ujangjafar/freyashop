import { Truck, AlertCircle, Loader } from "lucide-react";

export default function ShippingMethodSelector({
    shippingMethods,
    loading,
    error,
    value,
    onChange,
}) {
    if (loading) {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader size={24} className="animate-spin text-yellow-600" />
                <span className="ml-2 text-neutral-600">
                    Calculating shipping options...
                </span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle
                    size={20}
                    className="text-red-600 flex-shrink-0 mt-0.5"
                />
                <div>
                    <p className="font-semibold text-red-900">
                        Error calculating shipping
                    </p>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                </div>
            </div>
        );
    }

    if (!shippingMethods || shippingMethods.length === 0) {
        return (
            <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle
                    size={20}
                    className="text-yellow-600 flex-shrink-0 mt-0.5"
                />
                <p className="text-sm text-yellow-800">
                    No shipping methods available
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <label className="block text-sm font-semibold text-neutral-900 flex items-center gap-2">
                <Truck size={20} />
                Select Shipping Method
            </label>

            <div className="space-y-2 max-h-96 overflow-y-auto">
                {shippingMethods.map((courier) => (
                    <div key={courier.code} className="space-y-2">
                        <p className="text-xs font-semibold text-neutral-600 uppercase">
                            {courier.name}
                        </p>

                        {courier.services &&
                            courier.services.map((service) => (
                                <label
                                    key={`${courier.code}-${service.name}`}
                                    className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${
                                        value?.code === courier.code &&
                                        value?.service_name === service.name
                                            ? "border-yellow-500 bg-yellow-50"
                                            : "border-neutral-200 hover:border-neutral-300"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="shipping_method"
                                        checked={
                                            value?.code === courier.code &&
                                            value?.service_name === service.name
                                        }
                                        onChange={() => {
                                            const cost =
                                                service.cost?.[0]?.value || 0;
                                            const etd =
                                                service.cost?.[0]?.etd || "";
                                            onChange({
                                                name: courier.name,
                                                code: courier.code,
                                                service_name: service.name,
                                                cost: cost,
                                                etd: etd,
                                            });
                                        }}
                                        className="sr-only"
                                    />

                                    <div className="flex-grow">
                                        <p className="font-semibold text-neutral-900">
                                            {service.name}
                                        </p>
                                        {service.cost?.[0]?.etd && (
                                            <p className="text-xs text-neutral-500 mt-1">
                                                Est. delivery:{" "}
                                                {service.cost[0].etd} days
                                            </p>
                                        )}
                                    </div>

                                    <div className="text-right min-w-[120px]">
                                        <p className="font-semibold text-yellow-600">
                                            Rp{" "}
                                            {(
                                                service.cost?.[0]?.value || 0
                                            ).toLocaleString("id-ID")}
                                        </p>
                                        {value?.code === courier.code &&
                                            value?.service_name ===
                                                service.name && (
                                                <div className="mt-1 w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
                                                    <span className="text-white text-xs">
                                                        ✓
                                                    </span>
                                                </div>
                                            )}
                                    </div>
                                </label>
                            ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
