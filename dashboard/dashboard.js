document.addEventListener('DOMContentLoaded', () => {

    // --- User Profile Data ---
    const user = {
        name: 'Teresa Grijalva',
        employeeId: 'EMP-75214',
        // A placeholder image from a royalty-free source
        //avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80'
        avatarUrl: '../img/download.jpeg'
    };

    // --- Populate User Profile ---
    const userProfileContainer = document.getElementById('user-profile');
    userProfileContainer.innerHTML = `
        <div class="profile-info">
            <p class="user-name">${user.name}</p>
            <p class="user-id">${user.employeeId}</p>
        </div>
        <img src="${user.avatarUrl}" alt="User Avatar">
    `;

    // --- Populate Welcome Message ---
    document.getElementById('user-name-display').textContent = user.name;


    // --- Populate Statistics Cards with Random Data ---
    function getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    document.getElementById('new-requests').textContent = getRandomNumber(5, 20);
    document.getElementById('returned-requests').textContent = getRandomNumber(1, 8);
    document.getElementById('sener-requests').textContent = getRandomNumber(3, 12);
    document.getElementById('completed-requests').textContent = getRandomNumber(15, 30);
});