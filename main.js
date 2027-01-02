// Your code goes here. This file is empty on purpose.
console.log("main.js is connected");

const nameHeading = document.querySelector("#name");
nameHeading.textContent = "Braleb Brutler";

const tagline = document.querySelector(".tagline");
tagline.textContent = "Welcome to my website!";

const year = document.querySelector("#year")
year.textContent = new Date().getFullYear();

const list = document.querySelector(".skill-list");

let selectedTag = "ALL";


const projects = [
    {
        title: "Text Based Game",
        desc: "school project where 3 classmates and I created a text based game using java. We implemented the model view controller design philosophy to reduce coupling and increase cohesion",
        tags: ["Java", "MySQL"],
        url: "https://github.com/Jbatl1/Cobra-Fall2025-Final"
    },
    {
        title: "Portfolio Website",
        desc: "portfolio website that im using to learn the basics of javascript and react",
        tags: ["JavaScript", "HTML", "CSS", "React"],
    }
];

 const filterTags = ["ALL", ...projects.flatMap(project => project.tags)];

function addSkill(skill, stillLearning){
    const item = document.createElement("li");
    item.textContent = skill;
    if (stillLearning) item.classList.add("learning");
    list.append(item);
}


const themeButton = document.querySelector("#theme-toggle");

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark");
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", toggleTheme);

function addToggle(cssTag) {
    const object = document.querySelector(cssTag);
    const button = document.createElement("button");
    button.textContent = "Hide";
    button.addEventListener("click", () => {
        const isHidden = object.classList.toggle("hidden");
        button.textContent = isHidden ? "Show" : "Hide";
    })
    object.before(button);
}

addToggle("#about p");
addToggle(".skill-list");

const skills = [
    {name: "Git", learning: false},
    {name: "React", learning: true},
    {name: "JavaScript", learning: false}
];

skills.forEach((skill) => {
    addSkill(skill.name, skill.learning);
});


function createProjectCard(project){
    const articleElement = document.createElement("article");
    const titleElement = document.createElement("h3");
    const descElement = document.createElement("p");
    const listElement = document.createElement("ul");
    

    const {title, desc, tags, url} = project;

    const listItems = (tags.map((tag) => createListItem(tag)));
    listElement.append(... listItems);  

    articleElement.classList.add("project-card");
    titleElement.textContent = title;
    descElement.textContent = desc;
    
    articleElement.append(titleElement);
    articleElement.append(descElement);
    articleElement.append(listElement);
    
    if(url) {
        const linkElement = document.createElement("a");
        articleElement.append(linkElement);
        linkElement.textContent =  `View ${title}`;
        linkElement.href = url;
    }
    
    return articleElement;

}

function filterByTag(tag) {
    selectedTag = tag;
    console.log(tag);
    render();
}

const divElement = document.querySelector(".filter-list");
const buttons = filterTags.map((tag) => {
    const button = document.createElement("button");
    button.textContent = tag;
    button.addEventListener("click", () => filterByTag(tag));
    return button;
});
divElement.append(...buttons);


const projectList = document.querySelector(".project-list");
function render(){
    const projectsText = document.querySelector(".project-text");
    const cards = selectedTag === "ALL" ? projects.map((project) => createProjectCard(project)) :
        projects.filter((project) => project.tags.includes(selectedTag)).map((project) => createProjectCard(project));
    projectList.replaceChildren(...cards);

    buttons.forEach((button) => {
        const isSelected = button.textContent === selectedTag;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", isSelected);
    });
    projectsText.textContent = `Showing ${cards.length} of ${projects.length} projects`;
}
render();

function createListItem(tagName) {
    const listItem = document.createElement("li");
    listItem.textContent = tagName;
    return listItem;
}