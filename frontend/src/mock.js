// Mock data for model applications
let mockApplications = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    age: 24,
    location: "Los Angeles, CA",
    experience: "Intermediate",
    socials: "@sarahjohnson",
    message: "I've been creating content for 2 years and looking to take my career to the next level.",
    status: "pending",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: "Emma Williams",
    email: "emma@example.com",
    age: 26,
    location: "Miami, FL",
    experience: "Professional",
    socials: "@emmawilliams",
    message: "Experienced creator looking for professional management to scale my business.",
    status: "approved",
    createdAt: new Date().toISOString()
  }
];

export const getMockApplications = () => {
  return [...mockApplications];
};

export const saveMockApplication = (applicationData) => {
  const newApplication = {
    id: mockApplications.length + 1,
    ...applicationData,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  mockApplications.push(newApplication);
  console.log("Application saved (mock):", newApplication);
  return newApplication;
};

export { mockApplications };