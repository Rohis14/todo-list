"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_console_1 = require("node:console");
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const prompt = (0, prompt_sync_1.default)();
// Array untuk menampung data
let todoList = [];
// untuk nampilin seluruh task
function showTasks() {
    console.log("--- Todo List ---");
    if (todoList.length === 0) {
        console.log("Belum ada task.");
    }
    else {
        todoList.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
}
// untuk menambah task baru
function addTask() {
    const task = prompt("Masukkan task baru: ");
    if (task && task.trim() !== "") {
        todoList.push(task.trim());
        console.log("Task berhasil ditambahkan.");
    }
    else {
        console.log("Task tidak boleh kosong.");
    }
}
// untuk ngubah task
function editTask() {
    showTasks();
    const idx = Number(prompt("Pilih nomor task yang ingin diubah: ")) - 1;
    if (idx >= 0 && idx < todoList.length) {
        const newTask = prompt("Masukkan nama task yang ingin diubah: ");
        if (newTask && newTask.trim() !== "") {
            todoList[idx] = newTask.trim();
            console.log("Task berhasil diubah.");
        }
        else {
            console.log("Task tidak boleh kosong.");
        }
    }
    else {
        console.log("Nomor task tidak valid.");
    }
}
// untuk hapus task
function deleteTask() {
    showTasks();
    const idx = Number(prompt("Pilih nomor task yang ingin dihapus: ")) - 1;
    if (idx >= 0 && idx < todoList.length) {
        todoList.splice(idx, 1);
        console.log("Task berhasil dihapus.");
    }
    else {
        console.log("Nomor task tidak valid.");
    }
}
// perulangan
while (true) {
    console.log("--------------------------------");
    console.log("Daftar List:");
    console.log("1. Tambah Task");
    console.log("2. Tampilkan Task");
    console.log("3. Ubah Task");
    console.log("4. Hapus Task");
    console.log("5. Keluar");
    console.log("--------------------------------");
    const choice = prompt("Pilih dari 1-5: ");
    if (choice === "1") {
        addTask();
    }
    else if (choice === "2") {
        showTasks();
    }
    else if (choice === "3") {
        editTask();
    }
    else if (choice === "4") {
        deleteTask();
    }
    else if (choice === "5") {
        console.log("Terima kasih telah menggunakan Todo List!");
        console.log("mudah dimengeti semoga harimu cerah :)");
        process.exit(0);
    }
    else if (choice === "kosongkan") {
        (0, node_console_1.clear)();
    }
    else {
        console.log("Pilihan tidak valid.");
    }
}
