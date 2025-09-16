                                        //TASK 1
/*
let shoppingList = [];

// Function to add an item to the shoppingList
function addItem(item) {
  shoppingList.push(item);
}

// Function to remove the last item from the shoppingList
function removeLastItem() {
  shoppingList.pop();
}

// Function to display all items in the shoppingList
function displayList() {
  console.log("Shopping List:");
  shoppingList.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
  });
}

addItem("Milk");
addItem("Eggs");
addItem("Butter");
addItem("Cheese");


displayList();

console.log(shoppingList);

removeLastItem();

console.log(shoppingList);

*/
                                    //TASK 2

// Create an empty array
const shoppingList = [];

// Function to add an item only if it's not already in the shoppingList
function addItem() {
  const input = document.getElementById('itemInput');
  const newItem = input.value.trim();
  
  if (newItem === "") return; 
    
   const exists = shoppingList.some(item => item.toLowerCase() === newItem.toLowerCase());
   if (!exists) {
     shoppingList.push(newItem); 
     input.value = "";
     updateList();
   } else {
      alert("Item already in the list!");
   }
}
   
// Function to remove the last item from the shoppingList
function removeLastItem() {
  shoppingList.pop();
  updateList();
}

function updateList() {
  const listElement = document.getElementById('shoppingList');
  listElement.innerHTML = "";

  shoppingList.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    listElement.appendChild(li);    
  });
}

// Function to filter items that include the search term (case-insensitive)
function filterItems(searchTerm) {
  const lowerSearch = searchTerm.toLowerCase();
  return shoppingList.filter(item => item.toLowerCase().includes(lowerSearch));
}; 



