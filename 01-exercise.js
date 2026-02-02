//prompt-sync (node module) = mirip package kalkulator

const prompt = require("prompt-sync")({sigint: true});

// const name = prompt("Siapa kamu?");

// console.log(name)

//input user
const destinasi = prompt("Masukkan destinasi : ");
const jarak = Number(prompt("Masukkan jarak perjalanan (km) : "))

// kecepatan rata-rata (km/jam)
const kecepatan = 40;

// perhitungan waktu
const waktu = jarak / kecepatan;

// output
console.log(
`Waktu perjalanan yang akan kamu tempuh ke ${destinasi} adalah ${waktu} jam`
);