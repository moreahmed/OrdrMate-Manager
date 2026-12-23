import { CustomizationMetadata } from "../enums/CustomizationMetadata";

export interface CreateCustomizationCategoryRequest {
    name: string;
    description: string;
    restaurantId: string;
    metadata: CustomizationMetadata;
}