const bookNameInput = document.getElementById("bookNameInput");
const authorNameInput = document.getElementById("authorNameInput");
const addBookButton = document.getElementById("addBookButton");
const bookList = document.getElementById("bookList");

let books = JSON.parse(localStorage.getItem("books")) || [];

function showBooksLists() {
  bookList.innerHTML = "";

  books.forEach(function (book, index) {
    const newRow = document.createElement("tr");

    newRow.innerHTML = `
      <td>${book.bookName}</td>
      <td>${book.authorName}</td>
      <td><button onclick="deleteBook(${index})" class="deleteButton">Delete</button></td>
    `;

    bookList.appendChild(newRow);
  });
}

// Add Book
addBookButton.addEventListener("click", function () {
  const bookName = bookNameInput.value.trim();
  const authorName = authorNameInput.value.trim();

  if (bookName === "" || authorName === "") {
    alert("Please Enter Book and Author Name");
    return;
  }

  books.push({ bookName: bookName, authorName: authorName });

  localStorage.setItem("books", JSON.stringify(books));

  showBooksLists();

  bookNameInput.value = "";
  authorNameInput.value = "";
});

// Delete Book
function deleteBook(index) {
  books.splice(index, 1);

  localStorage.setItem("books", JSON.stringify(books));

  showBooksLists();
}
// show Book Lists
showBooksLists();
