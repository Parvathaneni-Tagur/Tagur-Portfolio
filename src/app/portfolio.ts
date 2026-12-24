export const profile = {
  name: 'Parvathaneni Tagur', role: 'Full-stack .NET developer', location: 'Bengaluru, India',
  email: 'parvathaneni.tagur@gmail.com', phone: '+91 9666167247', telephone: '+919666167247',
  linkedin: 'https://www.linkedin.com/in/tagur-parvathaneni/', github: 'https://github.com/Parvathaneni-Tagur',
  resume: 'Parvathaneni_Tagur_Resume.pdf',
  intro: 'I build enterprise web and mobile applications with C#, Angular and .NET MAUI.',
  about: 'My work spans employee share plans, project management and internal audits. I connect interfaces to ASP.NET Core APIs and SQL Server, test Angular workflows, and develop AI agents for pull request reviews and GitHub Copilot.',
};
export const projects = [
  { name: 'EQ Share Plans', category: 'Mobile development', company: 'Endava', mark: 'EQ', summary: 'An iOS and Android app where employees manage investments and make decisions about vested awards.', walkthrough: [
    { title: 'Choosing what to do with an award', text: 'I built vesting workflows across 10 configurable stages for options, shares and cash awards. Employees could make full or partial elections, choose to hold or sell shares, and provide payment details.' },
    { title: 'Managing contributions and sales', text: 'I contributed to SIP enrolment, contribution changes, lump-sum investments and share sales, including real-time dealing.' },
    { title: 'Connecting the mobile app', text: 'I integrated ASP.NET Core Web API endpoints with the .NET MAUI app and recorded events for journey starts, award selections and submission outcomes. The team distributed builds through Azure Pipelines to BrowserStack for device testing.' }
  ], stack: ['C#', '.NET MAUI', 'XAML', 'MVVM', 'ASP.NET Core Web API', 'Azure DevOps'] },
  { name: 'Gx Compliance', category: 'Enterprise web development', company: 'Endava', mark: 'Gx', summary: 'An internal workspace for process, release and quarterly audits.', walkthrough: [
    { title: 'Working through an audit', text: 'I built Angular checklist and assessment screens where audit teams could enter responses for process, release and quarterly audits.' },
    { title: 'Saving checklist responses', text: 'I connected those screens to ASP.NET Core REST APIs backed by SQL Server, so the application could capture checklist responses and manage the associated assessment data.' }
  ], stack: ['Angular', 'ASP.NET Core', 'SQL Server'] },
];
export const roles = [
  { company: 'Endava', role: 'Developer', dates: 'Aug 2024 – Present', place: 'Bengaluru, India', duties: [
    'Delivered mobile vesting and real-time dealing features for EQ Share Plans and full-stack audit features for Gx Compliance.',
    'Built three GxPrime modules for hierarchical scheduling, financial tracking and resource allocation with Angular, .NET and SQL Server.',
    'Implemented role-based access and wrote Jasmine and Karma tests for tables, dropdowns and attachments.',
    'Developed a pull request review agent and custom GitHub Copilot agents.'
  ] },
  { company: 'GalaxE (an Endava company)', role: 'Software Engineer Intern', dates: 'Oct 2023 – Mar 2024', place: 'Bengaluru, India · Remote', duties: [
    'Developed Launchpad, an internal quiz application, using Java and React. Built its interactive features with JavaScript, HTML and CSS.'
  ] },
];
export const skills = [
  { name: 'Frontend', items: ['Angular', 'React', 'PrimeNG', 'Tabulator', 'HTML', 'CSS'] },
  { name: 'Backend & mobile', items: ['ASP.NET Core Web API', 'Entity Framework Core', '.NET MAUI'] },
  { name: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL', 'Python', 'C', 'C++', 'Java'] },
  { name: 'Databases', items: ['SQL Server', 'MySQL', 'MongoDB'] },
  { name: 'Cloud, testing & tools', items: ['Microsoft Azure', 'Azure DevOps', 'Jasmine', 'Karma', 'GitHub', 'VS Code'] },
  { name: 'AI & development', items: ['AI agent development', 'GitHub Copilot', 'Model Context Protocol', 'Spec-driven development', 'AI-assisted development'] },
];
export const education = { school: 'NRI Institute of Technology', degree: 'B.Tech. in Computer Science and Data Science', dates: '2020 – 2024' };
export const achievements = [
  'Top 5% certificate in Introduction to Industry 4.0 and Industrial Internet of Things.',
  'Completed the Goldman Sachs Software Engineering Virtual Experience.',
  'First prize for a prototype/model display at World Entrepreneur’s Day, 20 August 2022.'
];
