"use strict";

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];

const getElement = selector => document.querySelector(selector);

// get the current month 
const getCurrentMonth = () => {
  const date = new Date();
  const curMonth = date.getMonth();
  return months[curMonth];
}
console.log(getCurrentMonth());

// get the current day
const getCurrentDay = () => {
  const date = new Date();
  const day = date.getDate();
  return day;
}
console.log(getCurrentDay());

// get the current year
const getCurrentYear = () => {
  const date = new Date();
  const year = date.getFullYear();
  return year;
}
console.log(getCurrentYear());

// display the current month and year in the header
getElement("#month_year").textContent =
  `${getCurrentMonth()} ${getCurrentYear()}`;

// get the calendar element
const calendar = document.querySelector("#calendar");

// get the first day of the month
const firstDayOfMonth = new Date(getCurrentYear(), new Date().getMonth(), 1).getDay();

// get the number of days in the month
let daysInMonth = new Date(getCurrentYear(), new Date().getMonth() + 1, 0).getDate();
console.log(daysInMonth);


const cells = document.querySelectorAll("#calendar td");

const currentDay = getCurrentDay();
let day = 1;

// fill the calendar cells with day numbers
cells.forEach((cell, index) => {

    // skip empty leading cells
    if (index < firstDayOfMonth) {
        cell.textContent = "";
        return;
    }

    // stop after month ends
    if (day > daysInMonth) {
        cell.textContent = "";
        return;
    }

    // fill day number
    cell.textContent = day;

    // highlight today
    if (day === currentDay) {
        cell.classList.add("today");
    }

    day++;
});