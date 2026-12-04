const USER_KEY = "eventhub_user";

export function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function saveCurrentUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem(USER_KEY);
}

export function getSavedIds(email) {
  try {
    return JSON.parse(localStorage.getItem(`eventhub_saved_${email}`)) || [];
  } catch {
    return [];
  }
}

export function setSavedIds(email, ids) {
  localStorage.setItem(`eventhub_saved_${email}`, JSON.stringify(ids));
}