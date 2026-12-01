# Razorpay Integration Workflow

Integrating Razorpay into your application involves coordinating between your frontend (React) and backend (Node.js/Express) to ensure secure transaction processing. Here is the complete workflow, followed by the steps to transition to live payments.

## Phase 1: Testing & Development Workflow

### 1. Backend Setup (Node.js)
Your backend is responsible for creating orders and verifying payments securely.

*   **Install SDK**: Install the official Razorpay Node.js SDK.
    ```bash
    npm install razorpay
    ```
*   **Initialize Razorpay**: Use your Test Key ID and Test Secret Key.
    ```javascript
    const Razorpay = require('razorpay');
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_TEST_KEY_ID,
      key_secret: process.env.RAZORPAY_TEST_SECRET_KEY,
    });
    ```
*   **Create Order API (`POST /api/payment/create-order`)**: 
    When a user clicks "Pay", the frontend calls this API. The backend requests Razorpay to create an order for a specific amount and returns the `order_id` to the frontend.
*   **Verify Signature API (`POST /api/payment/verify`)**:
    After a successful payment on the frontend, it sends a success payload here. You must verify the cryptographic signature to ensure the payment wasn't tampered with, then update your database (e.g., mark order as "Paid").

### 2. Frontend Setup (React)
Your frontend will display the checkout modal and handle the success/failure callbacks.

*   **Load Razorpay Script**: Add the Razorpay checkout script to your app, usually dynamically before checkout or in your `index.html`.
    ```html
    <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    ```
*   **Trigger Checkout**:
    1. Call your backend `/create-order` API to get the `order_id`.
    2. Configure the Razorpay options with the `order_id`, your Test Key ID, amount, and user details (name, email, phone).
    3. Open the modal: `const rzp = new window.Razorpay(options); rzp.open();`
*   **Handle Callbacks**:
    *   **Success**: In the `handler` function of your options, capture the `razorpay_payment_id`, `razorpay_order_id`, and `razorpay_signature`. Send these to your backend `/api/payment/verify` API.
    *   **Failure**: Handle payment failures gracefully and show an error message to the user.

---

## Phase 2: Steps to Start Real Payments (Going Live)

Once you have thoroughly tested the flow using test cards provided by Razorpay, you need to transition to **Live Mode**.

1.  **Activate Live Mode**: Log in to your Razorpay Dashboard and switch the toggle at the top from "Test Mode" to "Live Mode".
2.  **Generate Live API Keys**: Go to **Settings > API Keys** in Live Mode and generate a new Live Key ID and Live Secret Key.
3.  **Update Environment Variables**: Replace your test keys with the live keys in your production server's `.env` file. Do **not** commit live keys to your repository.
4.  **Test a Live Transaction**: It's highly recommended to perform a real transaction with a small amount (e.g., ₹1) using your own UPI or credit card to ensure everything works end-to-end in production.

---

## Phase 3: Requirements for Live Mode Approval (KYC)

To process real payments and have the funds settled into your bank account, Razorpay requires you to complete Account Activation (KYC).

### Business Documentation Required:
Depending on your business type (Individual, LLC, Private Limited, etc.), you will need:
*   **PAN Card**: Personal PAN for individuals, or Company PAN for registered businesses.
*   **Bank Account Details**: A cancelled cheque or bank statement matching the business/individual name.
*   **Registration Proof**: GST Certificate, Certificate of Incorporation, MSME certificate, or Shop & Establishment certificate (if applicable).
*   **Address Proof**: Aadhaar, Passport, or Utility bill.

### Website Compliance Requirements (Mandatory):
Razorpay will review your website before approving live payments. Your website **must** have the following pages clearly visible and accessible (usually in the footer):
1.  **About Us**: Information about your company/business.
2.  **Contact Us**: Valid email address and phone number or physical address.
3.  **Terms and Conditions**: Legal terms of using your service.
4.  **Privacy Policy**: How you handle user data.
5.  **Refund & Cancellation Policy**: Clear guidelines on how refunds are processed (even if your policy is "No Refunds", it must be stated).
6.  **Pricing/Products**: The products or services you are selling must be clearly listed with their prices.

> [!IMPORTANT]
> Ensure all the compliance pages (Terms, Privacy, Refund policies) are live on your frontend website before submitting your KYC to Razorpay, otherwise, your live activation will be delayed or rejected.
