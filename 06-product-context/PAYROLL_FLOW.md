# Payroll Flow Documentation

> **Last Updated:** December 16, 2025

## Overview

The payroll flow is a multi-step process for Platform Admins to manage EOR (Employer of Record)
payroll batches, invoices, and payments.

---

## Flow Diagram

```
PayrollPage.tsx           ClientSelectionView.tsx      BatchDetailsView.tsx         ApprovedBatchView.tsx
/platform-admin/payroll → /payroll/{eorId}/client → /payroll/{eorId}/batches/{batchId} → /payroll/{eorId}/approved-batch/{batchId}
                                                     ?invoiceId={invoiceId}              ?tab=invoice|paystubs
     ↓                           ↓                           ↓                                  ↓
  List EORs                 List Clients              Edit/View Batch                  Review Approved Batch
     ↓                           ↓                           ↓                                  ↓
  Click                     Import Hours              Add Employee                     Invoice Tab (read-only)
  "Generate Payroll"        Create Batch              Approve Invoice →→→→→→→→→→→→→→   Paystubs Tab (review)
                                                                                       Process Payroll
```

---

## Step-by-Step Flow

### Step 1: Payroll Page

**URL:** `/platform-admin/payroll`  
**Component:** `PayrollPage.tsx`

| Feature | Description                                    |
| ------- | ---------------------------------------------- |
| Purpose | Lists all EORs (agencies that are EORs)        |
| API     | `agencyApi.getAllEors()`                       |
| Action  | Click "Generate Payroll" → navigates to Step 2 |

---

### Step 2: Client Selection

**URL:** `/payroll/{eorId}/client`  
**Component:** `ClientSelectionView.tsx`

| Feature | Description                              |
| ------- | ---------------------------------------- |
| Purpose | Shows clients (companies) under that EOR |
| API     | `payrollApi.getClientsByEOR(eorId)`      |

**Actions per client:**

| Button           | Opens                                  | API                                         |
| ---------------- | -------------------------------------- | ------------------------------------------- |
| Import Hours     | `ImportHoursModal.tsx` (CSV drag-drop) | `POST /webhooks/toast/timecards` (FormData) |
| Create New Batch | `CreateBatchModal.tsx`                 | See below                                   |

**Create Batch Modal:**

- **Batch Type pills:** "Custom" and "Regular"
  - **Custom** = `/payroll/invoices/blank` (blank invoice for manual entry)
  - **Regular** = `/payroll/batches/{id}/generate-invoice` (auto-fill from timecards)
- If generate fails or returns empty, fallback to blank invoice

**Create Batch Modal APIs:**

1. Create batch: `POST /payroll/batches`
2. If **Custom**: `POST /payroll/invoices/blank`
3. If **Regular**: `POST /payroll/batches/{id}/generate-invoice`

---

### Step 3: Batch Details

**URL:** `/payroll/{eorId}/batches/{batchId}?invoiceId={invoiceId}`  
**Component:** `BatchDetailsView.tsx`

| Feature | Description                                            |
| ------- | ------------------------------------------------------ |
| Header  | "Edit Batch" (editable) or "Final Batch" (approved)    |
| Legend  | Gray = Locked rows, Blue = Editable rows               |
| Table   | 20+ columns, inline editing, grouped by employee       |
| Footer  | Totals: Item Pay/Bill, Markup %, Hours, Total Pay/Bill |

**Action Buttons:**

| Button          | Modal                         | API                                   | Status     |
| --------------- | ----------------------------- | ------------------------------------- | ---------- |
| Add Employee    | `AddEmployeeToBatchModal.tsx` | `POST /payroll/invoices/{id}/items`   | ✅ Working |
| Send to Client  | TODO                          | Missing                               | ❌ Pending |
| Approve         | `ApproveInvoiceModal.tsx`     | `POST /payroll/invoices/{id}/approve` | ✅ Working |
| Process Payroll | `ProcessPayrollModal.tsx`     | `POST /payroll/batches/{id}/process`  | ✅ Working |

**Add Employee Flow (3-step):**

1. Select Employee → loads Positions for that applicant
2. Select Position → loads Paycodes from EOR + retrieves Bill Code markup info
3. Select Paycode → auto-fills markup/billable % if exists in bill code
4. **Two Calculation Modes:**
   - **Direct Mode:** Hours + Pay Rate + Bill Rate (user enters bill rate directly)
   - **Markup Mode:** Hours + Pay Rate + Markup % + Billable % (bill rate calculated as payRate ×
     markup)
5. Edit `payUnits`, `billUnits`, `payRate`, `billRate` (or markup/billable %) in form
6. Calculated fields:
   - `payAmount = payUnits × payRate`
   - `billAmount = (billUnits × billRate) × billablePercentage`

**APIs for Add Employee (All Integrated):** | API | Status | Endpoint | |-----|--------|----------|
| Get Positions by Applicant | ✅ Working | `GET /api/position/applicant/{applicantId}` | | Get
Paycodes by EOR | ✅ Working | `GET /paycode/getPaycodesByEor/{eorId}` | | Get Markup by
Position/Paycode | ✅ Working | `GET /api/position/{positionId}/paycode/{paycodeId}/markup` |

---

### Step 4: Approved Batch View (Final Review)

**URL:** `/payroll/{eorId}/approved-batch/{batchId}?tab=invoice|paystubs`  
**Component:** `ApprovedBatchView.tsx`

**Triggered:** When invoice status is "Approved" (from BatchDetailsView or BatchManagementView)

| Feature   | Description                                             |
| --------- | ------------------------------------------------------- |
| Header    | Batch number, status badge, "Go to all Batches" link    |
| Tabs      | Invoice (read-only) and Paystubs (review)               |
| URL Param | `?tab=invoice` or `?tab=paystubs` (persists on refresh) |

**Header Actions:** | Button | Action | Description | |--------|--------|-------------| | Download |
`handleDownload()` | Download batch data (TBD) | | Upload | `handleUpload()` | Upload adjustments
(TBD) | | Process Payroll | Opens `PaystubConfirmationModal` | Approves all paystubs |

---

#### Invoice Tab (Read-Only)

**Component:** `BatchDetailsTable` with `isReadOnly={true}`

| Feature   | Description                                 |
| --------- | ------------------------------------------- |
| Table     | Same 20+ column table as BatchDetailsView   |
| Read-Only | No checkboxes, no action column, no editing |
| Footer    | `BatchDetailsFooter` showing totals         |

---

#### Paystubs Tab

**Component:** `PaystubsTable`

**Table Columns:** | Column | Description | |--------|-------------| | Expand | Chevron to show
deductions/garnishments | | Employee Name | Full name with EllipsisText + Tooltip | | SSN | Last 4
digits only (e.g., "3289") | | Gross Wages | Total earnings | | Employee Taxes | Total employee
taxes | | Employer Taxes | Total employer taxes | | Net Pay | Final pay amount | | Status | Badge
(Pending/Approved/Rejected/Voided) |

**Search Bar:** Filter by employee name or SSN

**Expanded Row (PaystubExpandedRow):** Shows deductions and garnishments in card format:

| Card Element | Description                                            |
| ------------ | ------------------------------------------------------ |
| Type Badge   | Pre-Tax (cyan), Post-Tax (green), Garnishment (orange) |
| Title        | Description/type name with EllipsisText                |
| Amount       | Currency formatted                                     |
| Border       | Bottom border `#DEE2E6`                                |
| Edit Icon    | PencilLine (`#ADB5BD`) - opens EditDeductionModal      |
| Delete Icon  | SquareX (`#ADB5BD`) - opens DeleteDeductionModal       |
| Add Button   | "Add Deduction" with Plus icon                         |

**Deduction Card Actions:** | Icon | Action | Modal | |------|--------|-------| | PencilLine | Edit
deduction | `EditDeductionModal` (skips type selection) | | SquareX | Delete deduction |
`DeleteDeductionModal` (confirmation) | | Plus | Add new | `AddDeductionModal` (2-step) |

---

#### Add Deduction Modal (2-Step)

**Component:** `AddDeductionModal.tsx`

**Step 1: Type Selection** | Type | Description | |------|-------------| | Pre-Tax | Deductions
before tax calculation | | Post-Tax | Deductions after tax calculation | | Garnishment |
Court-ordered deductions |

UI: Radio buttons styled like batch type selector

**Step 2: Form Fields**

_Pre-Tax / Post-Tax Fields:_ | Field | Type | Required | |-------|------|----------| | code |
TextField | Yes | | description | TextField | Yes | | legalCategory | TextField | Yes | |
calculatedAmount | Number | Yes | | actualAmount | Number | Yes | | shortfallAmount | Number | Yes |
| ytdAmount | Number | Yes |

_Garnishment Fields:_ | Field | Type | Required | |-------|------|----------| | type | TextField |
Yes | | calculatedAmount | Number | Yes | | actualAmount | Number | Yes | | caseNumber | TextField |
No | | ytdAmount | Number | No | | remainingBalance | Number | No |

**Validation:** Uses Formik + FormikTextField  
**Empty Values:** Send as `undefined` (not `0` or `""`)

---

#### Edit Deduction Modal

**Component:** `EditDeductionModal.tsx`

- Skips type selection (type already known)
- Pre-fills all existing values
- Same form fields as Step 2 of AddDeductionModal

---

#### Delete Deduction Modal

**Component:** `DeleteDeductionModal.tsx`

- Simple confirmation dialog
- Text: "Are you sure you want to delete this item?"
- Buttons: Cancel / Delete

---

#### Paystubs APIs

| Endpoint                                            | Method | Purpose                                            |
| --------------------------------------------------- | ------ | -------------------------------------------------- |
| `/payroll/paystubs`                                 | GET    | Get paystubs with filters (invoiceId, page, limit) |
| `/payroll/paystubs/{id}`                            | GET    | Get single paystub                                 |
| `/payroll/paystubs/{id}/approve`                    | POST   | Approve paystub                                    |
| `/payroll/paystubs/{id}/reject`                     | POST   | Reject paystub                                     |
| `/payroll/paystubs/{id}/void`                       | POST   | Void paystub                                       |
| `/payroll/paystubs/invoice/{invoiceId}/approve-all` | POST   | Approve all paystubs                               |

---

### Batches List Page

**URL:** `/platform-admin/payroll/batches`  
**Component:** `BatchManagementView.tsx`

**Table Columns:** | Column | Description | |--------|-------------| | #ID | Batch ID | | Batch Name
| Name of the batch | | Pay Period | Start - End date range | | Type | Custom or Regular | | Status
| Badge (Open, Approved, Invoice Sent, Closed) | | Approved By | User who approved (or "-") | |
Total Paid | Dollar amount | | Processed Date | Date processed | | Action | Dropdown menu |

**Status Badges:** | Status | Color | Background | |--------|-------|------------| | Open |
`#EACF61` (yellow) | `#F7F7E8` | | Approved | `#2ECC71` (green) | `#E2F8E8` | | Invoice Sent |
`#9564D2` (purple) | `#F4EDF7` | | Closed | `#6283E0` (blue) | `#EDF2FE` |

**Action Dropdown:** | Status | Action | |--------|--------| | Open, Draft, InProgress | Edit | |
Approved | Review Paystubs | | Closed, Archived | View only (disabled) |

---

## APIs Reference

### Batch APIs

| Endpoint                                 | Method | Purpose                     |
| ---------------------------------------- | ------ | --------------------------- |
| `/payroll/batches`                       | GET    | List batches with filters   |
| `/payroll/batches`                       | POST   | Create batch                |
| `/payroll/batches/{id}`                  | GET    | Get batch by ID             |
| `/payroll/batches/{id}`                  | PUT    | Update batch                |
| `/payroll/batches/{id}/finalize`         | POST   | Finalize batch              |
| `/payroll/batches/{id}/process`          | POST   | Process payroll             |
| `/payroll/batches/{id}/generate-invoice` | POST   | Generate invoice from batch |

### Invoice APIs

| Endpoint                                | Method | Purpose                 |
| --------------------------------------- | ------ | ----------------------- |
| `/payroll/invoices`                     | GET    | List invoices           |
| `/payroll/invoices/blank`               | POST   | Create blank invoice    |
| `/payroll/invoices/{id}`                | GET    | Get invoice with items  |
| `/payroll/invoices/{id}/approve`        | POST   | Approve invoice         |
| `/payroll/invoices/{id}/items`          | POST   | Add employee to invoice |
| `/payroll/invoices/{id}/items/{itemId}` | PUT    | Update invoice item     |
| `/payroll/invoices/{id}/items/{itemId}` | DELETE | Delete invoice item     |

### Other APIs

| Endpoint                           | Method | Purpose              |
| ---------------------------------- | ------ | -------------------- |
| `/webhooks/toast/timecards`        | POST   | Upload CSV timecards |
| `/payroll/eors/{agencyId}/clients` | GET    | Get clients by EOR   |

### All APIs Now Integrated (Dec 10, 2025)

| Endpoint                                                | Method | Purpose                                    | Status     |
| ------------------------------------------------------- | ------ | ------------------------------------------ | ---------- |
| `/api/position/applicant/{applicantId}`                 | GET    | Get positions by applicant                 | ✅ Working |
| `/paycode/getPaycodesByEor/{eorId}`                     | GET    | Get paycodes by EOR agency                 | ✅ Working |
| `/api/position/{positionId}/paycode/{paycodeId}/markup` | GET    | Get markup info for position/paycode combo | ✅ Working |
| `/payroll/invoices/{id}/send`                           | POST   | Send invoice to client                     | ✅ Working |
| `/payroll/invoices/{id}/unsend`                         | POST   | Unsend invoice                             | ✅ Working |
| `/payroll/batches/{id}/void`                            | POST   | Void a batch                               | ✅ Working |

---

## Pending Items

### ✅ Add Employee Feature APIs (All Integrated - Dec 10, 2025)

| Item                           | Status     | Notes                                                       |
| ------------------------------ | ---------- | ----------------------------------------------------------- |
| Positions by Applicant API     | ✅ Working | `GET /api/position/applicant/{applicantId}`                 |
| Paycodes by EOR API            | ✅ Working | `GET /paycode/getPaycodesByEor/{eorId}`                     |
| Markup by Position/Paycode API | ✅ Working | `GET /api/position/{positionId}/paycode/{paycodeId}/markup` |

### ✅ Invoice & Batch Actions (All Integrated - Dec 10, 2025)

| Item                   | Status     | Notes                                |
| ---------------------- | ---------- | ------------------------------------ |
| Send Invoice to Client | ✅ Working | `POST /payroll/invoices/{id}/send`   |
| Unsend Invoice         | ✅ Working | `POST /payroll/invoices/{id}/unsend` |
| Void Batch             | ✅ Working | `POST /payroll/batches/{id}/void`    |
| Delete Batch (cleanup) | ✅ Working | `DELETE /payroll/batches/{id}`       |

### Completed APIs

| Item                        | Status     | Notes                                          |
| --------------------------- | ---------- | ---------------------------------------------- |
| Create Batch                | ✅ Working | `POST /payroll/batches`                        |
| Generate Invoice from Batch | ✅ Working | `POST /payroll/batches/{id}/generate-invoice`  |
| Create Blank Invoice        | ✅ Working | `POST /payroll/invoices/blank`                 |
| Add Invoice Item            | ✅ Working | `POST /payroll/invoices/{id}/items`            |
| Update Invoice Item         | ✅ Working | `PUT /payroll/invoices/{id}/items/{itemId}`    |
| Delete Invoice Item         | ✅ Working | `DELETE /payroll/invoices/{id}/items/{itemId}` |
| Approve Invoice             | ✅ Working | `POST /payroll/invoices/{id}/approve`          |
| Process Payroll             | ✅ Working | `POST /payroll/batches/{id}/process`           |

---

## Component Files

```
src/components/platform/payroll/
├── PayrollPage.tsx                     ← Entry point (EOR list)
├── EorCard.tsx                         ← Individual EOR card
│
├── views/
│   ├── ClientSelectionView.tsx         ← Step 2 (clients list)
│   ├── BatchDetailsView.tsx            ← Step 3 (batch editor)
│   ├── ApprovedBatchView.tsx           ← Step 4 (approved batch review)
│   ├── ApprovedBatchView.styles.ts     ← Styled components for approved view
│   └── BatchManagementView.tsx         ← Batches list table
│
├── modals/
│   ├── CreateBatchModal.tsx            ← Create batch + invoice type
│   ├── ImportHoursModal.tsx            ← CSV drag-drop
│   ├── AddEmployeeToBatchModal/        ← Add employee (multi-step)
│   │   ├── AddEmployeeToBatchModal.tsx
│   │   ├── styles.ts
│   │   ├── types.ts
│   │   └── validation.ts
│   ├── AddPaycodeRowModal.tsx          ← Add paycode to existing employee
│   ├── ApproveInvoiceModal.tsx         ← Approve confirmation
│   ├── ProcessPayrollModal.tsx         ← Process confirmation
│   ├── PaystubConfirmationModal.tsx    ← Paystub actions (approve/reject/void)
│   ├── AddDeductionModal.tsx           ← Add deduction (2-step)
│   ├── EditDeductionModal.tsx          ← Edit existing deduction
│   └── DeleteDeductionModal.tsx        ← Delete confirmation
│
└── components/
    ├── BatchDetailsTable/
    │   └── BatchDetailsTable.tsx       ← Editable/read-only invoice table
    ├── BatchDetailsFooter.tsx          ← Footer totals
    └── PaystubsTable/
        ├── PaystubsTable.tsx           ← Main paystubs table
        ├── PaystubTableRow.tsx         ← Individual paystub row
        ├── PaystubExpandedRow.tsx      ← Expanded deductions view
        └── types.ts                    ← TypeScript interfaces
```
