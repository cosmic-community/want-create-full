export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    organization_name?: string;
    tagline?: string;
    mission_statement?: string;
    logo?: CosmicImage;
    hero_image?: CosmicImage;
    email?: string;
    phone?: string;
    address?: string;
    city?: string;
    ein?: string;
    tax_status?: string;
    tax_exempt_since?: string;
  };
}

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    subtitle?: string;
    content?: string;
    hero_image?: CosmicImage;
  };
}

export interface GalleryImage extends CosmicObject {
  type: 'gallery-images';
  metadata: {
    image_title?: string;
    image?: CosmicImage;
    caption?: string;
    display_order?: number;
  };
}

export interface FinancialData extends CosmicObject {
  type: 'financial-data';
  metadata: {
    fiscal_year?: string | number;
    revenue?: number;
    expenses?: number;
    net_income?: number;
    total_assets?: number;
    total_liabilities?: number;
    contributions?: number;
    source?: string;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    photo?: CosmicImage;
    bio?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}