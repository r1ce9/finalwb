const userCard = document.getElementById("userCard");

fetch("https://jsonplaceholder.typicode.com/users/3")
  .then(response => response.json())
  .then(user => {

    userCard.innerHTML = `
      <img src="user.png" alt="user">

      <h2>${user.name}</h2>

      <p>
        <strong>Email:</strong>
        ${user.email}
      </p>

      <p>
        <strong>Address:</strong>
        ${user.address.street},
        ${user.address.city}
      </p>

      <p>
        <strong>Company:</strong>
        ${user.company.name}
      </p>

      <p>
        <strong>Catch Phrase:</strong>
        ${user.company.catchPhrase}
      </p>
    `;

  });
