document.querySelector("#welcome");
let typesOfTips={
    study:[
        "Study for 25 minutes and then take 5 minutes break",
        "Revise your lessons regularly",
        "Avoid studying in bed to stay focused",
        "Explain what you learned to your friend",
        "Study in a quiet place",
        "Start study with the hardest subject",
        "Don't use your phone while studying",
    ],
    sports:[
        "Always keep drinking water",
        "Keep waking up early",
        "set your goal so you don't get lazy",
        "Go to gym with your friend to get encouraged",
        "listen to your body and stop if you feel pain",
        "Stretch after exercising to reduce muscle tension",
        "Listen to music while exercising so you don't feel bored",
    ],
    health:[
        "Get at least 8 hours of sleep each night",
        "Drink enough water every day",
        "Avoid too much sugar and fast food",
        "Exercise regularly to keep your body active",
        "Eat balanced meals with protin after exercising",
        "You should eat dates or drink coffee before exercising to give you energy",
        "Take a walk or move daily even for just 10 minutes",
    ]
};
let indexTips=0;
let buttonTips=document.querySelector("#btn");
buttonTips.addEventListener("click", () =>{
    let selectedType=document.querySelector("#tipType").value;
    let tips;
    if(selectedType=="study"){
        tips= typesOfTips.study;
    }else if (selectedType=="sports"){
        tips=typesOfTips.sports;
    } else{
        tips=typesOfTips.health;
    };
    document.querySelector("#sentence").innerHTML="<b>"+tips[indexTips] +"</b>";
    indexTips++;
    if(indexTips==7){
        indexTips=0;
    }
});

let typesOfQuotes={
    study:[
        "Success doesn't come from what you do occasionally,but what you do consistently",
        "Your future is created by what you do today,not tomorrow",
        "Push yourself because no one else is going to do it for you",
        "Keep your dreams in front of you to encourage you to continue",
        "When you achieve your dream ypu will thank yourself for not giving up",
    ],
    sports:[
        "Every exercise is progress no matter how small",
        "Discipline is the bridge between goals and success",
        "Your only competition is who you were yesterday",
        "Don't compare yourself to others",
        "A healthy mind in a healthy body",
    ],
    life:[
        "Get at least 8 hours of sleep each night",
        "Drink enough water every day",
        "Avoid too much sugar and fast food",
        "Exercise regularly to keep your body active",
        "Eat balanced meals with protin after exercising",
    ]
};
let indexQuotes=0;
let buttonQuotes=document.querySelector("#myButton");
buttonQuotes.addEventListener("click", () =>{
    let selectedType=document.querySelector("#quoteType").value;
    let quotes;
    if(selectedType=="study"){
        quotes= typesOfQuotes.study;
    }else if (selectedType=="sports"){
        quotes=typesOfQuotes.sports;
    } else{
        quotes=typesOfQuotes.life;
    };
    document.querySelector("#text").innerHTML="<b>"+quotes[indexQuotes] +"</b>";
    indexQuotes++;
    if(indexQuotes==5){
        indexQuotes=0;
    }
});

