const myLibrary = [];

// Book constructor
function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

// Toggle read status
Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

// Add book to library
function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
    displayBooks();
}

// Display books
function displayBooks() {
    const library = document.querySelector("#library");

    library.innerHTML = "";

    myLibrary.forEach((book) => {
        const card = document.createElement("div");

        card.classList.add("book-card");

        card.dataset.id = book.id;

        card.innerHTML = `
            <h2>${book.title}</h2>

            <p><strong>Author:</strong> ${book.author}</p>

            <p><strong>Pages:</strong> ${book.pages}</p>

            <p>
                <strong>Status:</strong>
                ${book.read ? "Read" : "Not Read"}
            </p>

            <button class="read-btn">
                ${book.read ? "Mark as Unread" : "Mark as Read"}
            </button>

            <button class="remove-btn">
                Remove
            </button>
        `;

        library.appendChild(card);
    });
}


// -------------------------
// New Book Form
// -------------------------

const newBookButton = document.querySelector("#new-book-btn");
const dialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const cancelButton = document.querySelector("#cancel-btn");

// Open form
newBookButton.addEventListener("click", () => {
    dialog.showModal();
});

// Close form
cancelButton.addEventListener("click", () => {
    dialog.close();
});

// Submit form
bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);

    bookForm.reset();

    dialog.close();
});


// -------------------------
// Remove + Read buttons
// -------------------------

const library = document.querySelector("#library");

library.addEventListener("click", (event) => {

    const card = event.target.closest(".book-card");

    if (!card) {
        return;
    }

    const bookId = card.dataset.id;

    // Remove book
    if (event.target.classList.contains("remove-btn")) {

        const index = myLibrary.findIndex(
            (book) => book.id === bookId
        );

        myLibrary.splice(index, 1);

        displayBooks();
    }

    // Toggle read status
    if (event.target.classList.contains("read-btn")) {

        const book = myLibrary.find(
            (book) => book.id === bookId
        );

        book.toggleRead();

        displayBooks();
    }
});


// -------------------------
// Sample books
// -------------------------

addBookToLibrary(
    "The Hobbit",
    "J.R.R. Tolkien",
    310,
    true
);

addBookToLibrary(
    "Harry Potter",
    "J.K. Rowling",
    350,
    false
);

addBookToLibrary(
    "Atomic Habits",
    "James Clear",
    320,
    true
);