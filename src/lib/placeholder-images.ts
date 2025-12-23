import data from './placeholder-images.json';

export type ImagePlaceholder = {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;

export function getPlaceholderImage(id: string): ImagePlaceholder {
    const image = PlaceHolderImages.find(img => img.id === id);

    // If ID looks like a filename (has extension), assume it's a dynamic local image
    if (!image && /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(id)) {
        return {
            id: id,
            description: 'Article Cover Image',
            imageUrl: `/images/articles/${id}`,
            imageHint: 'cover-image',
        };
    }

    if (!image) {
        // Fallback to a default image if not found
        return {
            id: 'not-found',
            description: 'Placeholder image not found',
            imageUrl: 'https://picsum.photos/seed/error/600/400',
            imageHint: 'error broken',
        };
    }
    return image;
}
