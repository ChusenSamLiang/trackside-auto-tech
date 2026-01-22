import React from 'react';

export default function JsonLd() {
    const businessSchema = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Trackside Auto Tech Inc.",
        "image": "https://www.tracksideautotech.com/favicon.ico",
        "@id": "https://www.tracksideautotech.com",
        "url": "https://www.tracksideautotech.com",
        "telephone": "718-322-1212",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "9003 Liberty Ave",
            "addressLocality": "Jamaica",
            "addressRegion": "NY",
            "postalCode": "11417",
            "addressCountry": "US"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 40.6811,
            "longitude": -73.8445
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "08:00",
                "closes": "17:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "08:00",
                "closes": "13:00"
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
    );
}
