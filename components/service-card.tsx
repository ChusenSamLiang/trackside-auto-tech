import React from 'react';
import Image from 'next/image';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
    title: string;
    description: string;
    items: string[];
    icon: LucideIcon;
    imagePath: string;
    reverse?: boolean;
}

export default function ServiceCard({
    title,
    description,
    items,
    icon: Icon,
    imagePath,
    reverse = false,
}: ServiceCardProps) {
    return (
        <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center py-12 border-b border-gray-100 last:border-0`}>
            <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                        <Icon size={24} />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-700">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="flex-1 w-full min-h-[300px] md:min-h-[400px] relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <Image
                    src={imagePath}
                    alt={title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>
        </div>
    );
}
