import { Observable } from 'rxjs';

export interface MessageResponse {
  message: string;
}

interface Page<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
}

interface PageRequest {
  page?: number;
  limit?: number;
}

// ==========================
// Categories
// ==========================

export interface CategoryResponse {
  id: number;
  name: string;
  description?: string;
  isActive: boolean;
  parentId?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryTreeNode {
  id: number;
  name: string;
  children: CategoryTreeNode[];
}

// ==========================
// Products
// ==========================

export interface ProductResponse {
  id: number;
  sku: string;
  name: string;
  description: string;
  isActive: boolean;
  categoryId: number;
  categoryName: string;
  measurementUnit: string;
  measurementValue?: number;
  createdAt: string;
  updatedAt: string;
}

// ==========================
// Combos
// ==========================

export interface ComboItem {
  productId: number;
  quantity: number;
}

export interface ComboItemResponse {
  productId: number;
  productName: string;
  quantity: number;
}

export interface ComboResponse {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  categoryId: number;
  categoryName: string;
  items: ComboItemResponse[];
  createdAt: string;
  updatedAt: string;
}

// ==========================
// Images
// ==========================

export interface ProductImageResponse {
  id: number;
  productId: number;
  url: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

export interface ComboImageResponse {
  id: number;
  comboId: number;
  url: string;
  position: number;
  createdAt: string;
  updatedAt: string;
}

// ==========================
// Taxes
// ==========================

export interface TaxResponse {
  id: number;
  code: string;
  name: string;
  value: number;
  isGlobal: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductTaxResponse {
  id: number;
  productId: number;
  taxId: number;
  tax?: TaxResponse;
  createdAt: string;
  updatedAt: string;
}

// ==========================
// Pricing
// ==========================

export interface ProductPricingResponse {
  id: number;
  productId: number;
  currency: string;
  unitPrice: number;
  salePrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface ComboPricingResponse {
  id: number;
  comboId: number;
  currency: string;
  unitPrice: number;
  salePrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface PriceBreakdown {
  unitPrice: number;
  salePrice: number;
  margin: number;
  discount: number;
  priceAfterDiscount: number;
  taxes: number;
  finalPrice: number;
  fullPrice: number;
  coupon: number;
  orderTotal: number;
}

// ==========================
// Discounts
// ==========================

export interface DiscountResponse {
  id: number;
  name: string;
  description?: string;
  value: number;
  createdAt: string;
  updatedAt: string;
}

export interface DiscountProductTargetResponse {
  id: number;
  discountId: number;
  productId: number;
  createdAt: string;
  updatedAt: string;
}

export interface DiscountComboTargetResponse {
  id: number;
  discountId: number;
  comboId: number;
  createdAt: string;
  updatedAt: string;
}

// ==========================
// Client
// ==========================

export interface ProductsServiceClient {
  // Categories
  categoriesFindAll(data: PageRequest): Observable<Page<CategoryResponse>>;
  categoriesFindTree(data: {}): Observable<{ nodes: CategoryTreeNode[] }>;
  categoriesFindOne(data: { id: number }): Observable<CategoryResponse>;
  categoriesCreate(data: {
    name: string;
    description?: string;
    parentId?: number | null;
  }): Observable<CategoryResponse>;
  categoriesUpdate(data: {
    id: number;
    name?: string;
    description?: string;
  }): Observable<CategoryResponse>;
  categoriesDelete(data: { id: number }): Observable<MessageResponse>;

  // Products
  productsFindAll(data: PageRequest): Observable<Page<ProductResponse>>;
  productsFindOne(data: { id: number }): Observable<ProductResponse>;
  productsCreate(data: {
    sku: string;
    name: string;
    description: string;
    isActive?: boolean;
    categoryId: number;
    measurementUnit: string;
    measurementValue?: number;
  }): Observable<ProductResponse>;
  productsUpdate(data: {
    id: number;
    sku?: string;
    name?: string;
    description?: string;
    isActive?: boolean;
    categoryId?: number;
    measurementUnit?: string;
    measurementValue?: number;
  }): Observable<ProductResponse>;
  productsDelete(data: { id: number }): Observable<MessageResponse>;

  // Combos
  combosFindAll(data: PageRequest): Observable<Page<ComboResponse>>;
  combosFindOne(data: { id: number }): Observable<ComboResponse>;
  combosCreate(data: {
    name: string;
    description: string;
    isActive?: boolean;
    categoryId: number;
    items: ComboItem[];
  }): Observable<ComboResponse>;
  combosUpdate(data: {
    id: number;
    name?: string;
    description?: string;
    isActive?: boolean;
    categoryId?: number;
    items?: { items: ComboItem[] };
  }): Observable<ComboResponse>;
  combosDelete(data: { id: number }): Observable<MessageResponse>;

  // Product Images
  productImagesCreate(data: {
    productId: number;
    url: string;
    position: number;
  }): Observable<ProductImageResponse>;
  productImagesUpload(data: {
    productId: number;
    position: number;
    buffer: Buffer;
  }): Observable<ProductImageResponse>;
  productImagesFindByProduct(data: {
    productId: number;
  }): Observable<{ data: ProductImageResponse[] }>;
  productImagesFindOne(data: { id: number }): Observable<ProductImageResponse>;
  productImagesUpdate(data: {
    id: number;
    position?: number;
  }): Observable<ProductImageResponse>;
  productImagesDelete(data: { id: number }): Observable<MessageResponse>;

  // Combo Images
  comboImagesCreate(data: {
    comboId: number;
    url: string;
    position: number;
  }): Observable<ComboImageResponse>;
  comboImagesUpload(data: {
    comboId: number;
    position: number;
    buffer: Buffer;
  }): Observable<ComboImageResponse>;
  comboImagesFindByCombo(data: {
    comboId: number;
  }): Observable<{ data: ComboImageResponse[] }>;
  comboImagesFindOne(data: { id: number }): Observable<ComboImageResponse>;
  comboImagesUpdate(data: {
    id: number;
    position?: number;
  }): Observable<ComboImageResponse>;
  comboImagesDelete(data: { id: number }): Observable<MessageResponse>;

  // Taxes
  taxesFindAll(data: PageRequest): Observable<Page<TaxResponse>>;
  taxesFindOne(data: { id: number }): Observable<TaxResponse>;
  taxesCreate(data: {
    code: string;
    name: string;
    value: number;
    isGlobal?: boolean;
  }): Observable<TaxResponse>;
  taxesUpdate(data: {
    id: number;
    code?: string;
    name?: string;
    value?: number;
    isGlobal?: boolean;
  }): Observable<TaxResponse>;
  taxesDelete(data: { id: number }): Observable<MessageResponse>;

  // Product Taxes
  productTaxesCreate(data: {
    productId: number;
    taxId: number;
  }): Observable<ProductTaxResponse>;
  productTaxesFindByProduct(
    data: { productId: number } & PageRequest,
  ): Observable<Page<ProductTaxResponse>>;
  productTaxesFindOne(data: { id: number }): Observable<ProductTaxResponse>;
  productTaxesUpdate(data: {
    id: number;
    taxId?: number;
  }): Observable<ProductTaxResponse>;
  productTaxesDelete(data: { id: number }): Observable<MessageResponse>;

  // Product Pricing
  productPricingCreate(data: {
    productId: number;
    currency: string;
    unitPrice: number;
    salePrice: number;
  }): Observable<ProductPricingResponse>;
  productPricingFindAll(
    data: PageRequest,
  ): Observable<Page<ProductPricingResponse>>;
  productPricingFindByProduct(data: {
    productId: number;
  }): Observable<ProductPricingResponse>;
  productPricingFindOne(data: {
    id: number;
  }): Observable<ProductPricingResponse>;
  productPricingUpdate(data: {
    id: number;
    currency?: string;
    unitPrice?: number;
    salePrice?: number;
  }): Observable<ProductPricingResponse>;
  productPricingDelete(data: { id: number }): Observable<MessageResponse>;

  // Combo Pricing
  comboPricingCreate(data: {
    comboId: number;
    currency: string;
    unitPrice: number;
    salePrice: number;
  }): Observable<ComboPricingResponse>;
  comboPricingFindAll(
    data: PageRequest,
  ): Observable<Page<ComboPricingResponse>>;
  comboPricingFindByCombo(data: {
    comboId: number;
  }): Observable<ComboPricingResponse>;
  comboPricingFindOne(data: { id: number }): Observable<ComboPricingResponse>;
  comboPricingUpdate(data: {
    id: number;
    currency?: string;
    unitPrice?: number;
    salePrice?: number;
  }): Observable<ComboPricingResponse>;
  comboPricingDelete(data: { id: number }): Observable<MessageResponse>;

  // Pricing calculation
  pricingCalculatePreview(data: {
    unitPrice: number;
    salePrice: number;
    discountValue?: number;
    taxes?: { value: number }[];
    couponValue?: number;
  }): Observable<PriceBreakdown>;
  pricingCalculateProduct(data: {
    productId: number;
  }): Observable<PriceBreakdown>;
  pricingCalculateCombo(data: { comboId: number }): Observable<PriceBreakdown>;

  // Discounts
  discountsFindAll(data: PageRequest): Observable<Page<DiscountResponse>>;
  discountsFindOne(data: { id: number }): Observable<DiscountResponse>;
  discountsCreate(data: {
    name: string;
    description?: string;
    value: number;
  }): Observable<DiscountResponse>;
  discountsUpdate(data: {
    id: number;
    name?: string;
    description?: string;
    value?: number;
  }): Observable<DiscountResponse>;
  discountsDelete(data: { id: number }): Observable<MessageResponse>;

  // Discount Product Targets
  discountProductTargetsCreate(data: {
    discountId: number;
    productId: number;
  }): Observable<DiscountProductTargetResponse>;
  discountProductTargetsFindByDiscount(
    data: { discountId: number } & PageRequest,
  ): Observable<Page<DiscountProductTargetResponse>>;
  discountProductTargetsDelete(data: {
    discountId: number;
    productId: number;
  }): Observable<MessageResponse>;

  // Discount Combo Targets
  discountComboTargetsCreate(data: {
    discountId: number;
    comboId: number;
  }): Observable<DiscountComboTargetResponse>;
  discountComboTargetsFindByDiscount(
    data: { discountId: number } & PageRequest,
  ): Observable<Page<DiscountComboTargetResponse>>;
  discountComboTargetsDelete(data: {
    discountId: number;
    comboId: number;
  }): Observable<MessageResponse>;
}
