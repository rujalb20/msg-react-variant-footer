
export const siteFooterData = {
    brand: {
        name: 'Acme Studio',
        logoText: 'ACME',
        description: 'Building clean, accessible web interfaces and design systems for modern teams.',
    },
    navigationColumns: [
        {
            title: 'Product',
            links: [
                { label: 'Features', href: '#features'},
                { label: 'Pricing', href: '#pricing'},
                { label: 'Changelog', href: '#changelog'},
                { label: 'Documentation', href: '#docs'},
            ],
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '#about' },
                { label: 'Blog', href: '#blog' },
                { label: 'Careers', href: '#careers' },
                { label: 'Contact', href: '#contact' },
            ],
        },
        {
            title : 'Resources',
            links : [
                { label: 'Community', href: '#community'},
                { label: 'Help Center', href: '#help'},
                { label: 'Status', href: '#status'},
            ],
        },
        {
            title: 'Support',
            links: [
                {label: 'Help Centre', href: '#help-center'},
                {label: 'FAQs', href: '#faqs'},
                {label: 'Contact Us', href: '#contact-us'},
            ],
        },
    ],
    socialLinks: [
        { platform: 'GitHub', href: 'https://github.com', ariaLabel: 'Visit our GitHub'},
        { platform: 'X', href: 'https://x.com', ariaLabel: 'Follow us on X'},
        { platform: 'LinkedIn', href: 'https://linkedin.com', ariaLabel: 'Connect on LinkedIn'},
    ],
    newsletter: {
        heading: 'Subscribe to our newsletter',
        description: 'Get product updates, articles, and resources delivered monthly.',
        placeholder: 'Enter your email',
        buttonText: 'Subscribe',
    },
    legal: {
        copyright: '© 2026 Acme Studio. All rights reserved.',
        links: [
            {label: 'Privacy Policy', href: '#privacy'},
            {label: 'Terms of Service', href: '#terms'},
            {label: 'Cookie Settings', href: '#cookies'},
        ],
    },
};
