# Route Structure Document

## 1. Application URL Map

The application is structured into two main layout trees:
1. `(storefront)`: Public-facing, SEO-optimized, warm visual experience with navigation, footer, cart drawer, and interactive floating actions.
2. `admin`: Protected management interface designed specifically for mobile ergonomics and non-technical store owners.

---

## 2. Public Storefront Routes (`app/(storefront)/`)

| Route | Purpose | Key Components | Data Dependencies |
|---|---|---|---|
| `/` | Brand Homepage & Dual Showcase | Hero Banner, Department Split Cards, Curated New Drops, About Teaser, Reviews/Highlights | Featured products, store settings, active announcements |
| `/crochet` | Crochet Corner Landing & Catalog | Department Hero, Category Filters (Bouquets, Bags, Accessories), Product Grid | Products where `department.slug = 'crochet'` |
| `/art` | Art Studio Landing & Catalog | Department Hero, Medium Filters (Portraits, Sketches, Devotional), Art Grid | Products where `department.slug = 'art'` |
| `/creations` | Unified Catalog & Search | Search bar, Multi-faceted Filter (Dept, Category, Ready to ship, Price), Masonry Grid | Dynamic product query with pagination |
| `/creations/[slug]` | Product Detail Page (PDP) | Image Carousel/Lightbox, Price display, Customization options, Add to Cart, WhatsApp Order Button | Single product by slug + associated images + department info |
| `/commissions` | Bespoke Order Request Form | Department picker, Reference image uploader, Occasion & Specs input, Direct WhatsApp bridge | Submits to `commission_requests` + opens WhatsApp with pre-filled message |
| `/story` | Mother-Daughter Story | Timeline, Studio photography, Process videos/sketches, Philosophy behind "Do Rang" | Static / semi-dynamic editorial content |
| `/contact` | Contact & Inquiries | Studio location info, Direct WhatsApp link, FAQ accordion | Store settings (WhatsApp number, response time) |

---

## 3. Admin Routes (`app/admin/`)

| Route | Protection Level | Purpose | Key UX Elements |
|---|---|---|---|
| `/admin/login` | Public (Redirects if logged in) | Simple Owner Login | Email & Password, Big accessible touch targets, Password visibility toggle |
| `/admin` | Authenticated Only | Mobile Dashboard Overview | Quick stats (Active creations, in-stock count, new commissions), "Add New Product" big button |
| `/admin/products` | Authenticated Only | Product List & Quick Toggles | Product table/cards, search, instant toggle switch for `in_stock` and `is_active` |
| `/admin/products/new` | Authenticated Only | Add New Creation | Multi-image dropzone with auto-compression, department selector, price, description |
| `/admin/products/[id]/edit` | Authenticated Only | Edit Existing Creation | Image reordering, delete, update pricing, descriptions |
| `/admin/categories` | Authenticated Only | Category Management | Simple list of categories by department, Add category, Reorder |
| `/admin/commissions` | Authenticated Only | Inbound Custom Requests | Cards of customer inquiries, reference image previews, "Reply on WhatsApp" direct button |
| `/admin/settings` | Authenticated Only | Store Settings | Editable brand name, WhatsApp business phone number, banner announcement text |

---

## 4. API Endpoints (`app/api/`)

| Method | Route | Purpose | Protection |
|---|---|---|---|
| `POST` | `/api/auth/callback` | Supabase OAuth & Magic link session exchange | Public |
| `POST` | `/api/commissions` | Submit bespoke commission inquiry | Public with rate-limiting/validation |
| `GET` | `/api/health` | Deployment and database connectivity check | Public |

---

## 5. WhatsApp Order URL Generator Pattern

Orders are not processed via expensive payment gateways. Instead, the cart generates an RFC 3986 URL-encoded message formatted for WhatsApp:

```typescript
// Pattern: https://wa.me/{phone}?text={message}
export function generateWhatsAppOrderUrl(cart: CartItem[], customerDetails: CustomerInfo, storePhone: string): string {
  let msg = `🌸 *New Order Request - Do Rang Studio* 🌸\n\n`;
  msg += `Hello! I would like to place an order for the following creations:\n\n`;
  
  cart.forEach((item, index) => {
    msg += `${index + 1}. *${item.title}*\n`;
    msg += `   • Quantity: ${item.quantity}\n`;
    msg += `   • Price: ₹${item.price} each\n`;
    if (item.customizationNote) {
      msg += `   • Note: ${item.customizationNote}\n`;
    }
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  msg += `\n*Total Estimated Amount:* ₹${total}\n\n`;
  msg += `*Customer Details:*\n`;
  msg += `• Name: ${customerDetails.name}\n`;
  msg += `• City / Pincode: ${customerDetails.location}\n\n`;
  msg += `Could you please confirm availability and dispatch timeline? Thank you! ✨`;

  return `https://wa.me/${storePhone}?text=${encodeURIComponent(msg)}`;
}
```
