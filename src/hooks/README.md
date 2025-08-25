# Custom Razorpay Hook

A reusable React hook for handling Razorpay payments across your application.

## Features

- ✅ **Automatic Script Loading**: Loads Razorpay script automatically
- ✅ **Payment Verification**: Handles payment verification with backend
- ✅ **Error Handling**: Comprehensive error handling and user feedback
- ✅ **Loading States**: Built-in loading and error states
- ✅ **Reusable**: Can be used across multiple components
- ✅ **TypeScript Ready**: Full TypeScript support
- ✅ **Customizable**: Flexible configuration options

## Installationp

The hook is already included in your project at `src/hooks/useRazorpayPayment.js`.

## Usage

### Basic Usage

```javascript
import { useRazorpayPayment } from '../hooks/useRazorpayPayment';

function MyComponent() {
  const { payForITR, payForConsultancy, loading, error } = useRazorpayPayment();

  const handlePayment = async () => {
    await payForITR({
      planType: 'Premium',
      planId: 'plan_123',
      amount: 1000,
      userData: {
        fullName: 'John Doe',
        email: 'john@example.com',
        mobileNumber: '1234567890'
      },
      onSuccess: (response, paymentRecord) => {
        console.log('Payment successful:', response);
        // Handle success - navigate to next step, etc.
      },
      onError: (error) => {
        console.error('Payment failed:', error);
        // Handle error
      }
    });
  };

  return (
    <button 
      onClick={handlePayment}
      disabled={loading}
    >
      {loading ? 'Processing...' : 'Pay Now'}
    </button>
  );
}
```

### Consultancy Payment

```javascript
const handleConsultancyPayment = async () => {
  await payForConsultancy({
    consultancyType: 'Smart Consultancy',
    amount: 500,
    userData: userData,
    onSuccess: (response, paymentRecord) => {
      // Handle successful consultancy payment
      navigate('/consultancy-success');
    },
    onError: (error) => {
      // Handle consultancy payment error
    }
  });
};
```

### Custom Payment

```javascript
const { initiatePayment } = useRazorpayPayment();

const handleCustomPayment = async () => {
  await initiatePayment({
    amount: 1500,
    currency: 'INR',
    name: 'Custom Service',
    description: 'Payment for custom service',
    prefill: {
      name: 'John Doe',
      email: 'john@example.com',
      contact: '1234567890'
    },
    notes: {
      serviceType: 'custom',
      userId: 'user_123'
    },
    onSuccess: (response, paymentRecord) => {
      // Handle success
    },
    onError: (error) => {
      // Handle error
    },
    onClose: () => {
      // Handle modal close
    }
  });
};
```

## Hook Return Values

```javascript
const {
  Razorpay,           // Razorpay instance (if needed)
  loading,            // Boolean - payment processing state
  error,              // String - error message if any
  initiatePayment,    // Function - for custom payments
  payForITR,          // Function - for ITR payments
  payForConsultancy,  // Function - for consultancy payments
  recordFailedPayment // Function - to record failed payments
} = useRazorpayPayment();
```

## Configuration

The hook uses the following Razorpay configuration:

```javascript
const RAZORPAY_CONFIG = {
  key: "rzp_test_Co4EdnyBTs2PY1",        // Test key
  secret: "kF91owEGIYTIHXBdsyiOKBSZ"     // Secret for verification
};
```

## API Endpoints Used

The hook expects these backend endpoints:

- `POST /api/v1/payments/create-order` - Create payment order
- `POST /api/v1/payments/verify` - Verify payment
- `POST /api/v1/payments/purchasePlan` - Record successful payment
- `POST /api/v1/payments/failed` - Record failed payment

## Error Handling

The hook provides comprehensive error handling:

- **Script Loading Errors**: If Razorpay script fails to load
- **Payment Initialization Errors**: If order creation fails
- **Payment Verification Errors**: If payment verification fails
- **Network Errors**: If API calls fail
- **User Cancellation**: If user closes payment modal

## Best Practices

1. **Always handle errors**: Use the `onError` callback
2. **Show loading states**: Use the `loading` state for UI feedback
3. **Validate amounts**: Ensure amount is positive before payment
4. **Store user data**: Pre-fill user information for better UX
5. **Handle success properly**: Navigate or update state on success

## Example Implementation

See the updated `DirectItr` and `ITR steps` components for complete implementation examples. 