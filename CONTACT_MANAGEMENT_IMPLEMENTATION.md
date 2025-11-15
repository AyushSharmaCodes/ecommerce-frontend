# Contact Management System Implementation

## Overview

Complete replacement of "Settings Management" with a comprehensive "Contact Management" system in the admin portal. This allows administrators to manage all contact-related information, social media links, office hours, newsletter configuration, and bank details with QR code generation.

## Features Implemented

### 1. Social Media Management

**Location:** `/admin/contact-management` → Social Media Tab

**Features:**

- Add, edit, and delete social media links
- 8 predefined platforms: Facebook, Instagram, YouTube, Twitter/X, LinkedIn, WhatsApp, Telegram, Other
- Custom URL input for each platform
- Order tracking for link arrangement
- Platform-specific icons

**Implementation Files:**

- `src/components/admin/contact/SocialMediaSection.tsx`
- Type: `SocialMediaLink` in `src/types/contact.ts`

### 2. Contact Information Management

**Location:** `/admin/contact-management` → Contact Info Tab

**Features:**

- **Multiple Phone Numbers:**

  - Add/delete phone numbers
  - Set primary phone number (checkbox)
  - Auto-primary for first entry
  - Primary reassignment when deleting current primary

- **Multiple Email Addresses:**

  - Add/delete email addresses
  - Set primary email (checkbox)
  - Auto-primary for first entry
  - Primary reassignment when deleting current primary

- **Permanent Address:**
  - Single address field
  - Edit mode toggle
  - Textarea for multi-line address input

**Implementation Files:**

- `src/components/admin/contact/ContactInfoSection.tsx`
- Types: `ContactPhone`, `ContactEmail` in `src/types/contact.ts`

### 3. Office Hours Configuration

**Location:** `/admin/contact-management` → Office Hours Tab

**Features:**

- Configure hours for all 7 days of the week
- Open time and close time inputs (HTML time picker)
- "Closed" toggle switch for each day
- Conditional rendering (hides time inputs when closed)
- Save button with toast notification

**Implementation Files:**

- `src/components/admin/contact/OfficeHoursSection.tsx`
- Type: `OfficeHours` in `src/types/contact.ts`

### 4. Newsletter Configuration

**Location:** `/admin/contact-management` → Newsletter Tab

**Features:**

- **Sender Name** (required)
- **Sender Email** (required)
- **Footer Text** (optional, textarea)
- **NO reply-to email** (per user specification)
- Validation before save
- Toast notifications for success/error

**Implementation Files:**

- `src/components/admin/contact/NewsletterSection.tsx`
- Type: `NewsletterConfig` in `src/types/contact.ts`

### 5. Bank Details & QR Code Management

**Location:** `/admin/contact-management` → Bank Details Tab

**Features:**

- **Two Account Types:**

  - **General:** Displayed in footer with QR code
  - **Donation:** Used for anonymous donations with separate QR code

- **Bank Information:**

  - Account Name (required)
  - Account Number (required)
  - IFSC Code (required)
  - Bank Name (required)
  - Branch Name (optional)
  - UPI ID (optional)

- **QR Code Generation:**

  - Generates UPI payment QR codes
  - Format: `upi://pay?pa={upiId}&pn={accountName}`
  - Displays QR data for each bank account
  - Can be used for payment integration

- **CRUD Operations:**
  - Add new bank accounts
  - Edit existing accounts
  - Delete accounts
  - Type filtering (general vs donation)

**Implementation Files:**

- `src/components/admin/contact/BankDetailsSection.tsx`
- Type: `BankDetails` in `src/types/contact.ts`

## Technical Implementation

### Type Definitions

**File:** `src/types/contact.ts`

```typescript
- SocialMediaLink: id, platform, url, icon, order
- ContactPhone: id, number, label, isPrimary
- ContactEmail: id, email, label, isPrimary
- OfficeHours: day, openTime, closeTime, isClosed
- NewsletterConfig: senderName, senderEmail, footerText
- BankDetails: id, accountName, accountNumber, ifscCode, bankName, branchName, upiId, type
- ContactSettings: aggregates all above types
```

### Storage Layer

**File:** `src/lib/contactSettings.ts`

```typescript
- Storage Key: 'admin_contact_settings'
- get(): Retrieves settings or initializes with defaults
- update(settings): Saves to localStorage
- reset(): Restores default values
- Default settings with sample data for all sections
```

### Main Page Component

**File:** `src/pages/admin/ContactManagement.tsx`

```typescript
- React Query integration
  - Query key: ["contactSettings"]
  - Mutation with cache invalidation
- 5-tab layout: Social Media, Contact Info, Office Hours, Newsletter, Bank Details
- Icons: Globe, Phone, Clock, Send, Building2
- Each tab component receives data and onUpdate callback
```

### Navigation & Routing

**Files:**

- `src/components/admin/AdminSidebar.tsx`

  - Changed: "Settings" → "Contact Management"
  - Path: `/admin/contact-management`

- `src/App.tsx`
  - Import: `ContactManagement` component
  - Route: `/admin/contact-management`
  - Removed: Old settings route

## Data Flow

1. **Load Settings:**

   - `ContactManagement.tsx` uses React Query to fetch settings
   - `contactSettingsStorage.get()` retrieves from localStorage
   - If empty, initializes with default values

2. **Update Settings:**

   - Each section component has `onUpdate` callback
   - User makes changes in section
   - Section calls `onUpdate` with updated data
   - Mutation saves to localStorage
   - Query cache invalidated to trigger re-fetch
   - Toast notification confirms success

3. **Persistence:**
   - All data stored in localStorage
   - Key: `'admin_contact_settings'`
   - Survives page refresh
   - Can be exported/imported if needed

## UI/UX Features

### Consistent Design Patterns

- All sections use `Card` component
- `CardHeader` with icon and title
- `CardContent` with form fields
- Edit/Delete buttons with icons
- Toast notifications for all actions

### Form Validation

- Required fields marked with red asterisk
- Validation before save
- Error messages via toast
- Disabled save buttons when invalid

### Responsive Layout

- Grid layouts: `grid-cols-1 md:grid-cols-2`
- Mobile-friendly forms
- Proper spacing and padding
- Collapsed forms on mobile

### User Feedback

- Toast notifications for all actions
- Loading states during mutations
- Success/error messages
- Confirmation dialogs (future enhancement)

## Integration Points

### Footer Integration (Future)

- Social media links → Footer social icons
- Primary phone/email → Footer contact info
- Permanent address → Footer address section
- General bank details → Footer payment QR
- Office hours → Footer hours display

### Donation Page Integration (Future)

- Donation bank details → Donation QR code
- Anonymous donation support
- UPI payment integration

### Newsletter System Integration (Future)

- Sender name/email → Newsletter sender config
- Footer text → Newsletter footer
- Email sending configuration

### Contact Page Integration (Future)

- Display office hours
- Display contact phones and emails
- Display address
- Social media links

## Testing Checklist

### Social Media

- ✅ Add new social media link
- ✅ Edit existing link
- ✅ Delete link
- ✅ Change platform
- ✅ Update URL

### Contact Info

- ✅ Add multiple phones
- ✅ Delete phone
- ✅ Set primary phone
- ✅ Add multiple emails
- ✅ Delete email
- ✅ Set primary email
- ✅ Edit address

### Office Hours

- ✅ Set open/close times
- ✅ Toggle closed status
- ✅ Save all days at once

### Newsletter

- ✅ Update sender name
- ✅ Update sender email
- ✅ Update footer text
- ✅ Validation for required fields

### Bank Details

- ✅ Add general account
- ✅ Add donation account
- ✅ Edit account details
- ✅ Delete account
- ✅ QR code data generation
- ✅ UPI ID support

### Persistence

- ✅ Data persists on page refresh
- ✅ Data persists on navigation
- ✅ Multiple updates work correctly

### Navigation

- ✅ Sidebar link works
- ✅ Route is accessible
- ✅ Page renders correctly

## Dependencies

### Existing Dependencies Used

- React 18+
- TypeScript
- React Query (@tanstack/react-query)
- shadcn/ui components
- Lucide React icons
- Sonner (toast notifications)
- localStorage API

### No New Dependencies Required

- All features implemented with existing packages
- QR code generation data provided (no QR rendering yet)
- Can add `qrcode.react` or `react-qrcode-logo` later for visual QR codes

## Future Enhancements

### QR Code Visual Display

- Install QR code library
- Render actual QR codes in UI
- Download QR code images
- Print QR codes

### Export/Import

- Export settings to JSON
- Import settings from file
- Backup/restore functionality

### Validation

- Email format validation
- Phone number format validation
- URL validation for social media
- IFSC code format validation
- UPI ID format validation

### Advanced Features

- Drag-and-drop reordering for social media links
- Preview mode to see how data appears on frontend
- History/audit log for changes
- Bulk operations
- Search/filter bank accounts

### Integration

- Connect to frontend components
- Display in Footer, Contact, Donate pages
- Newsletter sending integration
- Payment gateway integration with bank details

## Files Modified

### New Files Created

1. `src/types/contact.ts` - Type definitions
2. `src/lib/contactSettings.ts` - Storage layer
3. `src/pages/admin/ContactManagement.tsx` - Main page
4. `src/components/admin/contact/SocialMediaSection.tsx` - Social media tab
5. `src/components/admin/contact/ContactInfoSection.tsx` - Contact info tab
6. `src/components/admin/contact/OfficeHoursSection.tsx` - Office hours tab
7. `src/components/admin/contact/NewsletterSection.tsx` - Newsletter tab
8. `src/components/admin/contact/BankDetailsSection.tsx` - Bank details tab

### Files Modified

1. `src/components/admin/AdminSidebar.tsx` - Updated navigation
2. `src/App.tsx` - Updated routing

## Summary

The Contact Management system successfully replaces the old Settings Management with a comprehensive, user-friendly interface for managing all contact-related information. The system is:

- ✅ **Complete:** All 5 sections fully implemented
- ✅ **Type-Safe:** Full TypeScript support
- ✅ **Persistent:** localStorage integration
- ✅ **User-Friendly:** Intuitive UI with toast notifications
- ✅ **Maintainable:** Clean code structure with reusable components
- ✅ **Extensible:** Easy to add new features or integrate with other systems

The implementation provides a solid foundation for managing contact information, social media presence, office hours, newsletter configuration, and payment/donation bank details with QR code generation capability.
