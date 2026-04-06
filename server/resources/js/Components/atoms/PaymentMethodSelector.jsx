import { CreditCard, Banknote } from "lucide-react";

export default function PaymentMethodSelector({ value, onChange }) {
    return (
        <div className="space-y-3">
            <label className="block text-sm font-semibold text-neutral-900">
                Payment Method
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Online Payment */}
                <label
                    className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        value === "online"
                            ? "border-yellow-500 bg-yellow-50"
                            : "border-neutral-200 hover:border-neutral-300"
                    }`}
                >
                    <input
                        type="radio"
                        name="payment_method"
                        value="online"
                        checked={value === "online"}
                        onChange={(e) => onChange(e.target.value)}
                        className="sr-only"
                    />

                    <div className="flex items-center gap-3 flex-grow">
                        <div
                            className={`p-2 rounded ${
                                value === "online"
                                    ? "bg-yellow-200"
                                    : "bg-neutral-100"
                            }`}
                        >
                            <CreditCard
                                size={24}
                                className={
                                    value === "online"
                                        ? "text-yellow-700"
                                        : "text-neutral-600"
                                }
                            />
                        </div>

                        <div>
                            <p className="font-semibold text-neutral-900">
                                Online Payment
                            </p>
                            <p className="text-xs text-neutral-500">
                                Pay via Midtrans
                            </p>
                        </div>
                    </div>

                    {value === "online" && (
                        <div className="ml-2 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                        </div>
                    )}
                </label>

                {/* Manual Payment */}
                <label
                    className={`relative flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        value === "manual"
                            ? "border-yellow-500 bg-yellow-50"
                            : "border-neutral-200 hover:border-neutral-300"
                    }`}
                >
                    <input
                        type="radio"
                        name="payment_method"
                        value="manual"
                        checked={value === "manual"}
                        onChange={(e) => onChange(e.target.value)}
                        className="sr-only"
                    />

                    <div className="flex items-center gap-3 flex-grow">
                        <div
                            className={`p-2 rounded ${
                                value === "manual"
                                    ? "bg-yellow-200"
                                    : "bg-neutral-100"
                            }`}
                        >
                            <Banknote
                                size={24}
                                className={
                                    value === "manual"
                                        ? "text-yellow-700"
                                        : "text-neutral-600"
                                }
                            />
                        </div>

                        <div>
                            <p className="font-semibold text-neutral-900">
                                Bank Transfer
                            </p>
                            <p className="text-xs text-neutral-500">
                                Manual verification
                            </p>
                        </div>
                    </div>

                    {value === "manual" && (
                        <div className="ml-2 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                        </div>
                    )}
                </label>
            </div>

            {/* Info Box */}
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800">
                    {value === "online"
                        ? "💳 You will be redirected to Midtrans payment portal."
                        : "🏦 After ordering, you will receive bank account details for transfer. Admin will verify your payment."}
                </p>
            </div>
        </div>
    );
}
