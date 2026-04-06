// Mask Mobile (show only last 2 digits)
export function maskMobile(mobile) {
  if (!mobile) return "";
  return mobile.replace(/\d(?=\d{2})/g, "*");
}

// Mask Aadhar (show only last 4 digits)
export function maskAadhar(aadhar) {
  if (!aadhar) return "";
  return aadhar.replace(/\d(?=\d{4})/g, "*");
}
