// DAVID PORTFOLIO — site-wide JavaScript

const journalPosts = [
{
id:1,title:"What a power surge taught me about system resilience",category:"technology",categoryLabel:"Technology",date:"August 2026",readTime:"5 min read",
excerpt:"A simple power surge can expose weaknesses you didn't know existed. Here's what a damaged queue management system taught me about resilience.",
image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",featured:true,
content:`<p>Technology is usually invisible when everything is working properly. Users log in, systems respond, printers print and services continue as expected.</p><p>But when something suddenly fails, you quickly discover just how many things depend on that system.</p><h2>The incident</h2><p>A power surge disrupted a queue management system that depended on an amplifier. The surge damaged the motherboard and brought the system to a stop.</p><p>What looked like a relatively small hardware failure immediately became an operational problem.</p><h2>The lesson</h2><p>System resilience isn't simply about buying expensive equipment. It's about understanding failure points, protecting critical components and having a recovery plan when something inevitably goes wrong.</p><blockquote>A system isn't truly reliable because it never fails. It's reliable because it can recover when it does.</blockquote><p>That incident reinforced something I continue to learn in IT: prevention, redundancy and preparation matter just as much as the technology itself.</p>`
},
{
id:2,title:"What the gym is teaching me about discipline",category:"fitness",categoryLabel:"Fitness",date:"August 2026",readTime:"4 min read",
excerpt:"Motivation gets you started. Consistency is what actually changes you.",image:"https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",featured:false,
content:`<p>When I first started taking the gym seriously, I thought progress was mostly about motivation.</p><p>I eventually realised that motivation is unreliable. Some days you have it. Some days you don't.</p><h2>Consistency wins</h2><p>The real difference comes from continuing to show up even when the excitement has disappeared.</p><p>Training has taught me that progress can be almost invisible from one day to the next. But months of consistent effort can completely change the result.</p><blockquote>You don't need to be perfect. You need to keep showing up.</blockquote>`
},
{
id:3,title:"Why I enjoy solving technology problems",category:"technology",categoryLabel:"Technology",date:"July 2026",readTime:"6 min read",
excerpt:"There's something satisfying about taking a broken system and figuring out why it doesn't work.",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",featured:false,
content:`<p>One of the things I enjoy most about IT is troubleshooting. There is a strange satisfaction in looking at something that isn't working and asking: why?</p><h2>Breaking the problem down</h2><p>Most technical problems become easier once you stop looking at them as one giant problem.</p><p>Is it the hardware? The network? The configuration? The application? The user? The environment?</p><p>Once you isolate the variables, the problem becomes much easier to understand.</p><h2>That's the part I enjoy</h2><p>Technology gives you the tools, but problem solving gives you the method.</p>`
},
{
id:4,title:"Giving back is bigger than money",category:"community",categoryLabel:"Community",date:"July 2026",readTime:"5 min read",
excerpt:"Sometimes the most valuable thing you can give somebody is your time, attention or skills.",image:"https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=85",featured:false,
content:`<p>I've come to believe that generosity isn't measured only by how much money someone gives.</p><p>Sometimes you can give your time. Sometimes your skills. Sometimes your network, your attention or simply your presence.</p><h2>Everyone has something to give</h2><p>You don't need to have everything figured out before you can make a difference in somebody else's life.</p><p>Small acts of kindness can have surprisingly large consequences.</p><blockquote>What you have may be exactly what somebody else needs.</blockquote>`
},
{
id:5,title:"Things I'm learning in my twenties",category:"life",categoryLabel:"Life",date:"June 2026",readTime:"7 min read",
excerpt:"Some lessons only make sense after you've lived through them.",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",featured:false,
content:`<p>Your twenties are an interesting period. You're old enough to make your own decisions but young enough to still be figuring out what those decisions mean.</p><h2>You don't have to have it all figured out</h2><p>I've learned that progress doesn't always look like having a perfect plan.</p><p>Sometimes progress is simply learning something, making a mistake, adjusting and trying again.</p><p>The goal isn't to have everything figured out. The goal is to keep becoming better.</p>`
},
{
id:6,title:"Why I started taking fitness seriously",category:"fitness",categoryLabel:"Fitness",date:"June 2026",readTime:"4 min read",
excerpt:"The gym started as a physical goal but quickly became something much bigger.",image:"https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85",featured:false,
content:`<p>I started taking fitness more seriously because I wanted to become stronger and healthier.</p><p>But the longer I trained, the more I realised the gym was teaching me things that had very little to do with muscles.</p><h2>Discipline</h2><p>You learn to keep promises you make to yourself.</p><p>You learn that results take time. You learn to respect the process instead of constantly chasing immediate results.</p><p>Those lessons extend far beyond the gym.</p>`
}
];

// Mobile navigation
const menuBtn=document.getElementById("menuBtn");
const mobileMenu=document.getElementById("mobileMenu");
const mobileClose=document.getElementById("mobileClose");
if(menuBtn&&mobileMenu) menuBtn.addEventListener("click",()=>mobileMenu.classList.add("open"));
if(mobileClose&&mobileMenu) mobileClose.addEventListener("click",()=>mobileMenu.classList.remove("open"));
document.querySelectorAll(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>mobileMenu?.classList.remove("open")));

// Journal
const journalGrid=document.getElementById("journalGrid");
const featuredStory=document.getElementById("featuredStory");
const emptyState=document.getElementById("emptyState");
const searchInput=document.getElementById("searchInput");
const filterButtons=document.querySelectorAll(".filter-btn");
let activeCategory="all";

function displayFeatured(post){
 if(!featuredStory||!post)return;
 featuredStory.innerHTML=`<article class="featured-post"><div class="featured-post-image"><img src="${post.image}" alt="${post.title}"></div><div class="featured-post-content"><p class="eyebrow">FEATURED · ${post.categoryLabel}</p><h2>${post.title}</h2><p class="featured-excerpt">${post.excerpt}</p><div class="post-meta"><span>${post.date}</span><span>·</span><span>${post.readTime}</span></div><a href="post.html?id=${post.id}" class="read-story">READ STORY →</a></div></article>`;
}
function displayPosts(posts){
 if(!journalGrid)return;
 journalGrid.innerHTML="";
 if(!posts.length){if(emptyState)emptyState.style.display="block";return;}
 if(emptyState)emptyState.style.display="none";
 posts.forEach(post=>{
  const article=document.createElement("article");
  article.className="journal-page-card";
  article.innerHTML=`<div class="journal-page-image"><img src="${post.image}" alt="${post.title}" loading="lazy"></div><div class="journal-page-content"><div class="post-meta"><span>${post.categoryLabel}</span><span>·</span><span>${post.date}</span></div><h3>${post.title}</h3><p>${post.excerpt}</p><div class="post-bottom"><span>${post.readTime}</span><a href="post.html?id=${post.id}">READ →</a></div></div>`;
  journalGrid.appendChild(article);
 });
}
function filterPosts(){
 const term=searchInput?.value.toLowerCase().trim()||"";
 const filtered=journalPosts.filter(post=>(activeCategory==="all"||post.category===activeCategory)&&(post.title.toLowerCase().includes(term)||post.excerpt.toLowerCase().includes(term)));
 const featured=journalPosts.find(post=>post.featured);
 if(featuredStory){if(activeCategory==="all"&&!term)displayFeatured(featured);else featuredStory.innerHTML="";}
 displayPosts(filtered);
}
filterButtons.forEach(button=>button.addEventListener("click",()=>{filterButtons.forEach(b=>b.classList.remove("active"));button.classList.add("active");activeCategory=button.dataset.category;filterPosts();}));
if(searchInput)searchInput.addEventListener("input",filterPosts);
if(journalGrid)filterPosts();

// Homepage journal cards
const homePosts=document.getElementById("homePosts");
if(homePosts){
 journalPosts.slice(0,3).forEach(post=>{
  const el=document.createElement("article");el.className="home-post-card";
  el.innerHTML=`<a href="post.html?id=${post.id}"><img src="${post.image}" alt="${post.title}" loading="lazy"><div><p class="post-meta">${post.categoryLabel} · ${post.date}</p><h3>${post.title}</h3><span>READ →</span></div></a>`;
  homePosts.appendChild(el);
 });
}

// Individual post
const postPage=document.getElementById("postPage");
function loadPost(){
 if(!postPage)return;
 const params=new URLSearchParams(window.location.search);
 const postId=Number(params.get("id"));
 const post=journalPosts.find(item=>item.id===postId);
 if(!post){postPage.innerHTML=`<section class="post-not-found"><p class="eyebrow">JOURNAL</p><h1>Story not found.</h1><a href="journal.html" class="dark-button">BACK TO JOURNAL →</a></section>`;return;}
 document.title=`${post.title} — David Odhiambo`;
 postPage.innerHTML=`<article class="single-post"><header class="single-post-header"><a href="journal.html" class="back-journal">← BACK TO JOURNAL</a><p class="eyebrow">${post.categoryLabel}</p><h1>${post.title}</h1><p class="single-post-excerpt">${post.excerpt}</p><div class="single-post-meta"><span>${post.date}</span><span>·</span><span>${post.readTime}</span></div></header><div class="single-post-cover"><img src="${post.image}" alt="${post.title}"></div><div class="single-post-body">${post.content}</div><footer class="single-post-footer"><p class="eyebrow">THANKS FOR READING</p><h2>More stories <em>coming soon.</em></h2><a href="journal.html" class="dark-button">BACK TO JOURNAL →</a></footer></article>`;
}
loadPost();