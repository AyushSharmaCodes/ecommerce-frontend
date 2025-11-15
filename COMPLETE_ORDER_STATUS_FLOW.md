# Complete Order Status Flow Documentation

## Normal Order Flow

1. **Processing** (`processing`) - Order placed and being prepared
2. **Confirmed** (`confirmed`) - Order confirmed by seller
3. **Shipped** (`shipped`) - Order dispatched
4. **Out for Delivery** (`outfordelivery`) - Order out for delivery
5. **Delivered** (`delivered`) - Order successfully delivered

---

## ✅ 1. ORDER CANCELLATION – Complete Status Flow

### Initial Request

**Status:** `cancellationrequested`  
**Label:** Cancellation Request Submitted  
**Badge Color:** Amber (bg-amber-400)  
**Description:** Customer has submitted a cancellation request with reason and optional comments  
**Action:** Awaiting admin review

### Admin Review

**Status:** `cancellationpending`  
**Label:** Cancellation Request Pending  
**Badge Color:** Amber (bg-amber-500)  
**Description:** Admin is reviewing the request  
**Checks:** Valid reasons, fraud detection, stock availability, policy compliance

---

### Path A: CANCELLATION APPROVED ✅

**Status:** `cancellationapproved`  
**Label:** Cancellation Approved  
**Badge Color:** Yellow (bg-yellow-500)  
**Description:** Admin approved the cancellation request. Order is officially authorized for cancellation.

**Status:** `cancellationprocessing` / `refundinitiated`  
**Label:** Cancellation Processing / Refund Initiated  
**Badge Color:** Blue (bg-blue-400)  
**Description:** For prepaid orders only. Refund process starts, request sent to payment gateway or bank.

**Status:** `refundinprogress` [Optional]  
**Label:** Refund In Progress  
**Badge Color:** Blue (bg-blue-500)  
**Description:** Waiting for payment gateway confirmation, processing refund transaction.

**Status:** `refundcompleted`  
**Label:** Refund Completed  
**Badge Color:** Green (bg-green-400)  
**Description:** Amount successfully refunded to customer's account.

**Status:** `cancelled` [FINAL]  
**Label:** Cancelled  
**Badge Color:** Red (bg-red-500)  
**Description:** Cancellation fully completed. Order lifecycle ended.

---

### Path B: CANCELLATION REJECTED ❌

**Status:** `cancellationrejected`  
**Label:** Cancellation Request Rejected  
**Badge Color:** Red (bg-red-400)  
**Description:** Admin rejected the cancellation request.  
**Reasons:** Order already shipped, cancellation window passed, policy violation, etc.  
**Next:** Order continues with normal flow (returns to previous status: Shipped, Processing, etc.)

---

## ✅ 2. ORDER RETURN – Complete Status Flow

### Initial Request

**Status:** `returnrequested`  
**Label:** Return Request Submitted  
**Badge Color:** Purple (bg-purple-400)  
**Description:** User filed request with reason, issue description, and product images  
**Action:** Awaiting admin review

### Admin Review

**Status:** `returnpending`  
**Label:** Return Request Pending  
**Badge Color:** Purple (bg-purple-500)  
**Description:** Admin reviewing the request  
**Checks:** Category guidelines, product condition, policy rules, return window validity

---

### Path A: RETURN APPROVED ✅

**Status:** `returnapproved`  
**Label:** Return Approved  
**Badge Color:** Purple Dark (bg-purple-600)  
**Description:** Admin approved the return request. User gets pickup instructions and timeline.

**Status:** `pickupscheduled`  
**Label:** Pickup Scheduled  
**Badge Color:** Indigo (bg-indigo-400)  
**Description:** Courier assigned and pickup date/time confirmed. Customer notified.

**Status:** `pickupattempted` [Optional]  
**Label:** Pickup Attempted  
**Badge Color:** Indigo (bg-indigo-500)  
**Description:** Courier attempted pickup but customer unavailable. May require rescheduling.

**Status:** `pickupcompleted`  
**Label:** Pickup Completed  
**Badge Color:** Indigo Dark (bg-indigo-600)  
**Description:** Item successfully collected from customer. Return package in courier's possession.

**Status:** `intransittowarehouse`  
**Label:** In Transit to Warehouse  
**Badge Color:** Blue Dark (bg-blue-600)  
**Description:** Return item being shipped back to seller's warehouse. Tracking available.

**Status:** `qcinprogress`  
**Label:** Quality Check In Progress  
**Badge Color:** Yellow (bg-yellow-400)  
**Description:** Warehouse team inspecting the returned product. Verifying condition, completeness, and return reason validity.

---

### QC Sub-Path A1: QUALITY CHECK PASSED ✅

**Status:** `qcpassed`  
**Label:** Quality Check Passed  
**Badge Color:** Green (bg-green-400)  
**Description:** Product inspection successful. Item condition matches return reason.

**Status:** `refundinitiated`  
**Label:** Refund Initiated  
**Badge Color:** Blue (bg-blue-400)  
**Description:** Refund process started.

**Status:** `refundinprogress` [Optional]  
**Label:** Refund In Progress  
**Badge Color:** Blue (bg-blue-500)  
**Description:** Waiting for payment gateway confirmation.

**Status:** `refundcompleted`  
**Label:** Refund Completed  
**Badge Color:** Green (bg-green-400)  
**Description:** Amount successfully refunded to customer.

**Status:** `returncompleted` [FINAL]  
**Label:** Return Completed  
**Badge Color:** Green (bg-green-500)  
**Description:** Return successfully completed. Order lifecycle ended.

---

### QC Sub-Path A2: QUALITY CHECK FAILED ❌

**Status:** `qcfailed`  
**Label:** Quality Check Failed  
**Badge Color:** Red (bg-red-500)  
**Description:** Product inspection failed.  
**Reasons:** Damaged due to misuse, missing accessories, wrong item returned, not as described, etc.

**Status:** `returnrejected`  
**Label:** Return Rejected  
**Badge Color:** Red (bg-red-400)  
**Description:** Return cannot be processed due to QC failure.

**Optional:** Reshipment to Customer (item may be sent back, additional charges may apply)

**Status:** `returnclosed` [FINAL]  
**Label:** Return Closed  
**Badge Color:** Gray Dark (bg-gray-600)  
**Description:** Return request closed without refund. Order lifecycle ended.

---

### Path B: RETURN REQUEST REJECTED ❌

**Status:** `returnrejected`  
**Label:** Return Request Rejected  
**Badge Color:** Red (bg-red-400)  
**Description:** Admin rejected the return request at initial review.  
**Reasons:** Return window expired, wrong category, policy violation, damaged due to customer misuse, etc.

**Status:** `returnclosed` [FINAL]  
**Label:** Return Closed  
**Badge Color:** Gray Dark (bg-gray-600)  
**Description:** Return request closed. Order remains delivered. Order lifecycle ended.

---

## Summary Tables

### Cancellation Status Sequence (Happy Path)

| Order | Status Code             | Display Label                  | Color  |
| ----- | ----------------------- | ------------------------------ | ------ |
| 1     | `cancellationrequested` | Cancellation Request Submitted | Amber  |
| 2     | `cancellationpending`   | Cancellation Request Pending   | Amber  |
| 3     | `cancellationapproved`  | Cancellation Approved          | Yellow |
| 4     | `refundinitiated`       | Refund Initiated               | Blue   |
| 5     | `refundinprogress`      | Refund In Progress             | Blue   |
| 6     | `refundcompleted`       | Refund Completed               | Green  |
| 7     | `cancelled`             | Cancelled                      | Red    |

### Return Status Sequence (Happy Path - QC Pass)

| Order | Status Code            | Display Label             | Color       |
| ----- | ---------------------- | ------------------------- | ----------- |
| 1     | `returnrequested`      | Return Request Submitted  | Purple      |
| 2     | `returnpending`        | Return Request Pending    | Purple      |
| 3     | `returnapproved`       | Return Approved           | Purple Dark |
| 4     | `pickupscheduled`      | Pickup Scheduled          | Indigo      |
| 5     | `pickupcompleted`      | Pickup Completed          | Indigo Dark |
| 6     | `intransittowarehouse` | In Transit to Warehouse   | Blue Dark   |
| 7     | `qcinprogress`         | Quality Check In Progress | Yellow      |
| 8     | `qcpassed`             | Quality Check Passed      | Green       |
| 9     | `refundinitiated`      | Refund Initiated          | Blue        |
| 10    | `refundinprogress`     | Refund In Progress        | Blue        |
| 11    | `refundcompleted`      | Refund Completed          | Green       |
| 12    | `returncompleted`      | Return Completed          | Green       |

### All Possible Final Statuses

- `delivered` - Normal order completed
- `cancelled` - Cancellation completed with refund
- `returncompleted` - Return completed with refund
- `returnclosed` - Return closed without refund (QC failed or rejected)

### Rejection Statuses

- `cancellationrejected` - Cancellation not approved
- `returnrejected` - Return not approved or QC failed
- `qcfailed` - Quality check did not pass

---

## User Interface Guidelines

### Order Card Display

- Order cards show only order summary
- No action buttons on cards
- Click card to open Order Detail Dialog

### Order Detail Dialog

- Shows complete order information
- **Cancel Order** button visible when status is: `processing`, `confirmed`, `shipped`, `outfordelivery`
- **Return Order** button visible when status is: `delivered`
- Opens respective request dialog (Cancel/Return)

### Order Tracking Dialog

- Shows order timeline
- **Cancel Order** button visible for cancellable statuses
- Opens Cancel Order Dialog

### Status Badge Colors

All statuses display with distinct colored badges as specified above for easy visual identification of order state.
