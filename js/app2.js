const API_URL = "https://jsonplaceholder.typicode.com/posts";

let vinyls = [];

const vinylTable = document.querySelector("#vinylTable");
const totalVinilos = document.querySelector("#totalVinilos");
const stockTotal = document.querySelector("#stockTotal");
const vinilosActivos = document.querySelector("#vinilosActivos");
const errorMessage = document.querySelector("#errorMessage");
const formMessage = document.querySelector("#formMessage");

const vinylForm = document.querySelector("#vinylForm");
const titleInput = document.querySelector("#title");
const artistInput = document.querySelector("#artist");
const stockInput = document.querySelector("#stock");

