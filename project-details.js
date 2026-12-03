const projects = [
  {
    id: "car-price-predictor",
    title: "Car Price Prediction Web Application",
    description: "Estimate used-car selling prices from vehicle specifications using a trained Linear Regression model.",
    technologies: ["Python", "Flask", "Scikit-learn", "Linear Regression", "Pandas", "NumPy", "HTML5", "CSS3"],
    caseStudy: [
      {
        eyebrow: "01 / OVERVIEW",
        title: "Project overview",
        text: "A machine learning-based web application that estimates used-car selling prices from vehicle specifications. Users enter vehicle details and receive an estimated price from a trained Linear Regression model."
      },
      {
        eyebrow: "02 / PROBLEM",
        title: "Problem statement",
        text: "Estimating a used car’s market value can be challenging because price depends on factors such as manufacturer, model, manufacturing year, fuel type, and kilometers driven. This application provides a data-driven approach to simplify price estimation."
      },
      {
        eyebrow: "03 / FEATURES",
        title: "Key features",
        items: [
          "Car manufacturer and model selection",
          "Manufacturing year and fuel type inputs",
          "Kilometers-driven input",
          "Machine learning-based price prediction",
          "User-friendly web interface with predictions served through Flask"
        ]
      },
      {
        eyebrow: "04 / STACK",
        title: "Technologies used",
        text: "Python, Flask, Scikit-learn, Linear Regression, Pandas, NumPy, HTML5, and CSS3."
      },
      {
        eyebrow: "05 / DATA",
        title: "Prediction inputs",
        text: "The model uses car manufacturer, model, manufacturing year, fuel type, and kilometers driven as vehicle specifications. The dataset source and size were not provided."
      },
      {
        eyebrow: "06 / APPROACH",
        title: "Machine learning approach",
        items: [
          "Collected and prepared car-related data for model development",
          "Processed vehicle specifications into model input features",
          "Trained a Linear Regression model to learn relationships between car features and selling prices",
          "Integrated the trained model into a Flask web application",
          "Generated estimated prices from user-provided vehicle details"
        ]
      },
      {
        eyebrow: "07 / OUTCOME",
        title: "Application outcome",
        text: "The Flask application connects an interactive vehicle-details form with the trained model to return estimated car prices. No model performance metrics were provided."
      },
      {
        eyebrow: "08 / CONTRIBUTIONS",
        title: "My contributions",
        items: [
          "Designed and developed a Linear Regression model for used-car price prediction",
          "Built a Flask-based web application to integrate the model and provide an interactive prediction interface"
        ]
      },
      {
        eyebrow: "09 / SKILLS",
        title: "Skills gained",
        text: "Python programming, machine learning and regression, data preprocessing, Flask web development, model integration, data analysis, and problem-solving."
      },
    ]
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction Web Application",
    description: "Estimate residential property prices from property characteristics using a trained regression model.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Regression", "HTML5", "CSS3"],
    caseStudy: [
      {
        eyebrow: "01 / OVERVIEW",
        title: "Project overview",
        text: "A machine learning-based application that predicts an estimated house price from property characteristics. The trained model analyzes property-related features and generates a price estimate."
      },
      {
        eyebrow: "02 / PROBLEM",
        title: "Problem statement",
        text: "Estimating a residential property's market value can be challenging because prices depend on factors such as location, property size, bedrooms, bathrooms, and other features. This project uses a data-driven machine learning approach to simplify the estimation process."
      },
      {
        eyebrow: "03 / FEATURES",
        title: "Key features",
        items: [
          "Accepts property-related information from users",
          "Analyzes house characteristics, including location, size, bedrooms, and bathrooms",
          "Predicts estimated prices using a trained machine learning model",
          "Provides an interface for entering property details",
          "Generates estimates from user-provided information"
        ]
      },
      {
        eyebrow: "04 / STACK",
        title: "Technologies used",
        text: "Python, Scikit-learn, Pandas, NumPy, HTML5, and CSS3."
      },
      {
        eyebrow: "05 / DATA",
        title: "Housing data and features",
        text: "The project uses housing-related data and property characteristics such as location, size, number of bedrooms, and bathrooms. The dataset source, size, and complete feature list were not provided."
      },
      {
        eyebrow: "06 / APPROACH",
        title: "Machine learning approach",
        items: [
          "Collected and explored housing-related data to understand factors affecting property prices",
          "Preprocessed the data and prepared relevant features for training",
          "Trained a regression model to learn relationships between property characteristics and house prices",
          "Evaluated model predictions against actual property prices",
          "Used the trained model to estimate prices from input features"
        ]
      },
      {
        eyebrow: "07 / OUTCOME",
        title: "Application outcome",
        text: "A regression-based system that generates estimated residential property prices from user-provided features. Specific evaluation results and performance metrics were not provided."
      },
      {
        eyebrow: "08 / CONTRIBUTIONS",
        title: "My contributions",
        items: [
          "Prepared and processed housing data for machine learning model development",
          "Developed and implemented a regression-based system to estimate residential property prices"
        ]
      },
      {
        eyebrow: "09 / SKILLS",
        title: "Skills gained",
        text: "Python programming, machine learning and regression, data preprocessing, exploratory data analysis, Pandas and NumPy, model training and evaluation, problem-solving, and data analysis."
      },
    ]
  },
  {
    id: "document-classifier",
    title: "Document Classification Web Application",
    description: "Automatically classify uploaded documents into predefined categories using machine learning.",
    technologies: ["Python", "Flask", "Scikit-learn", "Joblib", "HTML5", "CSS3"],
    caseStudy: [
      {
        eyebrow: "01 / OVERVIEW",
        title: "Project overview",
        text: "A machine learning-based web application that classifies uploaded documents into predefined categories. It extracts document content, analyzes it with a trained model, and displays the predicted category."
      },
      {
        eyebrow: "02 / PROBLEM",
        title: "Problem statement",
        text: "Organizing large collections of digital documents can be time-consuming. Manually reviewing and categorizing each document takes effort and can lead to inconsistencies. This project automates document classification to simplify document management."
      },
      {
        eyebrow: "03 / FEATURES",
        title: "Key features",
        items: [
          "Upload documents through a web interface",
          "Supports PDF, DOCX, PPTX, XLSX, RTF, and ODT formats",
          "Extracts text from uploaded documents",
          "Classifies document content with a trained machine learning model",
          "Displays the predicted document category",
          "Provides an organized automated classification workflow"
        ]
      },
      {
        eyebrow: "04 / STACK",
        title: "Technologies used",
        text: "Python, Flask, Scikit-learn, Joblib, HTML5, CSS3, and document text-extraction libraries."
      },
      {
        eyebrow: "05 / DATA",
        title: "Document data",
        text: "The application processes text extracted from uploaded documents in PDF, DOCX, PPTX, XLSX, RTF, and ODT formats. Training dataset source, size, and category labels were not provided."
      },
      {
        eyebrow: "06 / APPROACH",
        title: "Machine learning approach",
        items: [
          "Prepared and processed document text for machine learning",
          "Converted document content into numerical features",
          "Trained a classification model using categorized document data",
          "Saved the trained model with Joblib",
          "Integrated the model into a Flask application",
          "Extracted text from uploaded files and generated predicted categories"
        ]
      },
      {
        eyebrow: "07 / OUTCOME",
        title: "Application outcome",
        text: "The application provides an automated workflow that accepts supported document formats, extracts their content, and returns a predicted category. Model evaluation results and performance metrics were not provided."
      },
      {
        eyebrow: "08 / CONTRIBUTIONS",
        title: "My contributions",
        items: [
          "Developed a machine learning-based system to automatically categorize digital documents",
          "Built a Flask web application that supports multiple document formats, extracts content, and generates predictions"
        ]
      },
      {
        eyebrow: "09 / SKILLS",
        title: "Skills gained",
        text: "Python programming, machine learning and text classification, NLP fundamentals, data preprocessing and feature extraction, Flask web development, model training and integration, Joblib model serialization, document processing and text extraction, and problem-solving."
      },
    ]
  },
  {
    id: "titanic-survival-prediction",
    title: "Titanic Survival Prediction",
    description: "Predict passenger survival from historical Titanic data using a Logistic Regression classification model.",
    technologies: ["Python", "Scikit-learn", "Logistic Regression", "Pandas", "NumPy", "Jupyter Notebook"],
    caseStudy: [
      {
        eyebrow: "01 / OVERVIEW",
        title: "Project overview",
        text: "A machine learning classification project that predicts whether a Titanic passenger survived based on personal and travel-related information. Historical passenger data is used to identify patterns and train a Logistic Regression model."
      },
      {
        eyebrow: "02 / PROBLEM",
        title: "Problem statement",
        text: "Passengers on the Titanic had different demographic backgrounds, ticket classes, and travel conditions. This project analyzes historical passenger information to explore factors associated with survival and predict survival outcomes using supervised machine learning."
      },
      {
        eyebrow: "03 / FEATURES",
        title: "Key features",
        items: [
          "Analyzes historical Titanic passenger data",
          "Uses passenger information such as age, gender, passenger class, and fare",
          "Cleans and preprocesses data for analysis",
          "Identifies patterns between passenger characteristics and survival",
          "Predicts survival with a trained classification model",
          "Evaluates the model using classification metrics"
        ]
      },
      {
        eyebrow: "04 / STACK",
        title: "Technologies used",
        text: "Python, Scikit-learn, Logistic Regression, Pandas, NumPy, and Jupyter Notebook."
      },
      {
        eyebrow: "05 / DATA",
        title: "Titanic passenger data",
        text: "The project uses historical Titanic passenger data, including age, gender, passenger class, and fare. Dataset source, size, and the full set of model features were not provided."
      },
      {
        eyebrow: "06 / APPROACH",
        title: "Machine learning approach",
        items: [
          "Loaded and explored the Titanic dataset",
          "Cleaned the data, handled missing values, and prepared passenger features",
          "Used exploratory data analysis to investigate patterns related to survival",
          "Converted categorical features into numerical representations",
          "Trained a Logistic Regression model to classify survival outcomes",
          "Evaluated the model using classification performance metrics"
        ]
      },
      {
        eyebrow: "07 / OUTCOME",
        title: "Model outcome",
        text: "A trained Logistic Regression classifier for predicting passenger survival. Specific evaluation scores and performance metrics were not provided."
      },
      {
        eyebrow: "08 / CONTRIBUTIONS",
        title: "My contributions",
        items: [
          "Performed data preprocessing and exploratory analysis on Titanic passenger data",
          "Developed and trained a Logistic Regression classification model with Scikit-learn"
        ]
      },
      {
        eyebrow: "09 / SKILLS",
        title: "Skills gained",
        text: "Python programming, machine learning and classification, Logistic Regression, data cleaning and preprocessing, exploratory data analysis, Pandas and NumPy, Scikit-learn, model training and evaluation, data interpretation, and problem-solving."
      },
    ]
  },
  {
    id: "email-classifier",
    title: "Email Spam Classifier",
    description: "Automatically classify email messages as spam or legitimate (ham) using natural language processing and supervised machine learning.",
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "NLP", "Text Vectorization"],
    repository: "https://github.com/MuhammadZakiJafary/Email_Spam_Callsifier",
    caseStudy: [
      {
        eyebrow: "01 / OVERVIEW",
        title: "Project overview",
        text: "A machine learning-based classification system that analyzes email message content and predicts whether a message is spam or legitimate (ham). It applies natural language processing and supervised learning to automate spam detection."
      },
      {
        eyebrow: "02 / PROBLEM",
        title: "Problem statement",
        text: "Unwanted spam messages can expose users to misleading information and unwanted advertisements, and manually reviewing messages takes time. This project aims to identify patterns in email content and automatically distinguish spam from legitimate messages."
      },
      {
        eyebrow: "03 / FEATURES",
        title: "Key features",
        items: [
          "Analyzes email message content",
          "Classifies messages as Spam or Not Spam (Ham)",
          "Prepares text data for machine learning",
          "Identifies textual patterns associated with spam",
          "Uses a trained classification model to predict labels for new messages"
        ]
      },
      {
        eyebrow: "04 / STACK",
        title: "Technologies used",
        text: "Python, Scikit-learn, Pandas, NumPy, natural language processing techniques, and text feature extraction."
      },
      {
        eyebrow: "05 / DATA",
        title: "Message data",
        text: "The project uses a labeled email or SMS message dataset containing spam and legitimate messages. The dataset source, size, and exact message type were not specified."
      },
      {
        eyebrow: "06 / APPROACH",
        title: "Machine learning approach",
        items: [
          "Collected and explored labeled messages",
          "Cleaned and preprocessed text data",
          "Converted message text into numerical features using a text vectorization technique",
          "Trained a supervised machine learning classifier on labeled messages",
          "Evaluated the model using classification metrics",
          "Used the trained model to classify new messages as Spam or Not Spam"
        ]
      },
      {
        eyebrow: "07 / OUTCOME",
        title: "Model outcome",
        text: "An automated system that predicts whether a message is spam or legitimate from its text. Specific evaluation scores and performance metrics were not provided."
      },
      {
        eyebrow: "08 / CONTRIBUTIONS",
        title: "My contributions",
        items: [
          "Prepared and processed textual data for a machine learning-based spam detection system",
          "Implemented and trained a classification model to distinguish spam messages from legitimate messages"
        ]
      },
      {
        eyebrow: "09 / SKILLS",
        title: "Skills gained",
        text: "Python programming, machine learning and classification, natural language processing, text preprocessing and feature extraction, Pandas and NumPy, Scikit-learn, model training and evaluation, and data analysis."
      },
    ]
  },
  { id: "pakistan-rainfall-analysis", title: "Pakistan Rainfall Analysis", technologies: ["Python", "Pandas"] },
  { id: "hand-gesture-dino-game", title: "Hand Gesture Dino Game", technologies: ["Python", "OpenCV"] },
  { id: "gesture-volume-control", title: "Gesture Volume Control", technologies: ["Python", "OpenCV"] },
  { id: "yolo-object-detection", title: "YOLO Object Detection", technologies: ["Python", "YOLO"] },
  { id: "facial-landmark-detection", title: "Facial Landmark Detection", technologies: ["OpenCV", "Face Mesh"] }
];

const caseStudy = document.querySelector("#project-case-study");

if (caseStudy) {
  const projectId = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    caseStudy.hidden = true;
    document.querySelector("#project-not-found").hidden = false;
  } else {
    document.querySelector("[data-project-title]").textContent = project.title;
    if (project.description) {
      document.querySelector(".detail-hero .lead").textContent = project.description;
    }
    document.querySelector("[data-project-number]").textContent =
      String(projects.indexOf(project) + 1).padStart(2, "0");
    document.title = `${project.title} — Projects — Muhammad Zaki`;

    const technologyList = document.querySelector("[data-project-technologies]");
    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      technologyList.append(tag);
    });

    if (project.caseStudy) {
      const sections = document.querySelector(".case-study-grid");
      const repositorySection = sections.querySelector(".repository-section");
      sections.replaceChildren();

      project.caseStudy.forEach((content) => {
        const section = document.createElement("article");
        section.className = "case-study-section";

        const eyebrow = document.createElement("p");
        eyebrow.className = "eyebrow";
        eyebrow.textContent = content.eyebrow;

        const heading = document.createElement("h2");
        heading.textContent = content.title;
        section.append(eyebrow, heading);

        if (content.text) {
          const paragraph = document.createElement("p");
          paragraph.textContent = content.text;
          section.append(paragraph);
        }

        if (content.items) {
          const list = document.createElement("ul");
          content.items.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.textContent = item;
            list.append(listItem);
          });
          section.append(list);
        }

        sections.append(section);
      });

      if (repositorySection) {
        repositorySection.querySelector(".eyebrow").textContent =
          `${String(project.caseStudy.length + 1).padStart(2, "0")} / SOURCE`;
        sections.append(repositorySection);
      }

      document.querySelector("#project-case-study > .note-banner").hidden = true;
    }

    if (project.repository) {
      const repositoryLink = document.querySelector("[data-project-repository]");
      repositoryLink.href = project.repository;
      repositoryLink.textContent = "View GitHub repository ↗";
      document.querySelector("[data-project-repository-description]").textContent =
        "Browse the source code and project files in the GitHub repository.";
    }
  }
}
