// Get HTML elements
const dogContainer = document.getElementById('dog-container');
const newDogBtn = document.getElementById('new-dog-btn');
const errorMessage = document.getElementById('error-message');

// Function to fetch dog image
async function fetchRandomDog() {
    try {
       
        dogContainer.innerHTML = '<div class="loading"> Loading dog...</div>';
        
       
        errorMessage.classList.add('hidden');
        
        
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        
        // Check if response failed
        if (!response.ok) {
            throw new Error('Failed to fetch dog');
        }
        
        // Get JSON data
        const data = await response.json();
        
        // Display image
        dogContainer.innerHTML = `<img src="${data.message}" alt="Random dog">`;
        
    } catch (error) {
        // Show error message
        errorMessage.textContent = `Oops! Couldn't fetch dog: ${error.message}`;
        errorMessage.classList.remove('hidden');
        dogContainer.innerHTML = '';
    }
}

// Initial load
fetchRandomDog();

// Button click handler
newDogBtn.addEventListener('click', fetchRandomDog);