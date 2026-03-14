document.addEventListener("DOMContentLoaded", () => {

const formSection = document.getElementById("formSection");
const actionSection = document.getElementById("actionSection");

const saveBtn = document.getElementById("saveBtn");
const fillBtn = document.getElementById("fillBtn");
const editBtn = document.getElementById("editBtn");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const cityInput = document.getElementById("city");


// Load saved data
chrome.storage.local.get("userData", (data) => {

  if (data.userData) {

    formSection.style.display = "none";
    actionSection.style.display = "block";

  }

});


// SAVE DETAILS
saveBtn.addEventListener("click", () => {

const userData = {

name: document.getElementById("name").value,
firstName: document.getElementById("firstName").value,
lastName: document.getElementById("lastName").value,
email: document.getElementById("email").value,
phone: document.getElementById("phone").value,
password: document.getElementById("password").value,
address: document.getElementById("address").value,
city: document.getElementById("city").value,
pincode: document.getElementById("pincode").value

};

  chrome.storage.local.set({ userData }, () => {

    alert("Details saved!");

    formSection.style.display = "none";
    actionSection.style.display = "block";

  });

});


// EDIT DETAILS
editBtn.addEventListener("click", () => {

  chrome.storage.local.get("userData", (data) => {

    const u = data.userData;

    document.getElementById("name").value = u.name;
document.getElementById("firstName").value = u.firstName;
document.getElementById("lastName").value = u.lastName;
document.getElementById("email").value = u.email;
document.getElementById("phone").value = u.phone;
document.getElementById("password").value = u.password;
document.getElementById("address").value = u.address;
document.getElementById("city").value = u.city;
document.getElementById("pincode").value = u.pincode;

    formSection.style.display = "block";
    actionSection.style.display = "none";

  });

});


// FILL FORM
fillBtn.addEventListener("click", async () => {

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  });

});

});