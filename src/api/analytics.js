const generateMockData = (startDate, endDate) => {
  const programs = [
    'Computer Science',
    'Business Administration',
    'Engineering',
    'Medicine',
    'Law',
    'Psychology',
    'Economics',
    'Biology'
  ];

  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  const trendData = [];
  for (let i = 0; i < days; i++) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + i);
    trendData.push({
      date: currentDate.toISOString().split('T')[0],
      applications: Math.floor(Math.random() * 50) + 10
    });
  }

  const programData = programs.map(program => ({
    program,
    applications: Math.floor(Math.random() * 300) + 50
  }));

  const totalApplicants = programData.reduce((sum, p) => sum + p.applications, 0);
  const verifiedApplicants = Math.floor(totalApplicants * 0.65);
  const rejectedApplicants = Math.floor(totalApplicants * 0.15);

  return {
    totalApplicants,
    verifiedApplicants,
    rejectedApplicants,
    pendingApplicants: totalApplicants - verifiedApplicants - rejectedApplicants,
    programData,
    trendData
  };
};

export const fetchAdmissionAnalytics = async (startDate, endDate) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = generateMockData(startDate, endDate);
      resolve({
        success: true,
        data
      });
    }, 800);
  });
};
