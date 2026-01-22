'use client';

import React, { useActionState } from 'react';
import { requestServiceAction } from '../lib/actions';
import { RequestServiceSchema } from '../lib/definitions';
import { Send } from 'lucide-react';

const initialState = {
    message: null,
    errors: {},
    success: false,
};

export default function RequestServiceForm() {
    const [state, action, isPending] = useActionState(requestServiceAction, initialState);

    return (
        <form action={action} className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                        placeholder="John Doe"
                        required
                    />
                    {state.errors?.name && (
                        <p className="mt-1 text-xs text-red-500">{state.errors.name[0]}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                        placeholder="718-322-1212"
                        required
                    />
                    {state.errors?.phone && (
                        <p className="mt-1 text-xs text-red-500">{state.errors.phone[0]}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition"
                        placeholder="john@example.com"
                    />
                    {state.errors?.email && (
                        <p className="mt-1 text-xs text-red-500">{state.errors.email[0]}</p>
                    )}
                </div>
                <div>
                    <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
                    <select
                        id="serviceType"
                        name="serviceType"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition bg-white"
                        required
                    >
                        <option value="">Select a service</option>
                        <option value="General Repair">General Repair</option>
                        <option value="Collision">Collision Repair</option>
                        <option value="Tires">Tires & Rotation</option>
                        <option value="Other">Other</option>
                    </select>
                    {state.errors?.serviceType && (
                        <p className="mt-1 text-xs text-red-500">{state.errors.serviceType[0]}</p>
                    )}
                </div>
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">How can we help?</label>
                <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition resize-none"
                    placeholder="I need an oil change and my brakes checked..."
                    required
                ></textarea>
                {state.errors?.message && (
                    <p className="mt-1 text-xs text-red-500">{state.errors.message[0]}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full bg-orange-600 text-white font-bold py-3 rounded-xl hover:bg-orange-700 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
                {isPending ? 'Sending...' : (
                    <>
                        <Send size={20} />
                        Send Request
                    </>
                )}
            </button>

            {state.message && (
                <div className={`p-4 rounded-lg text-sm text-center ${state.success ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {state.message}
                </div>
            )}
        </form>
    );
}
