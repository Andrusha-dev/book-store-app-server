import type { CoverType } from '../../../generated/prisma/enums';


export class ProductFiltersResponseDto {
  categories: string[];
  authors: string[];
  publishers: string[];
  coverTypes: CoverType[];
  languages: string[];
  minPrice: number;
  maxPrice: number;
}