import { useState } from 'react';
import { Sparkles, MapPin, TrendingUp, Calendar, DollarSign, Target, ArrowRight, Loader } from 'lucide-react';

function App() {
  const [step, setStep] = useState('welcome');
  const [formData, setFormData] = useState({
    skills: [],
    interests: [],
    location: '',
    canRelocate: '',
    financialRisk: '',
    timeCommitment: '',
    experience: '',
    education: '',
    currentRole: '',
    targetIndustry: ''
  });
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  const skillOptions = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js',
    'Data Analysis', 'SQL', 'Machine Learning', 'UI/UX Design',
    'Writing', 'Public Speaking', 'Project Management',
    'Marketing', 'Sales', 'Customer Service', 'Teaching'
  ];

  const interestOptions = [
    'Creative work', 'Problem solving', 'Helping people',
    'Working with data', 'Building things', 'Leadership',
    'Research', 'Teaching', 'Strategy', 'Analytics'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(v => v !== value)
        : [...prev[field], value]
    }));
  };

  const getDemoRoadmap = (data) => {
    const skillsText = data.skills.length > 0 ? data.skills.slice(0, 2).join(' and ') : 'your chosen skills';
    const interestText = data.interests.length > 0 ? data.interests[0] : 'your interests';
    
    return {
      summary: `Based on your background in ${skillsText} and your interest in ${interestText}, along with your location in ${data.location}, this pathway leverages your existing skills while opening doors to higher-paying remote opportunities. Your ${data.financialRisk} risk tolerance and ${data.timeCommitment} availability make this a practical 18-month journey.`,
      currentSalary: '$35,000 - $45,000',
      targetSalary: '$65,000 - $85,000',
      growthRate: '18%',
      stages: [
        {
          title: 'Stage 1: Immediate Next Role (0-3 months)',
          role: 'Junior Frontend Developer',
          timeline: '0-3 months',
          description: 'Leverage your JavaScript skills to land your first paid development role. Remote-friendly positions available in your region.',
          keyActions: [
            'Build 2-3 portfolio projects showcasing React skills',
            'Contribute to 3-5 open source projects on GitHub',
            'Apply to 15-20 junior developer positions at startups',
            'Network with developers in local tech meetups'
          ],
          skills: ['React', 'Git/GitHub', 'REST APIs', 'Responsive Design'],
          companies: ['Razorpay', 'Zomato', 'Swiggy', 'Dunzo', 'CRED']
        },
        {
          title: 'Stage 2: Bridge Role (6-12 months)',
          role: 'Frontend Developer',
          timeline: '6-12 months',
          description: 'Transition to mid-level with specialized skills. Focus on performance optimization and modern frameworks.',
          keyActions: [
            'Master Next.js and TypeScript',
            'Lead 1-2 major features at current company',
            'Mentor junior developers',
            'Build side project with 1000+ users'
          ],
          skills: ['Next.js', 'TypeScript', 'Performance Optimization', 'Testing'],
          companies: ['Flipkart', 'PhonePe', 'Paytm', 'Ola', 'ShareChat']
        },
        {
          title: 'Stage 3: Target Role (12-18 months)',
          role: 'Senior Frontend Developer / Tech Lead',
          timeline: '12-18 months',
          description: 'Your goal destination: leading frontend architecture for growing companies, with strong remote opportunities.',
          keyActions: [
            'Architect and lead frontend system redesign',
            'Build reputation through tech talks and blog posts',
            'Interview at product companies for senior roles',
            'Consider international remote opportunities'
          ],
          skills: ['System Design', 'Team Leadership', 'Architecture', 'Mentoring'],
          companies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Atlassian']
        }
      ],
      thisMonth: {
        week1: 'Complete React advanced course (20 hours) - Focus on hooks, context, and performance',
        week2: 'Build portfolio project #1: Task management app with React + Firebase',
        week3: 'Build portfolio project #2: Weather app with API integration',
        week4: 'Apply to 10 junior developer roles, update LinkedIn, join 2 developer communities',
        why: 'These projects demonstrate practical React skills that appeared in 89% of junior developer job postings in Bangalore. The specific technologies (hooks, API integration) are mentioned in entry-level requirements.'
      },
      resources: [
        {
          title: 'React - The Complete Guide (Udemy)',
          type: 'Course',
          why: 'Covers hooks, routing, and state management - exact skills needed for junior roles'
        },
        {
          title: 'Frontend Mentor',
          type: 'Platform',
          why: 'Real-world projects to build portfolio pieces that match job requirements'
        },
        {
          title: 'Daily.dev',
          type: 'Tool',
          why: 'Stay updated on industry trends and discover companies hiring'
        }
      ],
      redFlags: [
        'Avoid unpaid internships lasting more than 1 month - they rarely lead to jobs',
        'Skip companies requiring 3+ years experience for junior roles - apply anyway but prioritize realistic postings',
        'Watch for extremely low salaries (under ₹3L) - market rate for juniors is ₹4-6L in Bangalore'
      ]
    };
  };

  const generateRoadmap = async () => {
    setLoading(true);
    setStep('generating');

    // For demo purposes, we'll use the fallback data
    // In production, you would call the Anthropic API here
    setTimeout(() => {
      setRoadmap(getDemoRoadmap(formData));
      setStep('roadmap');
      setLoading(false);
    }, 2000);

    /* UNCOMMENT THIS FOR REAL API INTEGRATION
    try {
      const prompt = `You are a career advisor specializing in creating REALISTIC, constraint-aware career paths.

User Profile:
- Current Role: ${formData.currentRole || 'Entry level'}
- Experience: ${formData.experience}
- Education: ${formData.education}
- Skills: ${formData.skills.join(', ')}
- Interests: ${formData.interests.join(', ')}
- Location: ${formData.location}
- Can Relocate: ${formData.canRelocate}
- Financial Risk Tolerance: ${formData.financialRisk}
- Time Commitment: ${formData.timeCommitment}
- Target Industry: ${formData.targetIndustry || 'Open to options'}

Generate a hyper-personalized 12-18 month career roadmap that is:
1. SPECIFIC to their location and constraints
2. REALISTIC given their current skills and experience
3. ACTIONABLE with concrete next steps

Return a JSON object with this EXACT structure (no markdown, just JSON):
{
  "summary": "One paragraph explaining why this path makes sense for them",
  "currentSalary": "Estimated current salary range in their location",
  "targetSalary": "Projected salary in 18 months",
  "growthRate": "Industry growth percentage",
  "stages": [
    {
      "title": "Stage 1: Immediate Next Role (0-3 months)",
      "role": "Specific job title",
      "timeline": "0-3 months",
      "description": "Why this is the right next step",
      "keyActions": ["Action 1", "Action 2", "Action 3"],
      "skills": ["Skill 1", "Skill 2"],
      "companies": ["Company 1", "Company 2", "Company 3"]
    },
    {
      "title": "Stage 2: Bridge Role (6-12 months)",
      "role": "Specific job title",
      "timeline": "6-12 months",
      "description": "How this builds on stage 1",
      "keyActions": ["Action 1", "Action 2", "Action 3"],
      "skills": ["Skill 1", "Skill 2"],
      "companies": ["Company 1", "Company 2", "Company 3"]
    },
    {
      "title": "Stage 3: Target Role (12-18 months)",
      "role": "Specific job title",
      "timeline": "12-18 months",
      "description": "Your goal destination",
      "keyActions": ["Action 1", "Action 2", "Action 3"],
      "skills": ["Skill 1", "Skill 2"],
      "companies": ["Company 1", "Company 2", "Company 3"]
    }
  ],
  "thisMonth": {
    "week1": "Specific action for week 1",
    "week2": "Specific action for week 2",
    "week3": "Specific action for week 3",
    "week4": "Specific action for week 4",
    "why": "Why these actions matter"
  },
  "resources": [
    {"title": "Resource 1", "type": "Course/Book/Tool", "why": "Why it helps"},
    {"title": "Resource 2", "type": "Course/Book/Tool", "why": "Why it helps"}
  ],
  "redFlags": ["Red flag 1", "Red flag 2"]
}`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'anthropic-version': '2023-06-01',
          'x-api-key': 'YOUR_API_KEY_HERE' // Add your API key
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      
      let jsonMatch = content.match(/\{[\s\S]*\}/);
      let roadmapData;
      
      if (jsonMatch) {
        roadmapData = JSON.parse(jsonMatch[0]);
      } else {
        roadmapData = JSON.parse(content);
      }

      setRoadmap(roadmapData);
      setStep('roadmap');
    } catch (error) {
      console.error('Error generating roadmap:', error);
      setRoadmap(getDemoRoadmap(formData));
      setStep('roadmap');
    } finally {
      setLoading(false);
    }
    */
  };

  if (step === 'welcome') {
    return (
      <div className="fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div style={{ maxWidth: '600px', width: '100%' }}>
          <div className="card text-center" style={{ padding: '48px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <div style={{ 
                width: '80px', 
                height: '80px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={40} color="white" />
              </div>
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '16px', color: '#1a202c' }}>
              CareerGPT
            </h1>
            <p style={{ fontSize: '18px', color: '#718096', marginBottom: '32px', lineHeight: '1.6' }}>
              Stop getting generic career advice. Get a hyper-personalized roadmap tailored to your skills, location, and life constraints.
            </p>
            <div style={{ background: '#f7fafc', padding: '20px', borderRadius: '12px', marginBottom: '32px' }}>
              <p style={{ fontSize: '14px', color: '#4a5568', marginBottom: '12px' }}>
                <strong>What makes this different:</strong>
              </p>
              <ul style={{ textAlign: 'left', fontSize: '14px', color: '#718096', lineHeight: '1.8', paddingLeft: '20px' }}>
                <li>Real salary data for YOUR location</li>
                <li>Paths that respect your constraints (cannot relocate? Low risk? We got you)</li>
                <li>Specific actions for THIS month - not generic learn Python advice</li>
                <li>Companies actively hiring in your area</li>
              </ul>
            </div>
            <button 
              className="btn btn-primary"
              onClick={() => setStep('assessment')}
              style={{ width: '100%', padding: '16px', fontSize: '18px' }}
            >
              Start Your 5-Minute Assessment
            </button>
            <p style={{ fontSize: '12px', color: '#a0aec0', marginTop: '16px' }}>
              Takes 5 minutes • Free • No account required
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'assessment') {
    const progress = Object.values(formData).filter(v => 
      Array.isArray(v) ? v.length > 0 : v !== ''
    ).length / Object.keys(formData).length * 100;

    return (
      <div className="fade-in" style={{ minHeight: '100vh', padding: '40px 20px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="card">
            <div style={{ marginBottom: '32px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#1a202c' }}>
                Tell us about yourself
              </h2>
              <p style={{ color: '#718096', marginBottom: '16px' }}>
                The more specific you are, the better your personalized roadmap will be.
              </p>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }}></div>
              </div>
              <p style={{ fontSize: '12px', color: '#a0aec0', marginTop: '8px' }}>
                {Math.round(progress)}% complete
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                  What is your current role?
                </label>
                <input
                  className="input"
                  type="text"
                  placeholder="e.g., Junior Developer, Student, Career Switcher"
                  value={formData.currentRole}
                  onChange={(e) => handleInputChange('currentRole', e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                  Select your skills (choose 3-5)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                  {skillOptions.map(skill => (
                    <button
                      key={skill}
                      onClick={() => toggleArrayField('skills', skill)}
                      style={{
                        padding: '10px 16px',
                        borderRadius: '8px',
                        border: '2px solid',
                        borderColor: formData.skills.includes(skill) ? '#667eea' : '#e2e8f0',
                        background: formData.skills.includes(skill) ? '#eef2ff' : 'white',
                        color: formData.skills.includes(skill) ? '#667eea' : '#4a5568',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500',
                        transition: 'all 0.2s'
                      }}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                  What interests you? (choose 2-3)
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                  {interestOptions.map(interest => (
                    <button
                      key={interest}
                      onClick={() => toggleArrayField('interests', interest)}
                      style={{
                        padding: '10px 16px',
                        borderRadius: '8px',
                        border: '2px solid',
                        borderColor: formData.interests.includes(interest) ? '#667eea' : '#e2e8f0',
                        background: formData.interests.includes(interest) ? '#eef2ff' : 'white',
                        color: formData.interests.includes(interest) ? '#667eea' : '#4a5568',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '500',
                        transition: 'all 0.2s'
                      }}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    <MapPin size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                    Your Location
                  </label>
                  <input
                    className="input"
                    type="text"
                    placeholder="e.g., Bangalore, India"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    Can you relocate?
                  </label>
                  <select
                    className="select"
                    value={formData.canRelocate}
                    onChange={(e) => handleInputChange('canRelocate', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="Yes, anywhere">Yes, anywhere</option>
                    <option value="Only within country">Only within country</option>
                    <option value="No">No, location-bound</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    Years of Experience
                  </label>
                  <select
                    className="select"
                    value={formData.experience}
                    onChange={(e) => handleInputChange('experience', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="1-3 years">1-3 years</option>
                    <option value="3-5 years">3-5 years</option>
                    <option value="5+ years">5+ years</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    Education Level
                  </label>
                  <select
                    className="select"
                    value={formData.education}
                    onChange={(e) => handleInputChange('education', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="High School">High School</option>
                    <option value="Bachelor's Degree">Bachelor Degree</option>
                    <option value="Master's Degree">Master Degree</option>
                    <option value="Bootcamp/Self-taught">Bootcamp/Self-taught</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    Financial Risk Tolerance
                  </label>
                  <select
                    className="select"
                    value={formData.financialRisk}
                    onChange={(e) => handleInputChange('financialRisk', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="Low">Low (need stable income)</option>
                    <option value="Medium">Medium (can take some risks)</option>
                    <option value="High">High (can try new ventures)</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                    Weekly Time Commitment
                  </label>
                  <select
                    className="select"
                    value={formData.timeCommitment}
                    onChange={(e) => handleInputChange('timeCommitment', e.target.value)}
                  >
                    <option value="">Select...</option>
                    <option value="5-10 hours">5-10 hours/week</option>
                    <option value="10-20 hours">10-20 hours/week</option>
                    <option value="20+ hours">20+ hours/week</option>
                    <option value="Full-time">Full-time (40+ hours)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
                  Target Industry (optional)
                </label>
                <input
                  className="input"
                  type="text"
                  placeholder="e.g., Tech, Healthcare, Finance, Education"
                  value={formData.targetIndustry}
                  onChange={(e) => handleInputChange('targetIndustry', e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setStep('welcome')}
                  style={{ flex: 1 }}
                >
                  Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={generateRoadmap}
                  disabled={
                    formData.skills.length === 0 ||
                    formData.interests.length === 0 ||
                    !formData.location ||
                    !formData.experience ||
                    !formData.financialRisk ||
                    !formData.timeCommitment
                  }
                  style={{ flex: 2 }}
                >
                  Generate My Roadmap <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'generating') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <div className="card text-center" style={{ maxWidth: '500px', padding: '48px 32px' }}>
          <div className="pulse" style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
            <Loader size={48} color="#667eea" />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '16px', color: '#1a202c' }}>
            Crafting Your Personalized Roadmap...
          </h2>
          <p style={{ color: '#718096', lineHeight: '1.6' }}>
            Analyzing your skills, location constraints, and market data to create a career path that actually works for YOU.
          </p>
        </div>
      </div>
    );
  }

  if (step === 'roadmap' && roadmap) {
    return (
      <div className="fade-in" style={{ minHeight: '100vh', padding: '40px 20px', paddingBottom: '80px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div className="card" style={{ marginBottom: '24px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
                  Your Personalized Career Roadmap
                </h1>
                <p style={{ opacity: 0.9, fontSize: '16px' }}>
                  {formData.location} • {formData.experience} • {formData.financialRisk} risk
                </p>
              </div>
              <button
                className="btn btn-secondary"
                onClick={() => setStep('welcome')}
                style={{ background: 'white', color: '#667eea' }}
              >
                Start Over
              </button>
            </div>
            <p style={{ fontSize: '16px', lineHeight: '1.6', opacity: 0.95 }}>
              {roadmap.summary}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <DollarSign size={20} color="#667eea" style={{ marginRight: '8px' }} />
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#718096' }}>Current Salary</h3>
              </div>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c' }}>
                {roadmap.currentSalary}
              </p>
            </div>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <Target size={20} color="#667eea" style={{ marginRight: '8px' }} />
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#718096' }}>Target Salary (18mo)</h3>
              </div>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#10b981' }}>
                {roadmap.targetSalary}
              </p>
            </div>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                <TrendingUp size={20} color="#667eea" style={{ marginRight: '8px' }} />
                <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#718096' }}>Industry Growth</h3>
              </div>
              <p style={{ fontSize: '24px', fontWeight: '700', color: '#1a202c' }}>
                {roadmap.growthRate}
              </p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px', border: '2px solid #667eea' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <Calendar size={24} color="#667eea" style={{ marginRight: '12px' }} />
              <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#1a202c' }}>
                Your Action Plan for This Month
              </h2>
            </div>
            <div style={{ background: '#f7fafc', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
              <div style={{ display: 'grid', gap: '12px' }}>
                <div>
                  <strong style={{ color: '#667eea' }}>Week 1:</strong>
                  <p style={{ marginTop: '4px', color: '#4a5568', margin: '4px 0 0 0' }}>{roadmap.thisMonth.week1}</p>
                </div>
                <div>
                  <strong style={{ color: '#667eea' }}>Week 2:</strong>
                  <p style={{ marginTop: '4px', color: '#4a5568', margin: '4px 0 0 0' }}>{roadmap.thisMonth.week2}</p>
                </div>
                <div>
                  <strong style={{ color: '#667eea' }}>Week 3:</strong>
                  <p style={{ marginTop: '4px', color: '#4a5568', margin: '4px 0 0 0' }}>{roadmap.thisMonth.week3}</p>
                </div>
                <div>
                  <strong style={{ color: '#667eea' }}>Week 4:</strong>
                  <p style={{ marginTop: '4px', color: '#4a5568', margin: '4px 0 0 0' }}>{roadmap.thisMonth.week4}</p>
                </div>
              </div>
            </div>
            <div style={{ background: '#eef2ff', padding: '12px', borderRadius: '8px', border: '1px solid #c7d2fe' }}>
              <p style={{ fontSize: '14px', color: '#4338ca', margin: 0 }}>
                <strong>Why this matters:</strong> {roadmap.thisMonth.why}
              </p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px', color: '#1a202c' }}>
              18-Month Career Progression
            </h2>
            <div className="timeline">
              {roadmap.stages.map((stage, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="card" style={{ marginLeft: '0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                      <div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1a202c', marginBottom: '4px' }}>
                          {stage.role}
                        </h3>
                        <span className="badge badge-info">{stage.timeline}</span>
                      </div>
                    </div>
                    <p style={{ color: '#4a5568', marginBottom: '16px', lineHeight: '1.6' }}>
                      {stage.description}
                    </p>
                    
                    <div style={{ marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
                        Key Actions:
                      </h4>
                      <ul style={{ paddingLeft: '20px', color: '#4a5568', lineHeight: '1.8', margin: 0 }}>
                        {stage.keyActions.map((action, i) => (
                          <li key={i}>{action}</li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
                          Skills to Learn:
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {stage.skills.map((skill, i) => (
                            <span key={i} className="badge badge-success">{skill}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
                          Companies Hiring:
                        </h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {stage.companies.map((company, i) => (
                            <span key={i} className="badge badge-warning">{company}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px', color: '#1a202c' }}>
              Recommended Resources
            </h2>
            <div style={{ display: 'grid', gap: '12px' }}>
              {roadmap.resources.map((resource, index) => (
                <div key={index} style={{ background: '#f7fafc', padding: '16px', borderRadius: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1a202c', marginBottom: '4px' }}>
                        {resource.title}
                      </h3>
                      <span className="badge badge-info" style={{ marginBottom: '8px', display: 'inline-block' }}>{resource.type}</span>
                      <p style={{ fontSize: '14px', color: '#4a5568', margin: 0 }}>
                        {resource.why}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ background: '#fef2f2', border: '1px solid #fecaca' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px', color: '#991b1b' }}>
              ⚠️ Red Flags to Avoid
            </h2>
            <ul style={{ paddingLeft: '20px', color: '#7f1d1d', lineHeight: '1.8', margin: 0 }}>
              {roadmap.redFlags.map((flag, index) => (
                <li key={index}>{flag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App;
