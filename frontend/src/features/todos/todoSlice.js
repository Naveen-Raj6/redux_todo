import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    getTodosAPI,
    getTodoByIdAPI,
    createTodoAPI,
    updateTodoAPI,
    deleteTodoAPI
} from "./todoAPI";

// GET ALL
export const fetchTodos = createAsyncThunk("todos/fetchAll", async () => {
    const res = await getTodosAPI();
    return res.data;
});

// GET BY ID
export const fetchTodoById = createAsyncThunk("todos/fetchById", async (id) => {
    const res = await getTodoByIdAPI(id);
    return res.data;
});

// CREATE
export const addTodo = createAsyncThunk("todos/add", async (todo) => {
    const res = await createTodoAPI(todo);
    return res.data;
});

// UPDATE
export const updateTodo = createAsyncThunk("todos/update", async ({ id, data }) => {
    const res = await updateTodoAPI(id, data);
    return res.data;
});

// DELETE
export const removeTodo = createAsyncThunk("todos/delete", async (id) => {
    await deleteTodoAPI(id);
    return id;
});

const todoSlice = createSlice({
    name: "todos",
    initialState: {
        list: [],
        selected: null,
        loading: false,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder

            // GET ALL
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.list = action.payload;
            })

            // GET BY ID
            .addCase(fetchTodoById.fulfilled, (state, action) => {
                state.selected = action.payload;
            })

            // CREATE
            .addCase(addTodo.fulfilled, (state, action) => {
                state.list.push(action.payload);
            })

            // UPDATE
            .addCase(updateTodo.fulfilled, (state, action) => {
                const index = state.list.findIndex(t => t.id === action.payload.id);
                state.list[index] = action.payload;
            })

            // DELETE
            .addCase(removeTodo.fulfilled, (state, action) => {
                state.list = state.list.filter(t => t.id !== action.payload);
            });
    }
});

export default todoSlice.reducer;
