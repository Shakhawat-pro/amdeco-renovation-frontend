# SEO Implementation Guide - AM DECO

## Overview
This document outlines the complete SEO implementation for the AM DECO website.

## Files Created/Modified

### 1. Static Files in `/public`
- **`robots.txt`** - Controls search engine crawling
- **`sitemap.xml`** - XML sitemap for search engines
- **`.htaccess`** - Apache server configuration (for production)

### 2. SEO Component
- **`src/components/SEO/SEO.jsx`** - Reusable SEO component using react-helmet-async

### 3. Configuration
- **`src/utils/seoConfig.js`** - Centralized SEO configuration
- **`index.html`** - Enhanced with meta tags and structured data

### 4. Pages with SEO
All public pages now include proper meta tags:
- Home (`/`)
- About (`/about`)
- Portfolio (`/portfolio`)
- Portfolio Details (`/portfolio-details/:id`)
- Privacy Policy (`/privacy-policy`)
- Terms & Conditions (`/terms-and-conditions`)
- Cookies Policy (`/cookies-policy`)

## How to Use the SEO Component

### Basic Usage
```jsx
import SEO from "../../components/SEO/SEO";

function MyPage() {
  return (
    <>
      <SEO
        title="Page Title | AM DECO"
        description="Page description here"
        keywords="keyword1, keyword2, keyword3"
        canonical="/page-url"
      />
      {/* Your page content */}
    </>
  );
}
```

### Advanced Usage (Dynamic Pages)
```jsx
import SEO from "../../components/SEO/SEO";

function DynamicPage({ data }) {
  return (
    <>
      <SEO
        title={`${data.title} | AM DECO`}
        description={data.description}
        keywords={data.tags.join(", ")}
        canonical={`/page/${data.id}`}
        ogImage={data.image}
        ogType="article"
      />
      {/* Your page content */}
    </>
  );
}
```

## Sitemap Management

### Current Sitemap
The `sitemap.xml` currently includes:
- Homepage
- About page
- Portfolio page
- Footer pages (Privacy, Terms, Cookies)

### Adding Dynamic Pages
For dynamic pages (like portfolio details), you can:

1. **Static Approach** (Current): Manually add important portfolio items to sitemap.xml
2. **Dynamic Approach** (Recommended for production): Generate sitemap during build process

#### Dynamic Sitemap Generation (Optional)
Install vite-plugin-sitemap:
```bash
npm install vite-plugin-sitemap --save-dev
```

Update `vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'

export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: 'https://www.amdeco.fr',
      // Add your dynamic routes here
    })
  ],
})
```

## robots.txt Configuration

The `robots.txt` file:
- Allows all public pages
- Blocks admin and user dashboards
- Blocks authentication pages (login, register, forgot password)
- Points to sitemap.xml location

## Structured Data (Schema.org)

The `index.html` includes a LocalBusiness schema. Update these fields with actual data:
- `telephone`: Add actual phone number
- `geo.latitude` and `geo.longitude`: Add exact coordinates
- `sameAs`: Add actual social media URLs

## SEO Best Practices Implemented

### 1. Meta Tags
- Title tags (unique per page, 50-60 characters)
- Meta descriptions (unique per page, 150-160 characters)
- Keywords (relevant to each page)
- Canonical URLs (prevent duplicate content)

### 2. Open Graph (Social Media)
- OG title, description, image
- Twitter Card support
- Proper og:type for different content types

### 3. Technical SEO
- Semantic HTML structure
- Alt text for images
- Responsive meta viewport
- Language declaration (lang="fr")
- HTTPS redirection (.htaccess)
- Browser caching (.htaccess)
- Compression (.htaccess)

### 4. Performance
- Preconnect to Google Fonts
- Optimized images
- Code splitting (via Vite)

## Checklist Before Going Live

### Required Updates
- [ ] Update phone number in `index.html` structured data
- [ ] Update exact GPS coordinates in `index.html`
- [ ] Add actual social media URLs in `index.html` and `seoConfig.js`
- [ ] Update domain name from `www.amdeco.fr` to actual domain in all files
- [ ] Add `og-image.jpg` to public folder (recommended size: 1200x630px)
- [ ] Update lastmod dates in `sitemap.xml`
- [ ] Test robots.txt at `yourdomain.com/robots.txt`
- [ ] Test sitemap.xml at `yourdomain.com/sitemap.xml`

### Optional Enhancements
- [ ] Add Google Analytics tracking code
- [ ] Add Google Search Console verification
- [ ] Set up Google Business Profile
- [ ] Add Bing Webmaster Tools verification
- [ ] Implement dynamic sitemap generation
- [ ] Add breadcrumb schema for better navigation
- [ ] Add FAQ schema if applicable
- [ ] Set up redirects for old URLs (if migrating)

## Testing Your SEO

### Tools to Use
1. **Google Search Console** - Submit sitemap and monitor indexing
2. **Google Rich Results Test** - Validate structured data
3. **PageSpeed Insights** - Check performance
4. **Mobile-Friendly Test** - Ensure mobile compatibility
5. **Screaming Frog** - Crawl your site like Google does

### Manual Checks
- View page source to verify meta tags
- Check canonical URLs
- Verify Open Graph tags (use Facebook Debugger)
- Test Twitter Cards (use Twitter Card Validator)
- Ensure robots.txt is accessible
- Verify sitemap.xml is properly formatted

## Monitoring SEO Performance

### Key Metrics to Track
- Organic traffic (Google Analytics)
- Search rankings for target keywords
- Click-through rates (Search Console)
- Page load speed (PageSpeed Insights)
- Mobile usability (Search Console)
- Indexation status (Search Console)

### Regular Maintenance
- Update sitemap.xml when adding new content
- Check for broken links monthly
- Monitor Core Web Vitals
- Update meta descriptions for underperforming pages
- Add new portfolio items to sitemap

## Support

For questions or issues with SEO implementation:
1. Check browser console for errors
2. Verify all imports are correct
3. Ensure react-helmet-async is installed
4. Check that HelmetProvider wraps your app in main.jsx

## Additional Resources
- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Schema.org Documentation](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [robots.txt Specification](https://www.robotstxt.org/)
- [XML Sitemaps](https://www.sitemaps.org/)
