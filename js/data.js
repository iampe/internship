// ============================================
// Course Data with Pricing Information
// ============================================

const coursesData = [
    
    {
        id: 1,
        name: "AI and ML Internship",
        slug: "AI and ML-mastery",
        image: "./images/AIML.png",
        bannerImage: "../images/AIML_126.png",
        originalPrice: 4999,
        discountedPrice: 2499,
        discountPercent: 50,
        qrCode: "../images/defaultqr.png",
        registrationLink: "https://forms.gle/uqguQ2jgwkNoKYy46", 
        syllabus: {
           "AI & ML Internship": [
                    "Understand Artificial Intelligence and Machine Learning concepts with practical implementation and real-world applications.",
                                    ],
                
                "Features -":[
                "AI Fundamentals",
                "Machine Learning Projects",
                "Practical Implementation",
                "Career Guidance",
                "Doubt Support",
                "Company Verified Certificate",

                ],

                "Technologies -":[
                    "Python Basics",
                    "Machine Learning Concepts",
                    "AI Applications",
                    "Model Training ",
                ],

          
               "Frequently Asked Questions":[] ,

                "1. Is this internship online?" : ["Yes, the internship will be conducted completely online through live interactive sessions."],
                "2. Will I get a certificate?" : ["Yes, students will receive a Company Verified Certificate after successful completion of the internship."],
                "3. Who can apply for this internship?" :["B.Tech, BCA, MCA, Diploma, and students from any branch or year can apply."],
                "4. Will projects be included?": ["Yes, students will work on practical hands-on projects during the internship."],
                "5. Will source code be provided?": ["Yes, complete source code and project support will be provided."],
                "6. Is interview preparation included?": ["Yes, students will receive interview guidance and career support."],
                "7. What is the duration of the internship?": ["The internship duration is 4 weeks."],
                "8. How can I register?": ["You can register directly through the internship registration form available on this page."],
                "9. When will the internship start?" :["Internship batches will start from the first week of June 2026."]

           }
        },
   
    {
        id: 2,
        name: "Data Science Internship",
        slug: "Data Science-mastery",
        image: "./images/DS.png",
        bannerImage: "../images/DS_126.png",
        originalPrice: 4999,
        discountedPrice: 2499,
        discountPercent: 50,
        qrCode: "../images/defaultqr.png",
        registrationLink: "https://forms.gle/WkYcyuf2WjToc39w5", 
        syllabus: {


                           "Data Science Internship": [
                    "Learn data analysis, visualization, and data-driven problem solving with practical projects and industry-focused learning.",
                                    ],
                
                "Features -":[
                "Data Analysis Projects",
                "Practical Learning",
                "Source Code Included",
                "Internship Report Support",
                "Interview Preparation",
                "Company Verified Certificate",

                ],

                "Technologies -":[
                    "Data Analysis",
                    "Data Visualization",
                    "Python for Data Science",
                    "Real Dataset Practice",
                ],


               "Frequently Asked Questions":[] ,

                "1. Is this internship online?" : ["Yes, the internship will be conducted completely online through live interactive sessions."],
                "2. Will I get a certificate?" : ["Yes, students will receive a Company Verified Certificate after successful completion of the internship."],
                "3. Who can apply for this internship?" :["B.Tech, BCA, MCA, Diploma, and students from any branch or year can apply."],
                "4. Will projects be included?": ["Yes, students will work on practical hands-on projects during the internship."],
                "5. Will source code be provided?": ["Yes, complete source code and project support will be provided."],
                "6. Is interview preparation included?": ["Yes, students will receive interview guidance and career support."],
                "7. What is the duration of the internship?": ["The internship duration is 4 weeks."],
                "8. How can I register?": ["You can register directly through the internship registration form available on this page."],
                "9. When will the internship start?" :["Internship batches will start from the first week of June 2026."]

           }

        },

        {
        
        id: 3,
        name: "Frontend Web Devlopment Internship",
        slug: "Web Devlopment-mastery",
        image: "./images/WD.png",
        bannerImage: "../images/WD_126.png",
        originalPrice: 4999,
        discountedPrice: 2499,
        discountPercent: 50,
        qrCode: "../images/defaultqr.png",
        registrationLink: "https://forms.gle/YisFQZWNPnE3ZKs3A", 
        syllabus: {

           "Web Development Internship -": [
                    "Learn modern web development and build responsive real-world websites using frontend and backend technologies.",
                  
                ],

                "Features - ":[
                "Live Online Classes",
                "Hands-on Projects",
                "Source Code Access",
                "Internship Report Support",
                "Interview Preparation",
                "Company Verified Certificate",

                ],

                "Technologies-" :
                [
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Responsive Design",
                    "Frontend Development",

                ],

                "Frequently Asked Questions":[] ,

                "1. Is this internship online?" : ["Yes, the internship will be conducted completely online through live interactive sessions."],
                "2. Will I get a certificate?" : ["Yes, students will receive a Company Verified Certificate after successful completion of the internship."],
                "3. Who can apply for this internship?" :["B.Tech, BCA, MCA, Diploma, and students from any branch or year can apply."],
                "4. Will projects be included?": ["Yes, students will work on practical hands-on projects during the internship."],
                "5. Will source code be provided?": ["Yes, complete source code and project support will be provided."],
                "6. Is interview preparation included?": ["Yes, students will receive interview guidance and career support."],
                "7. What is the duration of the internship?": ["The internship duration is 4 weeks."],
                "8. How can I register?": ["You can register directly through the internship registration form available on this page."],
                "9. When will the internship start?" :["Internship batches will start from the first week of June 2026."]

           }
        }

];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = coursesData;
}
