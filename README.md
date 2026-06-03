# Heart of Ecuador

![App Preview](https://imgix.cosmicjs.com/a1e7f790-5f37-11f1-9be4-7363224ab631-autopilot-photo-1519085360753-af0119f7cbe7-1780482796929.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and fully responsive website for **Heart of Ecuador**, a 501(c)(3) nonprofit dedicated to international relief. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com), the site features a stunning image gallery, financial transparency reports, team profiles, and a contact section — all driven dynamically from your existing content model.

## Features

- 🏠 **Dynamic Homepage** with hero, mission statement, gallery preview, and financial highlights
- 🖼️ **Image Gallery** with high-quality optimized photos and captions
- 💰 **Financial Transparency** page showcasing Form 990 data over time
- 👥 **Team Members** page with photos, roles, and bios
- 📄 **Dynamic Pages** powered by the Pages content type
- 📞 **Contact Section** with full organization details (EIN, address, email, phone)
- ⚙️ **Site Settings** driven branding, tagline, and contact info
- 📱 Fully responsive, accessible, and SEO-friendly design

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a2002844f8c03c5a96d5b18&clone_repository=6a2003924f8c03c5a96d5b5a)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: i want to create full website create high quality image add 5 to 9 image add and contact option  will be \nHEART OF ECUADOR ✅\nKNOXVILLE, Tennessee, 37912\nEIN: 82-5145933\nmail@heartofecuador.eu.cc\ntelephone number +18653616389\n\norganisation details \n Heart Of Ecuador\n* Maryville, TN\n* Tax-exempt since June 2018\n* EIN: 82-5145933\nSubscribe\nReceive an email when new data is available for this organization.\nOrganization summary\nType of Nonprofit\nDesignated as a 501(c)(3)\nCategory: International, Foreign Affairs and National Security / International Relief (NTEE)\nDonations to this organization are tax deductible.\nSummary charts: organization finances over time\n\nRevenue $25k (2025) ... Expenses $24.1k (2025) ... Total Assets $8.69k (2025) ... Total Liabilities $0 (2025)\nSource: Form 990 tax filings from 2018 to 2025\nExtracted Financial Data from 990-EZ Revenue $24,962 Expenses $24,059 Net Income $903 Contributions $24,962 100%\nTotal Assets $8,685 Total Liabilities $0\nCompensation: Tom Hammersley (Director), Jesse L Martin (Treasurer), Kyle E Jones (Secretary), Ayden L Martin (Staff)"

### Code Generation Prompt

> Build a Next.js application for a website called "Want create full". The content is managed in Cosmic CMS with the following object types: site-settings, pages, gallery-images, financial-data, team-members. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed
- A Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

Set environment variables `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting dashboard.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all gallery images
const { objects } = await cosmic.objects
  .find({ type: 'gallery-images' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads from five object types: `site-settings`, `pages`, `gallery-images`, `financial-data`, and `team-members`. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel**: Connect your repo and set environment variables.
- **Netlify**: Set build command `bun run build` and add environment variables.

<!-- README_END -->