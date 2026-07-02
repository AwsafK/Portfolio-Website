Update and refine my portfolio website with a modern, premium, recruiter-focused design. The goal is to improve usability, visual consistency, accessibility, and motion design while maintaining a professional software engineer / data science portfolio aesthetic.



Design System

Color Palette



Use a single accent color throughout the entire website. Do NOT mix multiple primary accent colors.



Use this violet palette consistently throughout the entire website:



Primary Scale:



50: #FBF5FF

100: #F4E7FF

200: #EBD4FF

300: #DDB2FF

400: #C881FF

500: #B451FB

600: #A02EEF

700: #871DCD

800: #751EAB

900: #60198A

950: #420566

Color Usage



Background:



Primary Background: #0B0B12

Secondary Surface: #141420

Card Background: #1A1A28



Primary Accent:



Main Accent: #B451FB (500)

Hover Accent: #A02EEF (600)

Active Accent: #871DCD (700)



Borders:



Default Border: rgba(180,81,251,0.15)

Hover Border: rgba(180,81,251,0.35)



Text:



Primary Text: #FFFFFF

Secondary Text: #C9C9D3

Muted Text: #9B9BB0



Highlights:



Glow Effect: rgba(180,81,251,0.25)

Timeline Accent: #B451FB

Badge Background: rgba(180,81,251,0.12)

Glassmorphism Style



Navbar:



Background: rgba(11,11,18,0.75)

Backdrop Blur: 16px

Border: 1px solid rgba(180,81,251,0.15)



Cards:



Background: rgba(26,26,40,0.75)

Border: 1px solid rgba(180,81,251,0.12)

Hover Border: rgba(180,81,251,0.35)

Buttons



Primary Button:



Background: #B451FB

Hover: #A02EEF

Text: White

Soft glow on hover



Secondary Button:



Transparent background

Border: #B451FB

Text: #DDB2FF

Hover background: rgba(180,81,251,0.10)

Icons



Use ONLY violet shades from the palette.



Examples:



Default: #C881FF

Hover: #B451FB

Active: #A02EEF



Do not use cyan, blue, teal, green, or mixed accent colors anywhere in the interface.



Profile Image



Add:



3px border using #B451FB

Outer glow using rgba(180,81,251,0.25)

Subtle radial gradient behind profile image

Project Cards



Hover Effects:



Lift slightly

Border changes to #B451FB

Soft violet shadow

Scale to 1.03

Timeline



Timeline Line:



#751EAB



Timeline Nodes:



#B451FB



Year Labels:



#DDB2FF

Overall Style Direction



Visual inspiration:



Linear

Vercel

Clerk

Raycast

modern AI startup websites



Keywords:

Premium, minimal, dark-mode-first, elegant, sophisticated, recruiter-focused, high-performance, modern developer portfolio.

Apply this palette consistently across:



Buttons

Icons

Links

Borders

Timeline highlights

Project cards

Badges

Hover states



Remove all conflicting accent colors.



Navigation

Sticky Navbar



Implement a sticky navigation bar that remains visible while scrolling.



Requirements:



Smooth blur/glassmorphism background

Active section highlighting

Smooth scrolling to sections

Navbar links:

Home

About

Experience

Projects

Skills

Education

Contact



Desktop:



Horizontal navigation



Mobile:



Hamburger menu with slide-down animation

Hero Section

Call-To-Action Buttons



Add two prominent CTA buttons:



Primary:



"View Projects"



Secondary:



"Download Resume"



Buttons should:



Have strong hover states

Use accent color consistently

Include subtle icons

Profile Photo



Increase profile image size by approximately 25–35%.



Add:



Subtle accent-colored border ring

Soft glow effect

Slight hover interaction



Keep the design professional and not overly flashy.



Hero Background



Reduce background animation intensity.



Requirements:



Slower motion

Less visual noise

Preserve depth and modern feel

Improve readability of text

About / Skills Section

Replace Skill Percentage Bars



Remove all percentage progress bars.



Replace with:



Technology badges

Skill chips

Category tags



Example categories:



Languages

Frameworks

Cloud

Data Engineering

Machine Learning

Visualization



Optionally allow badges to link to related projects.



Benefits:



More credible

More modern

Easier to maintain

Experience Section

Timeline Improvements



Enhance experience timeline.



Requirements:



Add visible year markers

Clear date labels

Better spacing between entries

Accent-colored timeline indicators



Example:

2024

• Software Engineer — Company



2023

• Data Science Intern — Company



Education Entry



Add Education as a timeline item.



Include:



Degree

University

Graduation date

Relevant coursework (optional)

Honors (optional)



Use same timeline styling as experience section.



Projects Section

Project Cards



Improve visual hierarchy.



Requirements:



More prominent GitHub button

More prominent Live Demo button

Distinct action area at bottom of card

Clear hover states



Icons:



Use a single unified icon color palette

Match chosen accent color

Remove mixed icon colors



Project card structure:



Project image

Title

Description

Tech stack badges

GitHub button

Demo button

Contact Section

Privacy Improvement



Remove publicly visible phone number entirely.



Replace with:



Contact form

Email

LinkedIn

GitHub

Add LinkedIn



Add LinkedIn profile link alongside:



GitHub

Email



Use consistent icon styling.



Motion Design



Use Framer Motion throughout the site.



Implement:



use framer motion with:



staggerChildren on section entry (0.1s delay between items)

fadeInUp animation on all cards and text blocks

whileHover scale(1.03) on project cards

useInView trigger so animations fire on scroll

AnimatePresence for page transitions

spring physics on navbar (stiffness: 100, damping: 20)

parallax effect on hero background using useScroll + useTransform



Animation principles:



Smooth

Professional

Performance-friendly

Not distracting



Avoid excessive motion.



Accessibility & UX



Improve accessibility by:



Minimum WCAG AA contrast

Visible keyboard focus states

Accessible button labels

Reduced motion compatibility

Mobile-first responsiveness

Touch-friendly interactive elements

Final Goal



Create a polished, modern portfolio that feels comparable to high-end developer portfolios in 2026:



Clean

Professional

Minimal

Recruiter-friendly

Fast

Consistent

Premium quality



Focus on strong visual hierarchy, unified branding, smooth motion, and clear calls to action.