export interface Review {
    rating: number | null;
    comment?: string | null;
    date?: string | null;
    reviewerName?: string | null;
    reviewerEmail?: string | null;
}

export interface Dimensions {
    width?: number | null;
    height?: number | null;
    depth?: number | null;
}

export interface Meta {
    createdAt?: string | null;
    updatedAt?: string | null;
    barcode?: string | null;
    qrCode?: string | null;
}

export interface Product {
    id?: number | null;
    title?: string | null;
    description?: string | null;
    price?: number | null;
    discountPercentage?: number | null;
    rating?: number | null;
    stock?: number | null;
    category?: string | null;
    tags?: string[] | null;
    brand?: string | null;
    sku?: string | null;
    weight?: number | null;
    dimensions?: Dimensions | null;
    thumbnail?: string | null;
    images?: string[] | null;
    warrantyInformation?: string | null;
    shippingInformation?: string | null;
    availabilityStatus?: string | null;
    reviews?: Review[] | null;
    returnPolicy?: string | null;
    minimumOrderQuantity?: number | null;
    meta?: Meta | null;
}