export const getUsers = () => JSON.parse(localStorage.getItem('users')) || []
export const saveUsers = (users) => localStorage.setItem('users', JSON.stringify(users))
export const currentUser = () => getUsers().find(u => u.email === localStorage.getItem('currentUser'))
export const signIn = (email) => localStorage.setItem('currentUser', email)
export const signOut = () => localStorage.removeItem('currentUser')
export function updateUser(email, changes) {
  saveUsers(getUsers().map(u => u.email === email ? { ...u, ...changes } : u))
}
