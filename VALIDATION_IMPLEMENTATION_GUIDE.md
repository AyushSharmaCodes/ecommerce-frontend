# Form Validation Implementation Guide

This guide shows how to implement consistent form validation across all forms in the project.

## Files Created

1. `/src/lib/validation.ts` - Centralized validation utility
2. `/src/components/ui/form-error.tsx` - Reusable error display component
3. `/src/components/LogoutConfirmDialog.tsx` - Logout confirmation dialog

## How to Implement Validation in Any Form

### Step 1: Import Required Utilities

```tsx
import {
  validators,
  ValidationError,
  INDIAN_STATES,
  COUNTRIES,
} from "@/lib/validation";
import { FormError } from "@/components/ui/form-error";
```

### Step 2: Add State for Errors

```tsx
const [errors, setErrors] = useState<ValidationError>({});
```

### Step 3: Create Validation Function

```tsx
const validateField = (name: string, value: any): string | null => {
  switch (name) {
    case "email":
      return validators.required(value, "Email") || validators.email(value);
    case "phone":
      return validators.required(value, "Phone") || validators.phone(value);
    case "name":
      return (
        validators.required(value, "Name") ||
        validators.minLength(value, 2, "Name")
      );
    case "password":
      return (
        validators.required(value, "Password") || validators.password(value)
      );
    // Add more cases for each field
    default:
      return null;
  }
};
```

### Step 4: Validate on Change

```tsx
const handleChange = (name: string, value: any) => {
  setFormData({ ...formData, [name]: value });

  // Validate field
  const error = validateField(name, value);
  setErrors((prev) => ({
    ...prev,
    [name]: error,
  }));
};
```

### Step 5: Validate on Submit

```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  // Validate all fields
  const newErrors: ValidationError = {};
  Object.keys(formData).forEach((key) => {
    const error = validateField(key, formData[key]);
    if (error) newErrors[key] = error;
  });

  setErrors(newErrors);

  // Check if there are any errors
  if (Object.keys(newErrors).length > 0) {
    toast.error("Please fix the errors before submitting");
    return;
  }

  // Submit form
  onSubmit(formData);
};
```

### Step 6: Display Errors

```tsx
<div className="space-y-2">
  <Label htmlFor="email">
    Email <span className="text-destructive">*</span>
  </Label>
  <Input
    id="email"
    type="email"
    value={formData.email}
    onChange={(e) => handleChange("email", e.target.value)}
    className={errors.email ? "border-destructive" : ""}
  />
  <FormError error={errors.email} />
</div>
```

## Validation Rules by Field Type

### Email

```tsx
validators.required(value, "Email") || validators.email(value);
```

### Phone

```tsx
validators.required(value, "Phone") || validators.phone(value);
```

### Password

```tsx
validators.required(value, "Password") || validators.password(value);
```

### Required Text

```tsx
validators.required(value, "Field Name") ||
  validators.minLength(value, 2, "Field Name");
```

### URL

```tsx
validators.required(value, "URL") || validators.url(value);
```

### Pincode

```tsx
validators.required(value, "Pincode") || validators.pincode(value);
```

### Dropdown/Select

```tsx
validators.required(value, "State");
```

### Number

```tsx
validators.required(value, "Price") || validators.minValue(value, 0, "Price");
```

## State and Country Dropdowns

Replace Input fields with Select for state and country:

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { INDIAN_STATES, COUNTRIES } from "@/lib/validation";

// State Dropdown
<Select
  value={formData.state}
  onValueChange={(value) => handleChange("state", value)}
>
  <SelectTrigger className={errors.state ? "border-destructive" : ""}>
    <SelectValue placeholder="Select State" />
  </SelectTrigger>
  <SelectContent>
    {INDIAN_STATES.map((state) => (
      <SelectItem key={state} value={state}>
        {state}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
<FormError error={errors.state} />

// Country Dropdown
<Select
  value={formData.country}
  onValueChange={(value) => handleChange("country", value)}
>
  <SelectTrigger className={errors.country ? "border-destructive" : ""}>
    <SelectValue placeholder="Select Country" />
  </SelectTrigger>
  <SelectContent>
    {COUNTRIES.map((country) => (
      <SelectItem key={country} value={country}>
        {country}
      </SelectItem>
    ))}
  </SelectContent>
</Select>
<FormError error={errors.country} />
```

## Logout Confirmation

Update AdminSidebar.tsx and Navbar.tsx:

```tsx
import { LogoutConfirmDialog } from "@/components/LogoutConfirmDialog";

const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

const handleLogout = () => {
  setLogoutDialogOpen(true);
};

const confirmLogout = () => {
  logout();
  navigate("/");
  setLogoutDialogOpen(false);
};

// In JSX
<Button onClick={handleLogout}>
  <LogOut className="h-5 w-5" />
  Logout
</Button>

<LogoutConfirmDialog
  open={logoutDialogOpen}
  onOpenChange={setLogoutDialogOpen}
  onConfirm={confirmLogout}
/>
```

## Forms to Update

All the following forms need validation implementation:

### Auth Forms

- ✅ LoginForm.tsx (example provided below)
- ✅ RegisterForm.tsx (example provided below)
- ForgotPasswordForm.tsx
- ResetPasswordForm.tsx

### Profile Forms

- ✅ AddressDialog.tsx (example provided below)
- DeleteAccountDialog.tsx

### Admin Dialogs

- ProductDialog.tsx
- EventDialog.tsx
- BlogDialog.tsx
- FAQDialog.tsx
- UserDialog.tsx
- AboutCardDialog.tsx
- ImpactStatDialog.tsx
- TimelineItemDialog.tsx
- TeamMemberDialog.tsx
- FutureGoalDialog.tsx
- GalleryImageDialog.tsx
- GalleryVideoDialog.tsx
- GalleryFolderDialog.tsx

### Contact Management

- SocialMediaSection.tsx
- ContactInfoSection.tsx
- OfficeHoursSection.tsx
- NewsletterSection.tsx
- BankDetailsSection.tsx

### Other Forms

- EventRegistration.tsx
- Donate.tsx
- Contact.tsx
- Checkout.tsx

## Validation Error Styling

All validation errors use consistent styling:

- Red text color (`text-destructive`)
- Small icon (`AlertCircle`)
- Clear error messages
- Border highlight on invalid fields (`border-destructive`)
