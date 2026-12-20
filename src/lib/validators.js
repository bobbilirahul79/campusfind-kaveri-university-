import {
  ALLOWED_IMAGE_TYPES,
  ITEM_CATEGORIES,
  MAX_IMAGE_SIZE_BYTES,
} from './constants';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UNIVERSITY_ID_REGEX = /^[A-Za-z0-9-]{5,20}$/;

export function validateImageFile(file) {
  if (!file) return { valid: true, error: null };

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Only JPG, PNG, or WEBP photographs are permitted.',
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'Photograph size must be 5 MB or smaller.',
    };
  }

  return { valid: true, error: null };
}

export function validateReportForm(values, mode = 'lost') {
  const errors = {};
  const today = new Date().toISOString().split('T')[0];

  if (!values.itemName || values.itemName.trim().length < 3) {
    errors.itemName = `Please enter a descriptive ${mode === 'lost' ? 'item' : 'found item'} name (at least 3 characters).`;
  }

  if (!values.category || !ITEM_CATEGORIES.includes(values.category)) {
    errors.category = 'Please choose a valid item category.';
  }

  if (!values.description || values.description.trim().length < 12) {
    errors.description = 'Provide at least 12 characters describing colour, brand, or visible condition.';
  }

  if (!values.date) {
    errors.date = `Please select the ${mode === 'lost' ? 'lost' : 'found'} date.`;
  } else if (values.date > today) {
    errors.date = 'Date cannot be in the future.';
  }

  if (!values.location || values.location.trim().length < 3) {
    errors.location = `Please specify the ${mode === 'lost' ? 'lost' : 'found'} location inside the university.`;
  }

  if (!values.reporterName || values.reporterName.trim().length < 2) {
    errors.reporterName =
      mode === 'lost'
        ? 'Student name is required.'
        : 'Name of the person reporting the item is required.';
  }

  if (mode === 'lost') {
    if (!values.universityId || !UNIVERSITY_ID_REGEX.test(values.universityId.trim())) {
      errors.universityId = 'Enter a valid Kaveri University ID (e.g., KU2024CSE042).';
    }
  }

  if (!values.contactEmail || !EMAIL_REGEX.test(values.contactEmail.trim())) {
    errors.contactEmail = 'Please enter a valid contact email address.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateClaimForm(values) {
  const errors = {};

  if (!values.identifyingDetails || values.identifyingDetails.trim().length < 15) {
    errors.identifyingDetails =
      'Please describe specific non-public identifying features (at least 15 characters) so admins can verify ownership.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read uploaded image file.'));
    reader.readAsDataURL(file);
  });
}
