import { useState, type FormEvent, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, ArrowUp, Bot, ChartNoAxesCombined, Code2, Github, Globe, GraduationCap, Linkedin, Mail, Menu, Phone, Server, ShoppingCart, Workflow, X, Zap } from "lucide-react";
import "./portfolio-v3.css";
import OptionalAnalytics from "../OptionalAnalytics";

const nav = [["Home","hero"],["About","about"],["Skills","skills"],["Projects","projects"],["Education","education"]];
const skills = [
  {icon: Globe, title:"Web Development", desc:"Responsive websites, content management, custom layouts and integrations using WordPress and Shopify."},
  {icon: ShoppingCart, title:"E-commerce", desc:"Shopify and WooCommerce: storefronts, themes, products, collections, apps and payment integrations."},
  {icon: Workflow, title:"Automation", desc:"Business workflow automation, CRM, WhatsApp, email, forms, Google Sheets and n8n integrations."},
  {icon: Zap, title:"Performance", desc:"Core Web Vitals, caching and speed optimization."},
  {icon: ChartNoAxesCombined, title:"SEO & Analytics", desc:"On-page SEO, GA4, GTM and Search Console."},
  {icon: Server, title:"Hosting & Security", desc:"Cloudflare, cPanel, DNS, SSL and maintenance."}
];
const technologies=["WordPress","Elementor","WooCommerce","Shopify","n8n","GitHub","Cloudflare","JavaScript","Vercel","MySQL","HTML & CSS","ACF","Google Analytics"];
const projects: Array<{icon:typeof Globe;title:string;category:string;desc:string;tags:string[];live?:string;github?:string}> = [
  {icon:Globe,title:"Business Website Development",category:"Professional",desc:"Responsive, user-friendly business websites with customized layouts, intuitive navigation, content management, SEO and performance optimization.",tags:["CMS","Responsive Design","SEO"]},
  {icon:Code2,title:"Landing Page Development",category:"Professional",desc:"Conversion-focused landing pages with responsive layouts, custom forms, popups, lead capture integrations and clear calls to action.",tags:["Responsive Design","Lead Capture","UI/UX"]},
  {icon:ShoppingCart,title:"E-commerce Website Development",category:"Professional",desc:"Supported responsive online storefront development, product management, payment gateway integration and purchasing workflows.",tags:["Storefronts","Product Management","Payments"]},
  {icon:Workflow,title:"Doot",category:"Automation",desc:"Multi-user WhatsApp scheduling workspace with account-specific contacts, drafts, recurring schedules and optional calendar subscriptions.",tags:["Cloudflare Workers","D1","Durable Objects"],live:"https://doot.akshirsagar08.workers.dev/"},
  {icon:Bot,title:"WhatsApp Scheduler",category:"Automation",desc:"Single-user messaging dashboard with scheduling, recipient management and delivery history.",tags:["Node.js","Baileys","GitHub Actions","Vercel"],live:"https://wa-scheduler-dashboard.vercel.app/"},
  {icon:Workflow,title:"LeadForge",category:"Pre-alpha",desc:"Python lead generation prototype for business prospecting, lead discovery and data collection.",tags:["Python","Lead Generation"],github:"https://github.com/RahulObito/lead_generation_project"},
  {icon:Globe,title:"InterioWala",category:"Web App",desc:"Interior design template application with favorites, user profiles and responsive layouts.",tags:["React","TypeScript","Supabase"],github:"https://github.com/RahulObito/InterioWala"},
  {icon:Code2,title:"Deepfake Audio Detection",category:"Machine Learning",desc:"Flask prototype that classifies genuine and manipulated WAV audio using MFCC features and a linear SVM.",tags:["Python","Flask","MFCC","SVM"],github:"https://github.com/RahulObito/Deepfake-Audio-Detection"},
  {icon:Code2,title:"Air Canvas",category:"Academic",desc:"Contactless virtual drawing using webcam-based hand tracking and gesture recognition.",tags:["Python","OpenCV","MediaPipe"]}
];
const contacts=[
  {icon:Mail, label:"Email me", value:"akshirsagar08@gmail.com", href:"mailto:akshirsagar08@gmail.com"},
  {icon:Phone, label:"Call me", value:"+91 7058223778", href:"tel:+917058223778"},
  {icon:Linkedin, label:"Connect with me", value:"LinkedIn", href:"https://www.linkedin.com/in/rahul-kshirsagar03"},
  {icon:Github, label:"Explore my code", value:"GitHub", href:"https://github.com/RahulObito"}
];

export default function Index(){
  const [menu,setMenu]=useState(false);
  const [paused,setPaused]=useState(false);
  const [status,setStatus]=useState("");
  const [sending,setSending]=useState(false);
  const [sent,setSent]=useState(false);
  const accessKey=String(import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "").trim();
  const move=(e:PointerEvent<HTMLElement>)=>{
    if(e.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const r=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px",((e.clientX-r.left)/r.width*100)+"%");
    e.currentTarget.style.setProperty("--py",((e.clientY-r.top)/r.height*100)+"%");
  };
  const submit=async(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(sending)return;
    const form=e.currentTarget;
    const f=new FormData(form);
    const name=String(f.get("name")||"").trim(), email=String(f.get("email")||"").trim(), message=String(f.get("message")||"").trim(), subject=String(f.get("subject")||"").trim();
    setSent(false);
    if(!name||!email||!message){setStatus("Please enter your name, email and message.");return;}
    if(!accessKey){
      const body="Name: "+name+"\nEmail: "+email+"\n\n"+message;
      window.location.href="mailto:akshirsagar08@gmail.com?subject="+encodeURIComponent(subject||"Portfolio enquiry from "+name)+"&body="+encodeURIComponent(body);
      setStatus("Please send the prepared message from your email app. Nothing has been sent automatically.");
      return;
    }
    if(f.get("botcheck")){setStatus("Unable to submit the form.");return;}
    setSending(true);setStatus("Sending your message...");
    try{
      const res=await fetch("https://api.web3forms.com/submit",{
        method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({access_key:accessKey,name,email,subject:subject||"Portfolio enquiry from "+name,message,from_name:"Rahul Portfolio"})
      });
      const result=await res.json();
      if(!res.ok||result.success!==true)throw new Error("Submission rejected");
      window.dispatchEvent(new Event("portfolio-contact-success"));
      setSent(true);setStatus("Message sent successfully! Thank you for reaching out.");
      form.reset();
    }catch{
      setStatus("Your message could not be sent. Please try again or use the email link.");
    }finally{setSending(false);}
  };
  return <div className="rk-site">
    <a className="rk-skip" href="#content">Skip to content</a>
    <header className="rk-header"><div className="rk-nav rk-wrap">
      <a className="rk-logo" href="#hero" aria-label="Rahul Kshirsagar home">RK<span>.</span></a>
      <nav id="rk-main-nav" aria-label="Main navigation" className={"rk-links"+(menu?" is-open":"")}>{nav.map(([label,id])=><a href={"#"+id} key={id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <div className="rk-nav-actions"><a className="rk-contact-link" href="#contact" onClick={()=>setMenu(false)}>Get in touch <ArrowUpRight size={15}/></a><button className="rk-mobile" type="button" aria-label={menu?"Close menu":"Open menu"} aria-expanded={menu} aria-controls="rk-main-nav" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div>
    </div></header>
    <main id="content" tabIndex={-1}>
      <section className="rk-hero" id="hero" onPointerMove={move} onPointerLeave={e=>{e.currentTarget.style.removeProperty("--px");e.currentTarget.style.removeProperty("--py");}}>
        <div className="rk-mesh" aria-hidden="true"/><div className="rk-orb" aria-hidden="true"/><div className="rk-spot" aria-hidden="true"/>
        <div className="rk-float f1" aria-hidden="true"><span className="rk-wp">W</span></div><div className="rk-float f2" aria-hidden="true"><Code2/></div><div className="rk-float f3" aria-hidden="true"><ChartNoAxesCombined/></div><div className="rk-float f4" aria-hidden="true"><Bot/></div>
        <div className="rk-intro"><div className="rk-tag"><i/> WEB DEVELOPER (WORDPRESS &amp; SHOPIFY) <span className="rk-tag-sep" aria-hidden="true">|</span> AUTOMATION SPECIALIST</div><h1>Hi, I'm Rahul.<br/><span className="rk-grad">I Build. Optimize.<br/>Automate.</span></h1>
          <p>I build responsive websites and e-commerce experiences, and automate business workflows to simplify everyday operations.</p>
          <div className="rk-buttons"><a className="rk-btn primary" href="#projects">Explore My Projects <ArrowUpRight size={17}/></a><a className="rk-btn secondary" href="#experience">My Experience <ArrowDown size={16}/></a></div>
          <div className="rk-social"><a href="https://github.com/RahulObito" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={12}/></a><a href="https://www.linkedin.com/in/rahul-kshirsagar03" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={12}/></a></div>
        </div>
      </section>
      <div className="rk-stats"><div className="rk-wrap rk-stat-grid"><div><strong>1 Year</strong><span>Professional Experience</span></div><div><strong>WordPress &amp; Shopify</strong><span>Core Web Specializations</span></div><div><strong>B.Tech</strong><span>Computer Science</span></div></div></div>
      <section className="rk-wrap rk-section rk-about" id="about"><div><p className="rk-eyebrow">01 / ABOUT ME</p><h2>More than just<br/><span className="rk-grad">a website developer.</span></h2><p className="rk-copy">I'm a Computer Science and Engineering graduate with one year of professional experience in web development and automation at DigitalNil. I specialize in WordPress and Shopify, responsive websites, e-commerce, content management, SEO and performance optimization. I also develop business workflow automation and system integrations, with experience in cloud deployment.</p></div>
        <div className="rk-terminal"><div className="rk-terminal-bar"><i/><i/><i/><span>developer.js</span></div><pre><span className="rk-keyword">const</span>{' developer = {\n  name: '}<span className="rk-string">"Rahul Kshirsagar"</span>{',\n  role: "Web Developer & Automation Specialist",\n  focus: [\n    "WordPress & Shopify",\n    "Web Development & SEO",\n    "Business Automation"\n  ],\n  learning: '}<span className="rk-string">true</span>{'\n};'}<span className="rk-cursor"> ▌</span></pre></div>
      </section>
      <section className="rk-wrap rk-section rk-expertise" id="skills"><p className="rk-eyebrow">02 / EXPERTISE</p><h2>What I <span className="rk-grad">bring to the table.</span></h2><p className="rk-copy">Building smarter websites and efficient digital systems.</p><div className="rk-tiles">{skills.map(({icon:Icon,title,desc})=><article className="rk-tile" key={title}><Icon size={31} strokeWidth={1.6}/><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <div className="rk-stack"><div className="rk-stack-head"><span>MY TECHNOLOGY STACK</span><button type="button" onClick={()=>setPaused(!paused)}>{paused?"Play":"Pause"} animation</button></div><div className={"rk-marquee"+(paused?" paused":"")}>{[0,1].map(i=><div className="rk-group" key={i} aria-hidden={i===1}>{technologies.map(t=><span key={t}>{t}</span>)}</div>)}</div></div>
      <section className="rk-wrap rk-section" id="experience"><p className="rk-eyebrow">03 / EXPERIENCE</p><h2>My professional <span className="rk-grad">journey.</span></h2><div className="rk-timeline"><article><span>DEC 2025 — PRESENT</span><h3>Web Developer &amp; Automation Specialist · DigitalNil</h3><p>Develop responsive business websites and landing pages, customize layouts and content structures, and support online store development. Develop workflow automation solutions and integrate digital tools for lead generation, customer communication and data management. Manage hosting, deployment, SEO, performance, analytics and website maintenance.</p></article><article><span>2023 — 2024</span><h3>Media &amp; Design Head · RNXG</h3><p>Creative leadership, team coordination, branding and design management.</p></article></div></section>
      <section className="rk-wrap rk-section rk-projects" id="projects" aria-labelledby="rk-projects-title">
        <p className="rk-eyebrow">04 / SELECTED PROJECTS</p>
        <h2 id="rk-projects-title">Turning ideas into<br/><span className="rk-grad">real-world solutions.</span></h2>
        <p className="rk-copy">A collection of my professional, personal and academic projects across web development, automation and technology.</p>
        <div className="rk-project-grid">{projects.map(({icon:Icon,title,category,desc,tags,live,github})=><article className="rk-tile rk-project-card" key={title}>
          <div className="rk-project-top"><div className="rk-symbol"><Icon size={23} strokeWidth={1.6}/></div><span>{category}</span></div>
          <h3>{title}</h3><p>{desc}</p>
          <div className="rk-project-tags">{tags.map(tag=><span key={tag}>{tag}</span>)}</div>
          <div className="rk-project-links">{live&&<a href={live} target="_blank" rel="noopener noreferrer"><Globe size={16}/> Live Project <ArrowUpRight size={13}/></a>}{github&&<a href={github} target="_blank" rel="noopener noreferrer"><Github size={16}/> View GitHub <ArrowUpRight size={13}/></a>}{!live&&!github&&<small>{category==="Professional"?"Professional client work":"Computer vision project"}</small>}</div>
        </article>)}</div>
        <a className="rk-btn secondary rk-project-more" href="https://github.com/RahulObito" target="_blank" rel="noopener noreferrer"><Github size={17}/> Explore more on GitHub <ArrowUpRight size={15}/></a>
      </section>
      <section className="rk-wrap rk-section rk-education" id="education"><p className="rk-eyebrow">05 / EDUCATION</p><h2>Academic <span className="rk-grad">background.</span></h2><article className="rk-edu-card"><div className="rk-symbol"><GraduationCap size={29}/></div><div><span>2022 — 2026 · COMPLETED</span><h3>B.Tech in Computer Science &amp; Engineering</h3><p>Shri Guru Gobind Singhji Institute of Engineering and Technology, Nanded.</p></div></article></section>
      <section className="rk-wrap rk-section rk-achievements" aria-labelledby="rk-achievements-title"><p className="rk-eyebrow">CAREER HIGHLIGHTS</p><h2 id="rk-achievements-title">Experience in <span className="rk-grad">action.</span></h2><div className="rk-tiles"><article className="rk-tile"><Globe size={28}/><h3>Web &amp; e-commerce development</h3><p>Built responsive business websites, conversion-focused landing pages and reusable layouts; supported online storefront development.</p></article><article className="rk-tile"><Workflow size={28}/><h3>Workflow automation</h3><p>Developed business workflow automation at DigitalNil to streamline operations, along with messaging automation and cloud-based personal projects.</p></article><article className="rk-tile"><GraduationCap size={28}/><h3>Engineering graduate</h3><p>Completed B.Tech in Computer Science and Engineering and previously led media and design at RNXG.</p></article></div></section><section className="rk-contact" id="contact"><div className="rk-wrap rk-section"><p className="rk-eyebrow">06 / GET IN TOUCH</p><h2>Let's build something<br/><span className="rk-grad">meaningful together.</span></h2><p className="rk-copy">Have a project, job opportunity or an idea? I'd love to hear from you.</p><div className="rk-contact-grid"><div><div className="rk-available"><i/> Open to opportunities</div>{contacts.map(({icon:Icon,label,value,href})=><a key={label} className="rk-method" href={href} target={href.startsWith("https:")?"_blank":undefined} rel={href.startsWith("https:")?"noreferrer":undefined}><div className="rk-symbol"><Icon size={21}/></div><div><small>{label}</small><span>{value}</span></div>{href.startsWith("https:")&&<ArrowUpRight className="rk-external" size={16}/>}</a>)}</div><form data-clarity-mask="true" className="rk-form" onSubmit={submit} aria-busy={sending}><input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" style={{display:"none"}}/><label htmlFor="rk-name">Your name</label><input id="rk-name" name="name" required autoComplete="name" maxLength={100} placeholder="John Doe"/><label htmlFor="rk-email">Email address</label><input id="rk-email" name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com"/><label htmlFor="rk-subject">Subject</label><input id="rk-subject" name="subject" maxLength={150} placeholder="Job opportunity / Project"/><label htmlFor="rk-message">Your message</label><textarea id="rk-message" name="message" required maxLength={2000} placeholder="Tell me what you have in mind..."/><button type="submit" className="rk-btn primary" disabled={sending} style={{opacity:sending?.65:1}}>{sending?"Sending...":accessKey?"Send Message":"Open email app"} <ArrowUpRight size={16}/></button><p className="rk-form-note">{accessKey?"Your message is sent to my inbox using Web3Forms.":"The form prepares your message in your email app. You send it from there."}</p><p role="status" aria-live="polite" className="rk-form-note" style={{color:sent?"#86efac":undefined}}>{status}</p></form></div></div></section>
    </main>
    <footer className="rk-footer"><div className="rk-wrap"><span>© {new Date().getFullYear()} Rahul Kshirsagar</span><span>Build. Optimize. Automate. <a href="#hero" aria-label="Back to top"><ArrowUp size={16}/></a></span></div><OptionalAnalytics /></footer>
  </div>;
}
