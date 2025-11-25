import axios from "axios";

const API = "http://localhost:5000/todos";

export const getTodosAPI = () => axios.get(API);
export const getTodoByIdAPI = (id) => axios.get(`${API}/${id}`);
export const createTodoAPI = (todo) => axios.post(API, todo);
export const updateTodoAPI = (id, todo) => axios.put(`${API}/${id}`, todo);
export const deleteTodoAPI = (id) => axios.delete(`${API}/${id}`);
