// Projects data.
// Note: Here we are getting data from a js file, but in a different project I'll be fetching these projects from some srt of APIs.

// const projects = [
// 	{
// 		id: 1,
// 		title: 'Google Health Platform',
// 		category: 'Web Application',
// 		img: require('@/assets/images/web-project-2.jpg'),
// 	},
// 	{
// 		id: 2,
// 		title: 'Phoenix Digital Agency',
// 		category: 'Mobile Application',
// 		img: require('@/assets/images/mobile-project-2.jpg'),
// 	},
// 	{
// 		id: 3,
// 		title: 'Project Management UI',
// 		category: 'UI/UX Design',
// 		img: require('@/assets/images/ui-project-1.jpg'),
// 	},
// 	{
// 		id: 4,
// 		title: 'Cloud Storage Platform',
// 		category: 'UI/UX Design',
// 		img: require('@/assets/images/ui-project-2.jpg'),
// 	},
// 	{
// 		id: 5,
// 		title: 'React Social App',
// 		category: 'Mobile Application',
// 		img: require('@/assets/images/mobile-project-1.jpg'),
// 	},
// 	{
// 		id: 6,
// 		title: 'Apple Design System',
// 		category: 'Web Application',
// 		img: require('@/assets/images/web-project-1.jpg'),
// 	},
// ];

// export default projects;


export default [
  {
    title: "Real-Time Chat Website",
    description:
      "A real-time chat application with instant messaging, group chats, friend requests, live notifications, and social features.",
	img: require('@/assets/images/job-portal.png'),
    tech: ["Vue.js", "Node.js", "Express", "MongoDB", "Socket.IO"],
    projectLink: "",
    repoLink: "",
  },
  {
    title: "Job Portal System",
    description:
      "A full-featured job portal enabling recruiters to post jobs and candidates to apply with resume uploads and tracking.",
    // imageUrl: "/images/job-portal.png",
	img: require('@/assets/images/job-portal.png'),
    tech: ["Odoo", "OWL.js", "Python", "PostgreSQL"],
    projectLink: "",
    repoLink: "",
  },
  {
    title: "Food Delivery Website",
    description:
      "A food delivery platform with cart, checkout, admin panel, online payment integration, and real-time order tracking.",
    // imageUrl: "/images/food-delivery.png",
	img: require('@/assets/images/job-portal.png'),
    tech: ["React.js", "Node.js", "Express", "MongoDB"],
    projectLink: "",
    repoLink: "",
  },
];
