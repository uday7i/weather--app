// http://api.weatherapi.com/v1/current.json?key=27fb69ddd13d4f8ba4a152548251707&q=Delhi&aqi=no


const tempratureFeild = document.querySelector(".temp");
const loctionFeild = document.querySelector(".time-location p");
const dateandTimeFeild = document.querySelector(".time-location span");
const conditionFeild =document.querySelector(".condition");
const searchFeild = document.querySelector(".search_area");
const form = document.querySelector(".form");

form.addEventListener('submit' , searchForLocation)

let target = 'Lucknow'

const fetchResults = async () =>{
    let url = `http://api.weatherapi.com/v1/current.json?key=27fb69ddd13d4f8ba4a152548251707&q=${target}&aqi=no`

    const res = await fetch(url)

    const data = await res.json()

    console.log(data)

    let locationName = data.location.name
    let time = data.location.localtime

    let temp = data.current.temp_c
    let condition = data.current.condition.text


    updateDetails(temp, locationName, time, condition)

}

function updateDetails(temp, locationName, time, condition){

    let splitDate = time.split(' ')[0]
    let splitTime = time.split(' ')[1]
    let currentDay = getDayname(new Date(splitDate).getDay())



    tempratureFeild.innerText = temp;
    loctionFeild.innerText = locationName;
    dateandTimeFeild.innerText = `${splitDate} ${currentDay} ${splitTime}`;
    conditionFeild.innerText = condition;
}


function searchForLocation(e){
    e.preventDefault()

    target = searchFeild.value

    fetchResults(target)
}

fetchResults(target)

function getDayname(number){
    switch(number){
        case 0:
            return 'Sunday'
        case 1:
            return 'Monday'
        case 2:
            return 'Tuesday'
        case 3:
            return 'Wednesday'
        case 4:
            return 'Thrusday'
        case 5:
            return 'Friday'
        case 6:
            return 'Saturday'
    }
}


