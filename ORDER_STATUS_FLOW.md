# Order Status Flow

## Order Lifecycle Statuses

### Normal Order Flow

1. **Processing** - Order placed and being prepared
2. **Confirmed** - Order confirmed by seller
3. **Shipped** - Order dispatched
4. **Out for Delivery** - Order out for delivery
5. **Delivered** - Order successfully delivered

### Cancellation Flow

When customer requests cancellation from any active order status:

1. **Cancel Requested** - Customer submitted cancellation request with reason

   - Shows amber badge
   - Awaiting admin review

2. **Cancel Approved** - Admin approved the cancellation

   - Shows yellow badge
   - Refund being processed

3. **Cancel Rejected** - Admin rejected the cancellation request

   - Shows red badge
   - Order continues with normal flow

4. **Cancelled** - Cancellation completed and refund issued
   - Shows red badge
   - Final status

### Return Flow

When customer requests return from delivered orders:

1. **Return Requested** - Customer submitted return request with reason, description, and images

   - Shows purple badge
   - Awaiting admin review

2. **Return Approved** - Admin approved the return request

   - Shows purple-dark badge
   - Pickup being arranged

3. **Return Rejected** - Admin rejected the return request

   - Shows red badge
   - Order remains delivered

4. **Item Picked Up** - Return item picked up from customer

   - Shows indigo badge
   - Item in transit to warehouse

5. **Item Received** - Return item received and inspected by admin

   - Shows indigo-dark badge
   - Refund being processed

6. **Returned** - Return completed and refund issued
   - Shows orange badge
   - Final status

## User Actions

### Cancel Order

- **Available when**: Order status is Processing, Confirmed, Shipped, or Out for Delivery
- **Location**: Order Detail Dialog and Order Tracking Dialog only (NOT on order cards)
- **Process**:
  1. User clicks "Cancel Order" button
  2. Cancel Order Dialog opens with form
  3. User selects reason (7 options available)
  4. User adds optional comments
  5. User confirms cancellation
  6. Status changes to "Cancel Requested"
  7. Admin reviews and updates status accordingly

### Return Order

- **Available when**: Order status is Delivered
- **Location**: Order Detail Dialog only (NOT on order cards)
- **Process**:
  1. User clicks "Return Order" button
  2. Return Order Dialog opens with comprehensive form
  3. User selects return reason (7 options)
  4. User enters issue description (required, min 10 chars)
  5. User uploads images (optional, max 5 images, 5MB each)
     - Mandatory for "Damaged" and "Wrong Item" reasons
  6. User confirms return request
  7. Status changes to "Return Requested"
  8. Admin reviews, approves, arranges pickup, and updates status through the flow

## Admin Status Updates

Admin can update order status based on the request:

### For Cancellation:

- `cancelrequested` → `cancelapproved` → `cancelled`
- `cancelrequested` → `cancelrejected` (order continues)

### For Return:

- `returnrequested` → `returnapproved` → `itempicked` → `itemreceived` → `returned`
- `returnrequested` → `returnrejected` (stays delivered)

## UI/UX Improvements

1. **No Action Buttons on Order Cards**: Order cards now only show order summary and allow clicking to view details

2. **Consistent Button Behavior**: Cancel and Return buttons in all dialogs now open the proper request forms instead of direct confirmation

3. **Detailed Request Forms**:

   - Cancel Order: Reason selection + optional comments
   - Return Order: Reason + issue description + image upload

4. **Status Visibility**: All statuses display with distinct color badges:

   - Green: Delivered
   - Blue: Shipped/Out for Delivery
   - Yellow: Confirmed
   - Gray: Processing
   - Red: Cancelled/Rejected
   - Orange: Returned
   - Amber: Cancel Requested
   - Purple: Return Requested/Approved
   - Indigo: Item Picked/Received

5. **Toast Notifications**: Users receive success notifications when requests are submitted, explaining that admin will review their request

6. **Automatic Dialog Closing**: After submitting cancel/return request, all parent dialogs close automatically, returning user to order history
