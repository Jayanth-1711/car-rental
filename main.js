let previousSelect = document.getElementById('vehicle1');
let previousSelectFaq = document.getElementById('faq1');
let previousSelectCar = document.getElementById('vehicleimg1');
let previousSelectFaqAns = document.getElementById('faqAns1');
function vehicleSelect(vehicleId) {
  previousSelect.classList.remove("selected-vehicle");
  let selected = document.getElementById(vehicleId);
  selected.classList.add("selected-vehicle");
  previousSelect = selected;
}
function changeCar(imageName) {
  document.getElementById("carImage").src = "images/" + imageName;
}
function faqSelect(faqId) {
  previousSelectFaq.classList.remove("selected-faq");
  let selectedFaq = document.getElementById(faqId);
  selectedFaq.classList.add("selected-faq");
  previousSelectFaq = selectedFaq;
}
function changeFaq(faqAnsId){
    previousSelectFaqAns.classList.remove("selected-faq-ans");
    let selectedFaqAns = document.getElementById(faqAnsId);
    selectedFaqAns.classList.add("selected-faq-ans");
    previousSelectFaqAns = selectedFaqAns;
}