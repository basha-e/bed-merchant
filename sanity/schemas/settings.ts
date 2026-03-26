export const settings = {
    name: 'settings',
    title: 'Site Settings',
    type: 'document',
    fields: [
        {
            name: 'businessHours',
            title: 'Business Hours',
            type: 'object',
            fields: [
                {
                    name: 'weekdays',
                    title: 'Weekdays (Mon-Sat)',
                    type: 'string',
                    initialValue: '9:00 AM - 7:00 PM',
                },
                {
                    name: 'sunday',
                    title: 'Sunday',
                    type: 'string',
                    initialValue: '10:00 AM - 5:00 PM',
                },
            ],
        },
        {
            name: 'contactInfo',
            title: 'Contact Information',
            type: 'object',
            fields: [
                {
                    name: 'phone',
                    title: 'Phone Number',
                    type: 'string',
                },
                {
                    name: 'whatsapp',
                    title: 'WhatsApp Number',
                    type: 'string',
                },
                {
                    name: 'email',
                    title: 'Email Address',
                    type: 'string',
                },
                {
                    name: 'address',
                    title: 'Physical Address',
                    type: 'text',
                },
            ],
        },
        {
            name: 'socialLinks',
            title: 'Social Media Links',
            type: 'object',
            fields: [
                {
                    name: 'facebook',
                    title: 'Facebook URL',
                    type: 'url',
                },
                {
                    name: 'instagram',
                    title: 'Instagram URL',
                    type: 'url',
                },
                {
                    name: 'twitter',
                    title: 'Twitter URL',
                    type: 'url',
                },
            ],
        },
        {
            name: 'heroContent',
            title: 'Hero Section Content',
            type: 'object',
            fields: [
                {
                    name: 'title',
                    title: 'Hero Title',
                    type: 'string',
                },
                {
                    name: 'subtitle',
                    title: 'Hero Subtitle',
                    type: 'text',
                },
            ],
        },
    ],
};
