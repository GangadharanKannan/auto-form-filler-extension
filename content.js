chrome.storage.local.get("userData", (data) => {

const user = data.userData;
if (!user) return;

const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {

const field =
(input.name + input.id + input.placeholder).toLowerCase();

if (field.includes("name")) input.value = user.name;

if (field.includes("first")) input.value = user.firstName;

if (field.includes("last")) input.value = user.lastName;

if (field.includes("email")) input.value = user.email;

if (field.includes("phone") || field.includes("mobile"))
input.value = user.phone;

if (field.includes("password"))
input.value = user.password;

if (field.includes("address"))
input.value = user.address;

if (field.includes("city"))
input.value = user.city;

if (field.includes("pin") || field.includes("zip"))
input.value = user.pincode;

});

});