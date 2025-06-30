import { NextRequest, NextResponse } from 'next/server';

// Mock user profile data - in a real app, this would come from a database
const mockUserProfiles = {
  'user1': {
    id: 'user1',
    name: 'John Doe',
    title: 'Senior Software Developer',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'AWS'],
    experience: '5+ years in full-stack development',
    achievements: [
      'Led development of 3 major web applications',
      'Improved application performance by 40%',
      'Mentored 5 junior developers'
    ],
    companyValues: ['Innovation', 'Collaboration', 'Quality', 'Continuous Learning'],
    education: 'BS Computer Science, University of Technology'
  },
  'user2': {
    id: 'user2',
    name: 'Jane Smith',
    title: 'Frontend Engineer',
    skills: ['React', 'Vue.js', 'JavaScript', 'CSS3', 'UI/UX Design', 'GraphQL'],
    experience: '3+ years in frontend development',
    achievements: [
      'Built responsive design systems for 2 companies',
      'Reduced bundle size by 30%',
      'Implemented accessibility improvements'
    ],
    companyValues: ['User-Centric Design', 'Accessibility', 'Performance', 'Teamwork'],
    education: 'BA Design, Art Institute'
  }
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'user1';

    // Simulate database lookup delay
    await new Promise(resolve => setTimeout(resolve, 100));

    const userProfile = mockUserProfiles[userId as keyof typeof mockUserProfiles];

    if (!userProfile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      );
    }

    // Format the profile data for the AI assistant
    const formattedProfile = `
Name: ${userProfile.name}
Title: ${userProfile.title}
Skills: ${userProfile.skills.join(', ')}
Experience: ${userProfile.experience}
Key Achievements: ${userProfile.achievements.join('; ')}
Company Values: ${userProfile.companyValues.join(', ')}
Education: ${userProfile.education}
    `.trim();

    return NextResponse.json({
      profile: formattedProfile,
      rawProfile: userProfile
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}