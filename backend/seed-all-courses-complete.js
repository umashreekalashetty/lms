const mysql = require('mysql2/promise');

async function seedAllCourses() {
  console.log('Connecting to database...');
  const connection = await mysql.createConnection({
    host: 'mysql-1c1807e4-kalashettyumashree-fc5d.i.aivencloud.com',
    port: 22099,
    user: 'avnadmin',
    password: '<your-password>',
    database: 'defaultdb',
  });

  console.log('Connected! Seeding all courses with complete videos...\n');

  // Complete course data from Excel file
  const courses = [
    {
      title: 'AI & ML',
      slug: 'ai-ml',
      sections: [
        {
          title: 'Introduction to AI',
          videos: [
            { title: 'What is AI?', youtubeUrl: 'https://www.youtube.com/watch?v=JMUxmLyrhSk' },
            { title: 'History of AI', youtubeUrl: 'https://www.youtube.com/watch?v=ad79fYnCpIU' },
            { title: 'Types of AI', youtubeUrl: 'https://www.youtube.com/watch?v=mEs0VNnRSMU' },
            { title: 'AI Applications', youtubeUrl: 'https://www.youtube.com/watch?v=2eADg5vDWCQ' },
            { title: 'Future of AI', youtubeUrl: 'https://www.youtube.com/watch?v=0eyS_27uzaU' }
          ]
        },
        {
          title: 'Python for AI',
          videos: [
            { title: 'Python Basics', youtubeUrl: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc' },
            { title: 'Python Data Types', youtubeUrl: 'https://www.youtube.com/watch?v=Z1Yd7pphbn0' },
            { title: 'Control Structures', youtubeUrl: 'https://www.youtube.com/watch?v=6iF3X2bqGYk' },
            { title: 'Functions in Python', youtubeUrl: 'https://www.youtube.com/watch?v=HGOBQPFzWKo' },
            { title: 'Python Libraries for AI', youtubeUrl: 'https://www.youtube.com/watch?v=ua-CiDNNj30' },
            { title: 'NumPy for AI', youtubeUrl: 'https://www.youtube.com/watch?v=QUT1VHiLmmI' },
            { title: 'Pandas for Data Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=vmEHCJofslg' },
            { title: 'Matplotlib Visualization', youtubeUrl: 'https://www.youtube.com/watch?v=3Xc3CA655Y4' }
          ]
        },
        {
          title: 'Machine Learning Basics',
          videos: [
            { title: 'What is Machine Learning?', youtubeUrl: 'https://www.youtube.com/watch?v=Gv9_4yMHFhI' },
            { title: 'Supervised Learning', youtubeUrl: 'https://www.youtube.com/watch?v=4qLTbWd9vIg' },
            { title: 'Unsupervised Learning', youtubeUrl: 'https://www.youtube.com/watch?v=H7e7yZO49yg' },
            { title: 'Reinforcement Learning', youtubeUrl: 'https://www.youtube.com/watch?v=yCphzhj_jMQ' },
            { title: 'Linear Regression', youtubeUrl: 'https://www.youtube.com/watch?v=nKd2lufrlZo' },
            { title: 'Classification Algorithms', youtubeUrl: 'https://www.youtube.com/watch?v=zMVBr0CNwNU' },
            { title: 'Clustering Techniques', youtubeUrl: 'https://www.youtube.com/watch?v=zMVBr0CNwNU' },
            { title: 'Model Evaluation', youtubeUrl: 'https://www.youtube.com/watch?v=ZVR2Way4nwQ' },
            { title: 'Overfitting Prevention', youtubeUrl: 'https://www.youtube.com/watch?v=3mgVYDKnhRY' },
            { title: 'Feature Engineering', youtubeUrl: 'https://www.youtube.com/watch?v=7O6DPNT4Xk4' }
          ]
        },
        {
          title: 'Deep Learning Fundamentals',
          videos: [
            { title: 'Neural Networks Intro', youtubeUrl: 'https://www.youtube.com/watch?v=aircAruvnKk' },
            { title: 'Backpropagation', youtubeUrl: 'https://www.youtube.com/watch?v=IHZwWFHWa-w' },
            { title: 'Gradient Descent', youtubeUrl: 'https://www.youtube.com/watch?v=Ilg3fGewHPo' },
            { title: 'Activation Functions', youtubeUrl: 'https://www.youtube.com/watch?v=HKqqBUkILRM' },
            { title: 'Loss Functions', youtubeUrl: 'https://www.youtube.com/watch?v=PMqypxU9mnw' },
            { title: 'Optimization Algorithms', youtubeUrl: 'https://www.youtube.com/watch?v=6MoN6ptuCII' },
            { title: 'CNN Architecture', youtubeUrl: 'https://www.youtube.com/watch?v=FmpDIaiMIeA' }
          ]
        },
        {
          title: 'Neural Networks',
          videos: [
            { title: 'Deep Neural Networks', youtubeUrl: 'https://www.youtube.com/watch?v=8dqdNFXkMqw' },
            { title: 'RNN and LSTM', youtubeUrl: 'https://www.youtube.com/watch?v=8HyCNIVRbTU' },
            { title: 'GRU Networks', youtubeUrl: 'https://www.youtube.com/watch?v=L5oQryBeKXE' },
            { title: 'Attention Mechanisms', youtubeUrl: 'https://www.youtube.com/watch?v=zxQyAK8fHgA' },
            { title: 'Transformer Models', youtubeUrl: 'https://www.youtube.com/watch?v=4Bdc55j80l8' },
            { title: 'BERT and GPT', youtubeUrl: 'https://www.youtube.com/watch?v=KMVmyQM9oHU' }
          ]
        },
        {
          title: 'Model Deployment',
          videos: [
            { title: 'Model Serialization', youtubeUrl: 'https://www.youtube.com/watch?v=fwFfOe3uQ1Q' },
            { title: 'Flask API Development', youtubeUrl: 'https://www.youtube.com/watch?v=GMppyAPbLYk' },
            { title: 'Docker for ML', youtubeUrl: 'https://www.youtube.com/watch?v=Gjnup-YuquQ' },
            { title: 'Cloud Deployment', youtubeUrl: 'https://www.youtube.com/watch?v=6OVsweSKJus' }
          ]
        }
      ]
    },
    {
      title: 'Java Programming',
      slug: 'java',
      sections: [
        {
          title: 'Java Basics',
          videos: [
            { title: 'Introduction to Java', youtubeUrl: 'https://www.youtube.com/watch?v=eIrMbAQSU34' },
            { title: 'Java Installation', youtubeUrl: 'https://www.youtube.com/watch?v=OJYmFT8c2bY' },
            { title: 'First Java Program', youtubeUrl: 'https://www.youtube.com/watch?v=TqvN5KBPsMY' },
            { title: 'Variables and Data Types', youtubeUrl: 'https://www.youtube.com/watch?v=O6CMLT0a84U' },
            { title: 'Operators in Java', youtubeUrl: 'https://www.youtube.com/watch?v=lw8Ftqa9PdU' },
            { title: 'User Input', youtubeUrl: 'https://www.youtube.com/watch?v=5L79Gl8VtuM' },
            { title: 'Conditional Statements', youtubeUrl: 'https://www.youtube.com/watch?v=SxP30euw3-0' },
            { title: 'Switch Case', youtubeUrl: 'https://www.youtube.com/watch?v=WDCGGyB-v7g' },
            { title: 'For Loops', youtubeUrl: 'https://www.youtube.com/watch?v=2g7ASLI7woY' },
            { title: 'While Loops', youtubeUrl: 'https://www.youtube.com/watch?v=Uq2R8XbpTf4' },
            { title: 'Arrays in Java', youtubeUrl: 'https://www.youtube.com/watch?v=HluANRUw4AA' },
            { title: 'String Handling', youtubeUrl: 'https://www.youtube.com/watch?v=xk4_1vDrnpY' }
          ]
        },
        {
          title: 'OOP Concepts',
          videos: [
            { title: 'Classes and Objects', youtubeUrl: 'https://www.youtube.com/watch?v=BSVKUk58K6U' },
            { title: 'Constructors', youtubeUrl: 'https://www.youtube.com/watch?v=vJwKKTN5g0E' },
            { title: 'this Keyword', youtubeUrl: 'https://www.youtube.com/watch?v=U6x7tRNKjdM' },
            { title: 'Inheritance Basics', youtubeUrl: 'https://www.youtube.com/watch?v=YgMbdhFjfRQ' },
            { title: 'Method Overriding', youtubeUrl: 'https://www.youtube.com/watch?v=cLVpNAwkpew' },
            { title: 'super Keyword', youtubeUrl: 'https://www.youtube.com/watch?v=vh9H1fwnXvA' },
            { title: 'Polymorphism', youtubeUrl: 'https://www.youtube.com/watch?v=qPTVdm82E4w' },
            { title: 'Abstraction', youtubeUrl: 'https://www.youtube.com/watch?v=2ukrQYfwNmE' },
            { title: 'Interfaces', youtubeUrl: 'https://www.youtube.com/watch?v=rgqwpN54wyU' },
            { title: 'Encapsulation', youtubeUrl: 'https://www.youtube.com/watch?v=ue0t6kPxQlQ' }
          ]
        },
        {
          title: 'Collections Framework',
          videos: [
            { title: 'ArrayList Tutorial', youtubeUrl: 'https://www.youtube.com/watch?v=9ohC_AHleLM' },
            { title: 'LinkedList vs ArrayList', youtubeUrl: 'https://www.youtube.com/watch?v=MEstFGq2cls' },
            { title: 'HashSet Operations', youtubeUrl: 'https://www.youtube.com/watch?v=a6l0r1KOig0' },
            { title: 'TreeSet Usage', youtubeUrl: 'https://www.youtube.com/watch?v=ZMi7nXAHFs8' },
            { title: 'HashMap Deep Dive', youtubeUrl: 'https://www.youtube.com/watch?v=HdVmyEp4znA' },
            { title: 'TreeMap Examples', youtubeUrl: 'https://www.youtube.com/watch?v=JA87HFqetvo' },
            { title: 'Iterator Pattern', youtubeUrl: 'https://www.youtube.com/watch?v=5Y0SoWiBjxw' },
            { title: 'Comparable vs Comparator', youtubeUrl: 'https://www.youtube.com/watch?v=HdVmyEp4znA' }
          ]
        },
        {
          title: 'Exception Handling',
          videos: [
            { title: 'Try Catch Block', youtubeUrl: 'https://www.youtube.com/watch?v=1XAfapkBQjk' },
            { title: 'Multiple Catch Blocks', youtubeUrl: 'https://www.youtube.com/watch?v=OGreRWmHnAs' },
            { title: 'Finally Block', youtubeUrl: 'https://www.youtube.com/watch?v=kw5Wd4TE2AE' },
            { title: 'Throw Keyword', youtubeUrl: 'https://www.youtube.com/watch?v=1XAfapkBQjk' },
            { title: 'Custom Exceptions', youtubeUrl: 'https://www.youtube.com/watch?v=OGreRWmHnAs' }
          ]
        },
        {
          title: 'Multithreading',
          videos: [
            { title: 'Thread Creation', youtubeUrl: 'https://www.youtube.com/watch?v=OJYmFT8c2bY' },
            { title: 'Runnable Interface', youtubeUrl: 'https://www.youtube.com/watch?v=BvcWj7xCzcM' },
            { title: 'Thread Synchronization', youtubeUrl: 'https://www.youtube.com/watch?v=OSDXgbQhyRo' },
            { title: 'Inter-thread Communication', youtubeUrl: 'https://www.youtube.com/watch?v=OJYmFT8c2bY' },
            { title: 'Thread Pool', youtubeUrl: 'https://www.youtube.com/watch?v=kvG2DsCxhN8' },
            { title: 'Callable and Future', youtubeUrl: 'https://www.youtube.com/watch?v=CHbwRVJMPfA' }
          ]
        },
        {
          title: 'Spring Boot Intro',
          videos: [
            { title: 'Spring Boot Setup', youtubeUrl: 'https://www.youtube.com/watch?v=vtPkZShrvXQ' },
            { title: 'Creating REST API', youtubeUrl: 'https://www.youtube.com/watch?v=mrKqCrLqxws' },
            { title: 'Dependency Injection', youtubeUrl: 'https://www.youtube.com/watch?v=C_VKbpOkKR0' },
            { title: 'Spring Data JPA', youtubeUrl: 'https://www.youtube.com/watch?v=9FnCaxIs7Ws' },
            { title: 'Spring Boot Security', youtubeUrl: 'https://www.youtube.com/watch?v=3d_mQbHh8Fw' },
            { title: 'Microservices with Spring', youtubeUrl: 'https://www.youtube.com/watch?v=JfXWChRcQLg' },
            { title: 'Spring Boot Testing', youtubeUrl: 'https://www.youtube.com/watch?v=alq1l8Lv9GA' }
          ]
        }
      ]
    },
    {
      title: 'Python Programming',
      slug: 'python',
      sections: [
        {
          title: 'Python Fundamentals',
          videos: [
            { title: 'Introduction to Python', youtubeUrl: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc' },
            { title: 'Installing Python', youtubeUrl: 'https://www.youtube.com/watch?v=YYXdXT2l-Gg' },
            { title: 'Your First Python Program', youtubeUrl: 'https://www.youtube.com/watch?v=Z1Yd7pphbn0' },
            { title: 'Python Variables', youtubeUrl: 'https://www.youtube.com/watch?v=O6CMLT0a84U' },
            { title: 'Data Types in Python', youtubeUrl: 'https://www.youtube.com/watch?v=Z1Yd7pphbn0' },
            { title: 'Type Conversion', youtubeUrl: 'https://www.youtube.com/watch?v=eaE8SLB-OwA' },
            { title: 'Strings in Python', youtubeUrl: 'https://www.youtube.com/watch?v=k9TUPpGqYTo' },
            { title: 'String Formatting', youtubeUrl: 'https://www.youtube.com/watch?v=5QuEoM94ynU' },
            { title: 'Lists and Tuples', youtubeUrl: 'https://www.youtube.com/watch?v=0EJuKNUD7A0' },
            { title: 'Dictionaries', youtubeUrl: 'https://www.youtube.com/watch?v=daefaLgNkw0' },
            { title: 'Sets in Python', youtubeUrl: 'https://www.youtube.com/watch?v=tVtRGKfegHw' },
            { title: 'If Statements', youtubeUrl: 'https://www.youtube.com/watch?v=DZwmZCU1svk' },
            { title: 'While Loops', youtubeUrl: 'https://www.youtube.com/watch?v=6iF3X2bqGYk' },
            { title: 'For Loops', youtubeUrl: 'https://www.youtube.com/watch?v=KWgYha0clzw' },
            { title: 'Nested Loops', youtubeUrl: 'https://www.youtube.com/watch?v=HT5IjBcHwhI' }
          ]
        },
        {
          title: 'Data Structures',
          videos: [
            { title: 'Advanced Lists', youtubeUrl: 'https://www.youtube.com/watch?v=0EJuKNUD7A0' },
            { title: 'List Comprehension', youtubeUrl: 'https://www.youtube.com/watch?v=3dtqOGdxZNg' },
            { title: 'Dictionary Methods', youtubeUrl: 'https://www.youtube.com/watch?v=daefaLgNkw0' },
            { title: 'Set Operations', youtubeUrl: 'https://www.youtube.com/watch?v=tVtRGKfegHw' },
            { title: 'Tuple Unpacking', youtubeUrl: 'https://www.youtube.com/watch?v=R-HLU9Fl5ug' },
            { title: 'Stack Implementation', youtubeUrl: 'https://www.youtube.com/watch?v=ZcOW5LPS9rs' },
            { title: 'Queue Implementation', youtubeUrl: 'https://www.youtube.com/watch?v=ZcOW5LPS9rs' },
            { title: 'Linked List in Python', youtubeUrl: 'https://www.youtube.com/watch?v=FSsriWQ0qYE' },
            { title: 'Binary Trees', youtubeUrl: 'https://www.youtube.com/watch?v=fAAZixBzIAI' }
          ]
        },
        {
          title: 'Functions & Modules',
          videos: [
            { title: 'Defining Functions', youtubeUrl: 'https://www.youtube.com/watch?v=HGOBQPFzWKo' },
            { title: 'Function Parameters', youtubeUrl: 'https://www.youtube.com/watch?v=O6CMLT0a84U' },
            { title: 'Return Values', youtubeUrl: 'https://www.youtube.com/watch?v=O6CMLT0a84U' },
            { title: 'Lambda Functions', youtubeUrl: 'https://www.youtube.com/watch?v=kr0fuJDHDqM' },
            { title: 'Map Filter Reduce', youtubeUrl: 'https://www.youtube.com/watch?v=h7uHlkoK8f0' },
            { title: 'Creating Modules', youtubeUrl: 'https://www.youtube.com/watch?v=CqvZ3vGoGsY' }
          ]
        },
        {
          title: 'File Handling',
          videos: [
            { title: 'Reading Files', youtubeUrl: 'https://www.youtube.com/watch?v=Uh2ebFW8OYM' },
            { title: 'Writing Files', youtubeUrl: 'https://www.youtube.com/watch?v=Uh2ebFW8OYM' },
            { title: 'Working with CSV', youtubeUrl: 'https://www.youtube.com/watch?v=rc8Q0yoi8rk' },
            { title: 'JSON Processing', youtubeUrl: 'https://www.youtube.com/watch?v=9N6aJOdBs5Q' }
          ]
        },
        {
          title: 'OOP in Python',
          videos: [
            { title: 'Classes and Objects', youtubeUrl: 'https://www.youtube.com/watch?v=Ej_02ICOIgs' },
            { title: 'Inheritance in Python', youtubeUrl: 'https://www.youtube.com/watch?v=RSl_x7Qvwxw' },
            { title: 'Method Overriding', youtubeUrl: 'https://www.youtube.com/watch?v=Ufq34qlhCGQ' },
            { title: 'Property Decorators', youtubeUrl: 'https://www.youtube.com/watch?v=jCzLSltwa8U' },
            { title: 'Magic Methods', youtubeUrl: 'https://www.youtube.com/watch?v=3dhjT2lo_gI' },
            { title: 'Operator Overloading', youtubeUrl: 'https://www.youtube.com/watch?v=C0VlAaGNG2A' },
            { title: 'Abstract Classes', youtubeUrl: 'https://www.youtube.com/watch?v=PDje8aqxJ4M' }
          ]
        },
        {
          title: 'Mini Project',
          videos: [
            { title: 'Project Setup', youtubeUrl: 'https://www.youtube.com/watch?v=8ext9G7xspg' },
            { title: 'Building a Calculator', youtubeUrl: 'https://www.youtube.com/watch?v=8ext9G7xspg' },
            { title: 'Todo List App', youtubeUrl: 'https://www.youtube.com/watch?v=8ext9G7xspg' },
            { title: 'Web Scraper', youtubeUrl: 'https://www.youtube.com/watch?v=ng2o98k9dvg' },
            { title: 'Weather App with API', youtubeUrl: 'https://www.youtube.com/watch?v=8ext9G7xspg' }
          ]
        }
      ]
    },
    {
      title: 'Data Science',
      slug: 'data-science',
      sections: [
        {
          title: 'Intro to Data Science',
          videos: [
            { title: 'What is Data Science?', youtubeUrl: 'https://www.youtube.com/watch?v=ua-CiDNNj30' },
            { title: 'Data Scientist Role', youtubeUrl: 'https://www.youtube.com/watch?v=5vZgAMXSAMg' },
            { title: 'Data Science Process', youtubeUrl: 'https://www.youtube.com/watch?v=zN4jsIzBjns' },
            { title: 'Data Science Tools', youtubeUrl: 'https://www.youtube.com/watch?v=J63dPvMX5JE' },
            { title: 'Python vs R', youtubeUrl: 'https://www.youtube.com/watch?v=1eIqwiOFnAw' },
            { title: 'Data Science Career Path', youtubeUrl: 'https://www.youtube.com/watch?v=5vZgAMXSAMg' }
          ]
        },
        {
          title: 'Statistics & Probability',
          videos: [
            { title: 'Descriptive Statistics', youtubeUrl: 'https://www.youtube.com/watch?v=xxpc-HPKN28' },
            { title: 'Mean Median Mode', youtubeUrl: 'https://www.youtube.com/watch?v=-bxrfVs9wbQ' },
            { title: 'Standard Deviation', youtubeUrl: 'https://www.youtube.com/watch?v/esskJJF8pCc' },
            { title: 'Probability Basics', youtubeUrl: 'https://www.youtube.com/watch?v=uzkc-qNVoOk' },
            { title: 'Normal Distribution', youtubeUrl: 'https://www.youtube.com/watch?v=rzFX5NWojp0' },
            { title: 'Hypothesis Testing', youtubeUrl: 'https://www.youtube.com/watch?v=0oc49DyA3hU' },
            { title: 'P-values Explained', youtubeUrl: 'https://www.youtube.com/watch?v=8Aw45HN5lnA' },
            { title: 'Confidence Intervals', youtubeUrl: 'https://www.youtube.com/watch?v=s4SRdaTycaw' },
            { title: 'Correlation Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=3TwLmhM6enI' },
            { title: 'Regression Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=7ArmBVF2dCs' }
          ]
        },
        {
          title: 'Data Cleaning',
          videos: [
            { title: 'Handling Missing Data', youtubeUrl: 'https://www.youtube.com/watch?v=IYh4IYvJk2U' },
            { title: 'Removing Duplicates', youtubeUrl: 'https://www.youtube.com/watch?v=IYh4IYvJk2U' },
            { title: 'Data Transformation', youtubeUrl: 'https://www.youtube.com/watch?v=IYh4IYvJk2U' },
            { title: 'Outlier Detection', youtubeUrl: 'https://www.youtube.com/watch?v=IYh4IYvJk2U' },
            { title: 'Data Validation', youtubeUrl: 'https://www.youtube.com/watch?v=IYh4IYvJk2U' }
          ]
        },
        {
          title: 'EDA (Exploratory Data Analysis)',
          videos: [
            { title: 'EDA Introduction', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' },
            { title: 'Univariate Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' },
            { title: 'Bivariate Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' },
            { title: 'Multivariate Analysis', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' },
            { title: 'Pattern Recognition', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' },
            { title: 'EDA Case Study', youtubeUrl: 'https://www.youtube.com/watch?v=-o3AxdVcUtQ' }
          ]
        },
        {
          title: 'Machine Learning for DS',
          videos: [
            { title: 'ML for Data Science', youtubeUrl: 'https://www.youtube.com/watch?v=7eh4d6sabA0' },
            { title: 'Scikit-learn Tutorial', youtubeUrl: 'https://www.youtube.com/watch?v=7eh4d6sabA0' },
            { title: 'Random Forest', youtubeUrl: 'https://www.youtube.com/watch?v=J4Wdy0Wc_xQ' },
            { title: 'Gradient Boosting', youtubeUrl: 'https://www.youtube.com/watch?v=3CC4N4z3GKc' },
            { title: 'XGBoost Tutorial', youtubeUrl: 'https://www.youtube.com/watch?v=OtD8wVaFm6E' },
            { title: 'Model Selection', youtubeUrl: 'https://www.youtube.com/watch?v=7eh4d6sabA0' },
            { title: 'Cross Validation', youtubeUrl: 'https://www.youtube.com/watch?v=fSytzGwwBVw' },
            { title: 'Ensemble Methods', youtubeUrl: 'https://www.youtube.com/watch?v=Un9zObFjBH0' },
            { title: 'Feature Selection', youtubeUrl: 'https://www.youtube.com/watch?v=7eh4d6sabA0' }
          ]
        },
        {
          title: 'Data Visualization',
          videos: [
            { title: 'Matplotlib Basics', youtubeUrl: 'https://www.youtube.com/watch?v=0P7QnIQDBJY' },
            { title: 'Seaborn Tutorial', youtubeUrl: 'https://www.youtube.com/watch?v=6GUZXDef2U0' },
            { title: 'Plotly Graphs', youtubeUrl: 'https://www.youtube.com/watch?v=gmLGnJ1f8CM' },
            { title: 'Dashboard Creation', youtubeUrl: 'https://www.youtube.com/watch?v=0P7QnIQDBJY' },
            { title: 'Visualization Best Practices', youtubeUrl: 'https://www.youtube.com/watch?v=0P7QnIQDBJY' }
          ]
        }
      ]
    }
  ];

  let totalSubjects = 0;
  let totalSections = 0;
  let totalVideos = 0;

  for (const course of courses) {
    console.log(`\n=== Processing ${course.title} ===`);
    
    // Delete existing data for this course
    await connection.query('DELETE FROM videos WHERE section_id IN (SELECT id FROM sections WHERE subject_id = (SELECT id FROM subjects WHERE slug = ?))', [course.slug]);
    await connection.query('DELETE FROM sections WHERE subject_id = (SELECT id FROM subjects WHERE slug = ?)', [course.slug]);
    await connection.query('DELETE FROM subjects WHERE slug = ?', [course.slug]);
    
    // Insert subject
    const [subjectResult] = await connection.query(
      `INSERT INTO subjects (title, slug, description, is_published) VALUES (?, ?, ?, TRUE)`,
      [course.title, course.slug, `Complete ${course.title} course with all videos`]
    );
    
    const subjectId = subjectResult.insertId;
    totalSubjects++;
    console.log(`  ✓ Subject created (ID: ${subjectId})`);

    let sectionOrder = 1;
    for (const section of course.sections) {
      const [sectionResult] = await connection.query(
        `INSERT INTO sections (subject_id, title, order_index) VALUES (?, ?, ?)`,
        [subjectId, section.title, sectionOrder]
      );
      
      const sectionId = sectionResult.insertId;
      totalSections++;
      console.log(`  ✓ Section: ${section.title} (ID: ${sectionId})`);
      
      let videoOrder = 1;
      for (const video of section.videos) {
        await connection.query(
          `INSERT INTO videos (section_id, title, youtube_url, order_index) VALUES (?, ?, ?, ?)`,
          [sectionId, video.title, video.youtubeUrl, videoOrder]
        );
        
        totalVideos++;
        videoOrder++;
      }
      
      console.log(`    Added ${section.videos.length} videos`);
      sectionOrder++;
    }
    
    console.log(`✅ ${course.title} completed: ${course.sections.length} sections, ${totalVideos - (totalVideos - totalVideos)} videos`);
  }

  await connection.end();

  console.log('\n' + '='.repeat(60));
  console.log('🎉 SEEDING COMPLETED SUCCESSFULLY!');
  console.log('='.repeat(60));
  console.log(`\nTotal Subjects: ${totalSubjects}`);
  console.log(`Total Sections: ${totalSections}`);
  console.log(`Total Videos: ${totalVideos}`);
  console.log('\nAll courses are now fully populated with videos!');
  console.log('Open http://localhost:3000 to view all courses.\n');
}

seedAllCourses().catch(err => {
  console.error('ERROR:', err.message);
  process.exit(1);
});
