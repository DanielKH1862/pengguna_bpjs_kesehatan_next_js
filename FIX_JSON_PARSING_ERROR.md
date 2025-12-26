# Fix: "Failed to execute 'json' on 'Response': Unexpected end of JSON input"

## Problem
The error occurred when the frontend tried to parse API responses using `.json()` directly without checking if the response body was empty or malformed. This commonly happens when:
- The API returns an empty response
- The API returns non-JSON content
- Network errors occur
- The response has already been consumed

## Solution Applied

### Files Fixed:
1. **app/completely_data/page.js** (Lengkapi Data User)
2. **app/register/page.js** (Register)
3. **app/login/page.js** (Login)
4. **app/bpjs_card/page.js** (BPJS Card)

### Changes Made:

#### Before (Unsafe):
```javascript
if (!response.ok) {
  const errorData = await response.json(); // ❌ Can fail if response is empty
  throw new Error(errorData.message || 'Error');
}
```

#### After (Safe):
```javascript
if (!response.ok) {
  let errorMessage = 'Default error message';
  try {
    const text = await response.text(); // ✅ Get raw text first
    if (text) {
      const errorData = JSON.parse(text); // ✅ Parse only if text exists
      errorMessage = errorData.message || errorMessage;
    }
  } catch (parseError) {
    console.error('Error parsing response:', parseError);
  }
  throw new Error(errorMessage);
}
```

### Key Improvements:

1. **Two-Step Parsing**: 
   - First get the response as text using `.text()`
   - Then parse it as JSON using `JSON.parse()`
   - This prevents the "Unexpected end of JSON input" error

2. **Empty Response Handling**:
   - Check if text exists before parsing
   - Provide fallback error messages

3. **Error Catching**:
   - Wrap JSON parsing in try-catch
   - Log parsing errors to console for debugging
   - Continue with default error message if parsing fails

4. **Success Response Handling**:
   - Also applied safe parsing to successful responses
   - Added console logging for debugging

## Testing Recommendations

### Test Case 1: Duplicate NIK (Conflict Error)
```javascript
// Register or complete data with existing NIK
// Should show: "NIK already exists" instead of JSON parsing error
```

### Test Case 2: Invalid Credentials (Login Error)
```javascript
// Login with wrong password
// Should show proper error message instead of JSON parsing error
```

### Test Case 3: Network Error
```javascript
// Disconnect network and try to submit
// Should show generic error message instead of crashing
```

### Test Case 4: Empty Response
```javascript
// If API returns 204 No Content or empty body
// Should handle gracefully with default error message
```

## API Response Format (Backend)

All API endpoints should return consistent JSON format:

### Success Response:
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (optional)"
}
```

## Additional Notes

- The backend API (sima_Bpjs_api) already returns proper JSON responses
- The issue was in the frontend's response handling
- All affected pages now have consistent error handling
- Console logs added for easier debugging

## Files Modified:
- ✅ `app/completely_data/page.js`
- ✅ `app/register/page.js`
- ✅ `app/login/page.js`
- ✅ `app/bpjs_card/page.js`

## Status: FIXED ✅

The "Unexpected end of JSON input" error should no longer occur in the "Lengkapi Data User" form or any other forms in the application.
