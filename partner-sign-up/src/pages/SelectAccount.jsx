import React from "react";
import { useGetAccountTypes } from "../hooks";

export default function SelectAccount({ gotoNext }) {
    const { data: accountTypes = [], isLoading: gettingAccountTypes } =
        useGetAccountTypes();

    

    if (gettingAccountTypes) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="h-56 rounded-xl bg-gray-100 animate-pulse"
                    />
                ))}
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-0">
            <h2 className="text-2xl font-semibold mb-8 text-center">
                Select how you want to use SmartDeals
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {accountTypes.map((account) => (
                    <button
                        key={account.id}
                        type="button"
                        onClick={() => gotoNext(account)}
                        className="group relative text-left rounded-2xl border border-gray-200 p-6 ease-in-out duration-300
                                   hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2"
                        style={{
                            borderColor: `#${account.color}`,
                        }}
                    >
                        {/* Accent strip */}
                        {/* <div
                            className="absolute inset-x-0 top-0 h-1 rounded-t-2xl"
                            style={{ backgroundColor: `#${account.color}` }}
                        /> */}

                        <div
                            className="flex items-center justify-center w-14 h-14 rounded-xl mb-4"
                            style={{
                                backgroundColor: `#${account.color}20`,
                            }}
                        >
                            <img
                                src={account.icon}
                                alt={account.name}
                                className="w-8 h-8"
                            />
                        </div>

                        {/* Content */}
                        <h3 className="text-lg font-semibold mb-1">
                            {account.title}
                        </h3>

                        <p className="text-sm text-gray-600 mb-4">
                            {account.description}
                        </p>

                        {/* CTA */}
                        <span
                            className="inline-flex items-center text-sm font-medium"
                            style={{ color: `#${account.color}` }}
                        >
                            Continue
                            <svg
                                className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}
