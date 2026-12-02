const stories=[
{category:"Technology",date:"Dec 02, 2026",title:"Making room for a slower internet",excerpt:"What we gain when we choose thoughtful tools over endless feeds.",symbol:"↗"},
{category:"Creativity",date:"Nov 28, 2026",title:"The quiet art of starting again",excerpt:"A few gentle ways to find your way back to a creative practice.",symbol:"✳"},
{category:"Lifestyle",date:"Nov 24, 2026",title:"A field guide to noticing more",excerpt:"Small rituals that make an ordinary day feel a little more vivid.",symbol:"☼"},
{category:"Technology",date:"Nov 19, 2026",title:"AI tools, human judgment",excerpt:"Keeping curiosity and care at the centre of an automated world.",symbol:"⌘"},
{category:"Creativity",date:"Nov 14, 2026",title:"Collecting ideas without losing them",excerpt:"Build a personal archive that helps your thoughts grow.",symbol:"✎"},
{category:"Lifestyle",date:"Nov 08, 2026",title:"The case for doing one thing well",excerpt:"A practical reminder that attention is a resource worth protecting.",symbol:"◒"}
];
const slug=title=>title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
const grid=document.querySelector("#story-grid");\nlet activeCategory="All";\nlet searchTerm="";
function renderStories(category="All"){
 const visible=stories.filter(story=>category==="All"||story.category===category);
 grid.innerHTML=visible.map(story=>`<article class="story-card"><div class="story-image" role="img" aria-label="Abstract illustration for ${story.title}"><span class="symbol">${story.symbol}</span></div><div class="story-meta">${story.category} &nbsp;·&nbsp; ${story.date}</div><h3>${story.title}</h3><p>${story.excerpt}</p><a class="read-more" href="story.html?id=${slug(story.title)}">Read story ↗</a></article>`).join("");
}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
 document.querySelector(".filter.active")?.classList.remove("active");button.classList.add("active");activeCategory=button.dataset.category;renderStories();
}));
document.querySelector("#story-search").addEventListener("input",event=>{searchTerm=event.target.value.trim().toLowerCase();renderStories();});\ndocument.querySelector("#subscribe-form").addEventListener("submit",event=>{
 event.preventDefault();document.querySelector("#form-message").textContent="Thanks for your interest! Newsletter signup will be connected when a mailing service is configured.";
});
renderStories();