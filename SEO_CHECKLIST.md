# SEO Deployment Checklist - AM DECO

## Pre-Deployment Checklist

### 🔴 CRITICAL - Must Update Before Going Live

- [ ] **Update Domain Name** in the following files:
  - [ ] `index.html` (all URLs: og:url, twitter:url, canonical, structured data)
  - [ ] `sitemap.xml` (all <loc> tags)
  - [ ] `robots.txt` (Sitemap URL)
  - [ ] `src/utils/seoConfig.js` (siteUrl)
  - [ ] `src/components/SEO/SEO.jsx` (siteUrl constant)

- [ ] **Update Business Contact Information:**
  - [ ] Phone number in `index.html` (structured data)
  - [ ] Phone number in `src/utils/seoConfig.js`
  - [ ] Email in `src/utils/seoConfig.js`
  - [ ] GPS coordinates (latitude/longitude) in `index.html`
  - [ ] GPS coordinates in `src/utils/seoConfig.js`

- [ ] **Add Social Media URLs:**
  - [ ] Facebook URL in `index.html`
  - [ ] Instagram URL in `index.html`
  - [ ] Facebook URL in `src/utils/seoConfig.js`
  - [ ] Instagram URL in `src/utils/seoConfig.js`

- [ ] **Create OG Image:**
  - [ ] Create `og-image.jpg` (recommended size: 1200x630px)
  - [ ] Add to `/public` folder
  - [ ] Ensure it represents your brand well

### 🟡 IMPORTANT - Recommended Before Launch

- [ ] **Update Sitemap Dates:**
  - [ ] Update all `<lastmod>` dates in `sitemap.xml`
  - [ ] Consider adding dynamic portfolio items

- [ ] **Content Review:**
  - [ ] Review all meta descriptions for accuracy
  - [ ] Ensure all page titles are unique
  - [ ] Check keywords are relevant
  - [ ] Verify all canonical URLs are correct

- [ ] **Images:**
  - [ ] Ensure `icon.jpg` exists in `/public`
  - [ ] Verify all images have alt text
  - [ ] Optimize images for web (compress)

- [ ] **HTTPS Setup:**
  - [ ] SSL certificate installed
  - [ ] Uncomment HTTPS redirect in `.htaccess` (lines 7-9)

### 🟢 OPTIONAL - Nice to Have

- [ ] Add Google Analytics tracking code
- [ ] Add Google Tag Manager
- [ ] Set up Google Search Console property
- [ ] Set up Bing Webmaster Tools
- [ ] Create Google Business Profile
- [ ] Consider adding FAQ schema
- [ ] Add breadcrumb schema
- [ ] Implement dynamic sitemap generation

## Post-Deployment Checklist

### Day 1 - Immediate After Launch

- [ ] **Verify Files Are Accessible:**
  - [ ] Visit `https://yourdomainhere.com/robots.txt`
  - [ ] Visit `https://yourdomainhere.com/sitemap.xml`
  - [ ] Check that both load correctly

- [ ] **Test Meta Tags:**
  - [ ] View page source on homepage
  - [ ] Verify meta tags are present
  - [ ] Check canonical URL is correct

- [ ] **Test Social Sharing:**
  - [ ] Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
  - [ ] Use [Twitter Card Validator](https://cards-dev.twitter.com/validator)
  - [ ] Verify images and descriptions appear correctly

- [ ] **Validate Structured Data:**
  - [ ] Use [Google Rich Results Test](https://search.google.com/test/rich-results)
  - [ ] Fix any errors or warnings

### Week 1 - First Week

- [ ] **Submit to Search Engines:**
  - [ ] Submit sitemap to Google Search Console
  - [ ] Submit sitemap to Bing Webmaster Tools
  - [ ] Request indexing for key pages

- [ ] **Monitor for Issues:**
  - [ ] Check Google Search Console for errors
  - [ ] Check for 404 errors
  - [ ] Verify all pages are indexable

- [ ] **Performance Check:**
  - [ ] Run [Google PageSpeed Insights](https://pagespeed.web.dev/)
  - [ ] Run [Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
  - [ ] Address any critical issues

### Month 1 - First Month

- [ ] **Monitor Indexing:**
  - [ ] Check Google Search Console coverage report
  - [ ] Ensure all pages are indexed
  - [ ] Address any indexing issues

- [ ] **Review Performance:**
  - [ ] Check organic traffic in Google Analytics
  - [ ] Review search queries in Search Console
  - [ ] Identify opportunities for optimization

- [ ] **Content Updates:**
  - [ ] Add new portfolio items to sitemap
  - [ ] Update any outdated information
  - [ ] Consider adding blog posts for SEO

## Testing URLs

Replace `yourdomainhere.com` with your actual domain:

### Files to Test
```
https://yourdomainhere.com/robots.txt
https://yourdomainhere.com/sitemap.xml
https://yourdomainhere.com/
https://yourdomainhere.com/about
https://yourdomainhere.com/portfolio
https://yourdomainhere.com/privacy-policy
```

### Tools to Use

1. **Meta Tag Checker**
   - View page source (Right-click > View Page Source)
   - Look for `<meta>` tags in `<head>` section

2. **Structured Data Test**
   - https://search.google.com/test/rich-results
   - Paste your homepage URL

3. **Mobile-Friendly Test**
   - https://search.google.com/test/mobile-friendly
   - Test all main pages

4. **PageSpeed Insights**
   - https://pagespeed.web.dev/
   - Test homepage and portfolio

5. **Social Media Debuggers**
   - Facebook: https://developers.facebook.com/tools/debug/
   - Twitter: https://cards-dev.twitter.com/validator
   - LinkedIn: https://www.linkedin.com/post-inspector/

## Quick Reference - Files to Update

### Find and Replace
Use your code editor's find & replace to update:

**Find:** `https://www.amdeco.fr`
**Replace with:** Your actual domain

**Files to search:**
- index.html
- sitemap.xml
- robots.txt
- src/utils/seoConfig.js
- src/components/SEO/SEO.jsx

### Contact Information to Add

**Phone:** `+33-XX-XX-XX-XX-XX` → Your actual phone
**Location in files:**
- index.html (line ~34)
- src/utils/seoConfig.js (line ~16)

**GPS Coordinates** (get from Google Maps)
**Location in files:**
- index.html (line ~45-46)
- src/utils/seoConfig.js (line ~23-24)

**Social Media URLs**
**Location in files:**
- index.html (line ~65-68)
- src/utils/seoConfig.js (line ~29-32)

## Common Issues & Solutions

### Issue: sitemap.xml shows as plain text
**Solution:** Ensure proper MIME type is set. In `.htaccess`:
```apache
AddType application/xml .xml
```

### Issue: robots.txt not accessible
**Solution:** Ensure file is in `/public` folder and builds to root

### Issue: Meta tags not showing
**Solution:** 
- Check HelmetProvider is in main.jsx
- Verify react-helmet-async is installed
- Check browser console for errors

### Issue: Social media preview not working
**Solution:**
- Ensure og-image.jpg exists and is accessible
- Use absolute URLs for images
- Clear Facebook/Twitter cache in their debuggers

## Support Resources

- **SEO Guide:** See `SEO_GUIDE.md`
- **Implementation Summary:** See `SEO_IMPLEMENTATION_SUMMARY.md`
- **Google Search Console:** https://search.google.com/search-console
- **Google Analytics:** https://analytics.google.com

---

**Last Updated:** October 25, 2025
**Status:** Ready for deployment review
