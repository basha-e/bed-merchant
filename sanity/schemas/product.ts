export const product = {
    name: 'product',
    title: 'Product',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Product Name',
            type: 'string',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Bedsheets', value: 'bedsheets' },
                    { title: 'Mattresses', value: 'mattresses' },
                    { title: 'Pillows', value: 'pillows' },
                    { title: 'Comforters', value: 'comforters' },
                ],
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'price',
            title: 'Price',
            type: 'number',
            validation: (Rule: any) => Rule.required().positive(),
        },
        {
            name: 'image',
            title: 'Product Image',
            type: 'image',
            options: {
                hotspot: true,
            },
            validation: (Rule: any) => Rule.required(),
        },
        {
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [{ type: 'string' }],
        },
        {
            name: 'inStock',
            title: 'In Stock',
            type: 'boolean',
            initialValue: true,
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
            subtitle: 'category',
            media: 'image',
        },
    },
};
