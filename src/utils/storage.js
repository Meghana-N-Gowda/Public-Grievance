const USERS_KEY = 'grievance_users';
const COMPLAINTS_KEY = 'grievance_complaints';
const CURRENT_USER_KEY = 'currentUser';

export const storage = {
  // User operations
  getUsers: () => JSON.parse(localStorage.getItem(USERS_KEY) || '[]'),
  saveUser: (user) => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  findUser: (email, password) => {
    const users = storage.getUsers();
    return users.find(u => u.email === email && u.password === password);
  },
  findUserByEmail: (email) => {
    const users = storage.getUsers();
    return users.find(u => u.email === email);
  },
  resetPassword: (email, newPassword) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.email === email);
    if (index !== -1) {
      users[index].password = newPassword;
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      return true;
    }
    return false;
  },
  
  // Session operations
  getCurrentUser: () => JSON.parse(localStorage.getItem(CURRENT_USER_KEY)),
  setCurrentUser: (user) => localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user)),
  logout: () => localStorage.removeItem(CURRENT_USER_KEY),

  // Complaint operations
  getComplaints: () => JSON.parse(localStorage.getItem(COMPLAINTS_KEY) || '[]'),
  saveComplaint: (complaint) => {
    const complaints = storage.getComplaints();
    const newComplaint = {
      ...complaint,
      complaintId: `C${100 + complaints.length + 1}`,
      id: `C${100 + complaints.length + 1}`,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
    };
    complaints.unshift(newComplaint);
    localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
    return newComplaint;
  },
  updateComplaint: (id, updates) => {
    const complaints = storage.getComplaints();
    const index = complaints.findIndex(c => (c.complaintId || c.id) === id);
    if (index !== -1) {
      complaints[index] = { ...complaints[index], ...updates };
      localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
      return true;
    }
    return false;
  }
};

// Initialize with sample data if empty
if (storage.getUsers().length === 0) {
  storage.saveUser({
    name: "System Admin",
    email: "admin@portal.gov.in",
    password: "Password123!",
    role: "admin"
  });
}

