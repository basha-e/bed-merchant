export const testimonial = {
    name: 'testimonial',
    title: 'Testimonial',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Customer Name',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'role',
            title: 'Role/Title',
            type: 'string',
        },
        {
            name: 'content',
            title: 'Testimonial Content',
            type: 'text',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'rating',
            title: 'Rating',
            type: 'number',
            validation: (Rule: any) => Rule.required().min(1).max(5),
            initialValue: 5,
        },
        {
            name: 'image',
            title: 'Customer Photo',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'order',
            title: 'Display Order',
            type: 'number',
            initialValue: 0,
        },
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'role',
            media: 'image',
        },
    },
};
