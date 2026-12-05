// Blog data: all 9 blogs are stored in this array.
const blogs = [
    {
        id: 1,
        image: "/assets/image/blog img 1.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Overweight and depression can affect a person's physical and mental health. Maintaining a healthy lifestyle, eating balanced food, and regular exercise can help improve overall well-being. Professional guidance can also be helpful."
    },
    {
        id: 2,
        image: "/assets/image/blog img 2.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "A healthy lifestyle is important for both physical and mental health. Regular exercise, proper sleep, and balanced nutrition can support a healthier life."
    },
    {
        id: 3,
        image: "/assets/image/blog img 3.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Taking care of your health requires regular physical activity, healthy food choices, and positive daily habits."
    },
    {
        id: 4,
        image: "/assets/image/blog img 4.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Good health habits can improve your quality of life. Make time for exercise, healthy meals, and proper rest."
    },
    {
        id: 5,
        image: "/assets/image/blog img 5.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Mental and physical health are connected. A balanced routine and professional support can help maintain overall wellness."
    },
    {
        id: 6,
        image: "/assets/image/blog img 6.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Small improvements in daily routines can make a positive difference in your health and lifestyle."
    },
    {
        id: 7,
        image: "/assets/image/blog img 7.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Healthy habits, regular checkups, and awareness are important parts of taking care of yourself."
    },
    {
        id: 8,
        image: "/assets/image/blog img 8.png",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "Clinical trials help researchers study medical treatments and understand their safety and effectiveness. They play an important role in developing better healthcare solutions."
    },
    {
        id: 9,
        image: "/assets/image/blog img 9.jpg",
        title: "Having overweight and depression can",
        date: "March 24, 2024",
        description: "This is a great site for everything around the home, and it also has a useful section. You can see the best products.",
        details: "World AIDS Day is observed on 1 December every year. It raises awareness about HIV, supports people living with HIV, and encourages education and prevention."
    }
];

// Create blog cards for Home and Blog pages.
function showBlogs(container, blogData) {
    if (!container) return;

    container.innerHTML = blogData.map((blog) => `
        <div class="md:w-2/7 border border-gray-200 rounded-3xl">
            <div class="relative group overflow-hidden">
                <div class="w-full h-full opacity-0 group-hover:opacity-100 absolute hover:bg-[rgba(0,0,0,0.7)] rounded-t-3xl flex justify-center items-center">
                    <i class="fa-solid fa-link text-white"></i>
                </div>
                <img
                    class="rounded-t-3xl w-full"
                    src="${blog.image}"
                    alt="${blog.title}"
                >
            </div>

            <div class="p-4 bg-white rounded-3xl">
                <h2 class="text-xl p-1 hover:text-[#23527C]">${blog.title}</h2>
                <h4 class="font-bold">${blog.date}</h4>
                <p class="font-sans text-[#766f81] p-1">${blog.description}</p>
                <a
                    href="pages/blog-single.html?id=${blog.id}"
                    class="text-[#5b1ddd] font-medium p-1 hover:text-gray-900 inline-block"
                >Read More</a>
            </div>
        </div>
    `).join("");
}

// Home page: show only the first 3 cards.
const homeBlogs = document.getElementById("homeBlogs");
if (homeBlogs) {
    showBlogs(homeBlogs, blogs.slice(0, 3));
}

const aboutBlogs = document.getElementById("aboutBlogs");
if (aboutBlogs) {
    showBlogs(aboutBlogs, blogs.slice(0, 3));
}

// Blog page: show all 9 cards.
const blogsContainer = document.getElementById("blogsContainer");
if (blogsContainer) {
    showBlogs(blogsContainer, blogs);
}

// Blog single page: show the selected blog using its ID in the URL.
const blogDetails = document.getElementById("blogDetails");
if (blogDetails) {
    const params = new URLSearchParams(window.location.search);
    const blogId = Number(params.get("id"));
    const selectedBlog = blogs.find((blog) => blog.id === blogId);

    if (selectedBlog) {
        blogDetails.innerHTML = `
            <div class="w-full  bg-white p-5 rounded-3xl">
                <img
                    src="${selectedBlog.image}"
                    alt="${selectedBlog.title}"
                    class="w-full rounded-3xl"
                >
                <div class="py-5">
                    <h2 class="font-bold text-[#766f81]">${selectedBlog.date}</h2>
                    <h1 class="text-3xl font-bold py-4">${selectedBlog.title}</h1>
                    <p class="font-sans text-[#766f81] py-2">${selectedBlog.description}</p>
                    <p class="font-sans text-[#766f81] leading-8 py-2">${selectedBlog.details}</p>
                    <a
                        href="/pages/blogs.html"
                        class="inline-block mt-5 text-[#5b1ddd] font-medium hover:text-gray-900"
                    >Back to Blogs</a>
                </div>
            </div>
        `;
    } else {
        blogDetails.innerHTML = `
            <div class="max-w-4xl mx-auto bg-white p-5 rounded-3xl">
                <h1 class="text-2xl font-bold">Blog Not Found!</h1>
                <a href="/pages/blogs.html"
                " class="text-[#5b1ddd] inline-block mt-4">Back to Blogs</a>
            </div>
        `;
    }
}
