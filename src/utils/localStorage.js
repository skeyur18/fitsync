// Local Storage utility functions for user management

export const saveUser = (userData) => {
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  users.push(userData);
  localStorage.setItem('users', JSON.stringify(users));
};

export const getUsers = () => {
  return JSON.parse(localStorage.getItem('users') || '[]');
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(u => u.email === email);
};

export const authenticateUser = (email, password) => {
  const users = getUsers();
  return users.find(u => u.email === email && u.password === password);
};

export const setCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
  localStorage.setItem('isLoggedIn', 'true');
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
  return localStorage.getItem('isLoggedIn') === 'true';
};

export const logout = () => {
  localStorage.removeItem('currentUser');
  localStorage.setItem('isLoggedIn', 'false');
};

export const updateUserProfile = (userId, updatedData) => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex !== -1) {
    users[userIndex] = { ...users[userIndex], ...updatedData };
    localStorage.setItem('users', JSON.stringify(users));
    
    // Update current user if it's the same user
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(users[userIndex]);
    }
    
    return users[userIndex];
  }
  
  return null;
};

export const clearAllData = () => {
  localStorage.removeItem('users');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('isLoggedIn');
};
