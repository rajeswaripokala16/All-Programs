import React, { useState, useEffect } from 'react';
import {
  Search, Briefcase, TrendingUp, Loader2, User, LogOut, Mail, Lock, UserPlus,
  Award, MapPin, DollarSign, Star, CheckCircle, Calendar, Plus, Edit, MessageSquare,
  Bell, Filter, X, Eye, Bookmark, BookmarkCheck, Send, Building, Users, FileText,
  Moon, Sun, Sparkles, Clock, Upload, MessageCircle, Calendar as CalendarIcon
} from 'lucide-react';

function App() {
  const [step, setStep] = useState('auth'); // auth → profile → dashboard
  const [userRole, setUserRole] = useState(null); // seeker/recruiter
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Auth forms
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });

  // Profile forms
  const [profile, setProfile] = useState({
    name: '', email: '', skills: [], experience: 0, company: '', phone: '', resume: ''
  });

  // Job related states
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ location: '', salary: '', skills: '' });
  const [selectedJob, setSelectedJob] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [calendarView, setCalendarView] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [chatMessages, setChatMessages] = useState({});
  const [activeChat, setActiveChat] = useState(null);
  const [companyProfiles, setCompanyProfiles] = useState({});
  const [resumeFile, setResumeFile] = useState(null);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [showChatModal, setShowChatModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showCompanyModal, setShowCompanyModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showInterviewForm, setShowInterviewForm] = useState(false);
  const [interviewForm, setInterviewForm] = useState({
    candidateId: '', jobId: '', date: '', time: '', notes: '', candidateName: '', jobTitle: ''
  });

  // Recruiter states
  const [postedJobs, setPostedJobs] = useState([]);
  const [jobForm, setJobForm] = useState({
    title: '', company: '', location: '', salary: '', description: '', requirements: '', skills: []
  });
  const [showJobForm, setShowJobForm] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedJobsData = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    const applicationsData = JSON.parse(localStorage.getItem('applications') || '[]');
    const postedJobsData = JSON.parse(localStorage.getItem('postedJobs') || '[]');
    const notificationsData = JSON.parse(localStorage.getItem('notifications') || '[]');
    const messagesData = JSON.parse(localStorage.getItem('messages') || '[]');
    const chatMessagesData = JSON.parse(localStorage.getItem('chatMessages') || '{}');

    setSavedJobs(savedJobsData);
    setApplications(applicationsData);
    setPostedJobs(postedJobsData);
    setNotifications(notificationsData);
    setMessages(messagesData);
    setChatMessages(chatMessagesData);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    localStorage.setItem('applications', JSON.stringify(applications));
    localStorage.setItem('postedJobs', JSON.stringify(postedJobs));
    localStorage.setItem('notifications', JSON.stringify(notifications));
    localStorage.setItem('messages', JSON.stringify(messages));
  }, [savedJobs, applications, postedJobs, notifications, messages]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const demoJobs = [
    { id: 1, title: 'Senior Frontend Developer', company: 'TechCorp', location: 'Remote', salary: 85000, score: 95, skills: ['React', 'TypeScript', 'Tailwind'], description: 'Build amazing user interfaces...', requirements: '3+ years experience...' },
    { id: 2, title: 'Full Stack Engineer', company: 'InnovateX', location: 'Bangalore', salary: 120000, score: 87, skills: ['React', 'Node.js', 'PostgreSQL'], description: 'Develop full stack applications...', requirements: '5+ years experience...' },
    { id: 3, title: 'AI/ML Specialist', company: 'DataWorks', location: 'Hyderabad', salary: 110000, score: 76, skills: ['Python', 'OpenCV', 'TensorFlow'], description: 'Work on cutting-edge AI projects...', requirements: 'Strong ML background...' },
    { id: 4, title: 'DevOps Engineer', company: 'CloudScale', location: 'Remote', salary: 95000, score: 68, skills: ['Docker', 'Kubernetes', 'AWS'], description: 'Manage cloud infrastructure...', requirements: 'DevOps experience...' },
    { id: 5, title: 'Product Manager', company: 'StartupXYZ', location: 'Mumbai', salary: 130000, score: 82, skills: ['Product Strategy', 'Analytics', 'Agile'], description: 'Lead product development...', requirements: 'MBA preferred...' },
    { id: 6, title: 'UX Designer', company: 'DesignHub', location: 'Delhi', salary: 70000, score: 71, skills: ['Figma', 'Adobe XD', 'User Research'], description: 'Create beautiful user experiences...', requirements: 'Portfolio required...' }
  ];

  useEffect(() => {
    setJobs(demoJobs);
  }, []);

  // Auth handlers
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setUser({ name: loginForm.email.split('@')[0], role: 'seeker' });
      setStep('profile');
      setLoading(false);
    }, 1500);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setUser({ name: registerForm.name, role: 'seeker' });
      setStep('profile');
      setLoading(false);
    }, 1500);
  };

  const createProfile = (e) => {
    e.preventDefault();
    setStep('dashboard');
  };

  const logout = () => {
    setStep('auth');
    setUser(null);
    setUserRole(null);
  };

  // Job handlers
  const getMatchColor = (score) => {
    if (score >= 90) return 'from-emerald-400 to-teal-500';
    if (score >= 75) return 'from-amber-400 to-orange-500';
    return 'from-rose-400 to-pink-500';
  };

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const applyToJob = (jobId) => {
    if (!applications.find(app => app.jobId === jobId)) {
      const newApplication = { jobId, status: 'Applied', date: new Date().toISOString() };
      setApplications([...applications, newApplication]);
      setNotifications([...notifications, { id: Date.now(), message: `Application submitted for ${jobs.find(j => j.id === jobId)?.title}`, type: 'success' }]);
    }
  };

  const postJob = (e) => {
    e.preventDefault();
    const newJob = { ...jobForm, id: Date.now(), postedBy: user.name };
    setPostedJobs([...postedJobs, newJob]);
    setJobForm({ title: '', company: '', location: '', salary: '', description: '', requirements: '', skills: [] });
    setShowJobForm(false);
    setNotifications([...notifications, { id: Date.now(), message: 'Job posted successfully!', type: 'success' }]);
  };

  // Generate job recommendations based on user profile
  const generateRecommendations = () => {
    if (!profile.skills || profile.skills.length === 0) return [];

    return jobs
      .map(job => {
        let score = 0;
        const userSkills = profile.skills.map(s => s.toLowerCase());
        const jobSkills = job.skills.map(s => s.toLowerCase());

        // Skill matching
        const matchingSkills = jobSkills.filter(skill => userSkills.includes(skill));
        score += (matchingSkills.length / jobSkills.length) * 60;

        // Experience matching
        if (profile.experience >= 3 && job.title.toLowerCase().includes('senior')) score += 20;
        else if (profile.experience >= 1 && job.title.toLowerCase().includes('junior')) score += 15;
        else if (profile.experience >= 5 && job.title.toLowerCase().includes('lead')) score += 25;

        // Salary preference (assuming user prefers jobs within their experience range)
        if (profile.experience >= 5 && job.salary >= 100000) score += 10;
        else if (profile.experience >= 3 && job.salary >= 70000) score += 10;
        else if (profile.experience < 3 && job.salary <= 80000) score += 10;

        return { ...job, recommendationScore: Math.min(100, Math.round(score)) };
      })
      .filter(job => job.recommendationScore >= 50)
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 6);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesSalary = !filters.salary || job.salary >= parseInt(filters.salary);
    const matchesSkills = !filters.skills || job.skills.some(skill => skill.toLowerCase().includes(filters.skills.toLowerCase()));
    return matchesSearch && matchesLocation && matchesSalary && matchesSkills;
  });

  // Update recommendations when profile changes
  useEffect(() => {
    if (profile.skills && profile.skills.length > 0) {
      setRecommendations(generateRecommendations());
    }
  }, [profile, jobs]);

  // STEPS
  if (step === 'auth') {
    return <AuthScreen loginForm={loginForm} setLoginForm={setLoginForm} registerForm={registerForm} setRegisterForm={setRegisterForm} handleLogin={handleLogin} handleRegister={handleRegister} loading={loading} setStep={setStep} />;
  }

  if (step === 'profile') {
    return <ProfileCreationScreen profile={profile} setProfile={setProfile} userRole={userRole} setUserRole={setUserRole} createProfile={createProfile} user={user} />;
  }

  if (userRole === 'recruiter') {
    return <RecruiterDashboard
      activeTab={activeTab} setActiveTab={setActiveTab}
      postedJobs={postedJobs} setPostedJobs={setPostedJobs}
      jobForm={jobForm} setJobForm={setJobForm}
      showJobForm={showJobForm} setShowJobForm={setShowJobForm}
      postJob={postJob}
      user={user} logout={logout}
      notifications={notifications} setNotifications={setNotifications}
      messages={messages} setMessages={setMessages}
      darkMode={darkMode} setDarkMode={setDarkMode}
    />;
  }

  return <JobSeekerDashboard
    activeTab={activeTab} setActiveTab={setActiveTab}
    jobs={filteredJobs} savedJobs={savedJobs} applications={applications}
    searchTerm={searchTerm} setSearchTerm={setSearchTerm}
    filters={filters} setFilters={setFilters}
    user={user} logout={logout}
    getMatchColor={getMatchColor}
    toggleSaveJob={toggleSaveJob}
    applyToJob={applyToJob}
    selectedJob={selectedJob} setSelectedJob={setSelectedJob}
    showJobModal={showJobModal} setShowJobModal={setShowJobModal}
    notifications={notifications} setNotifications={setNotifications}
    messages={messages} setMessages={setMessages}
    darkMode={darkMode} setDarkMode={setDarkMode}
  />;
}

// AUTH SCREEN (unchanged)
function AuthScreen({ loginForm, setLoginForm, registerForm, setRegisterForm, handleLogin, handleRegister, loading, setStep }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left - Branding */}
        <div className="text-center lg:text-left">
          <div className="w-28 h-28 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto lg:mx-0 mb-8 shadow-2xl">
            <Briefcase className="w-12 h-12 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-gray-100 dark:via-gray-200 dark:to-gray-300 bg-clip-text text-transparent mb-6 leading-tight">
            Job<span className="text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text">Match</span> Pro
          </h1>
          <div className="space-y-4 text-xl text-gray-600 dark:text-gray-300">
            <p>AI-powered skill matching</p>
            <p>95% accuracy • 10K+ jobs</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <p className="font-bold text-lg text-gray-900 dark:text-gray-100">4.9⭐</p>
            </div>
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="font-bold text-lg text-gray-900 dark:text-gray-100">#1 Portal</p>
            </div>
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <UserPlus className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="font-bold text-lg text-gray-900 dark:text-gray-100">50K+ Users</p>
            </div>
          </div>
        </div>

        {/* Right - Forms */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/50 dark:border-gray-700/50">
          <div className="mb-10">
            <h2 className="text-4xl font-black text-gray-900 mb-3">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="text-xl text-gray-600">{isLogin ? 'Sign in to continue' : 'Join 50K+ professionals'}</p>
          </div>

          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">Email Address</label>
                <div className="relative">
                  <Mail className="w-6 h-6 absolute left-4 top-5 text-gray-400" />
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={e => setLoginForm({...loginForm, email: e.target.value})}
                    className="w-full pl-16 pr-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50 transition-all duration-300 hover:border-gray-300"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">Password</label>
                <div className="relative">
                  <Lock className="w-6 h-6 absolute left-4 top-5 text-gray-400" />
                  <input
                    type="password"
                    value={loginForm.password}
                    onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full pl-16 pr-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50 transition-all duration-300 hover:border-gray-300"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 disabled:opacity-50 text-white py-6 px-8 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
              >
                {loading ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : 'Sign In'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">Full Name</label>
                <input
                  type="text"
                  value={registerForm.name}
                  onChange={e => setRegisterForm({...registerForm, name: e.target.value})}
                  className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200/50"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="email"
                  value={registerForm.email}
                  onChange={e => setRegisterForm({...registerForm, email: e.target.value})}
                  placeholder="Email"
                  className="px-6 py-5 rounded-3xl border-2 border-gray-200 focus:border-emerald-500"
                  required
                />
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={e => setRegisterForm({...registerForm, password: e.target.value})}
                  placeholder="Password"
                  className="px-6 py-5 rounded-3xl border-2 border-gray-200 focus:border-emerald-500"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-6 rounded-3xl font-black text-xl shadow-2xl">
                Create Account
              </button>
            </form>
          )}

          <div className="text-center mt-10 pt-8 border-t border-gray-200">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 hover:text-blue-700 font-semibold text-lg px-4 py-2 bg-blue-50 rounded-2xl transition-all hover:scale-105"
            >
              {isLogin ? 'Create New Account' : 'Already have account? Sign In'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// PROFILE CREATION (dark mode added)
function ProfileCreationScreen({ profile, setProfile, userRole, setUserRole, createProfile, user }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 to-emerald-900 dark:from-gray-100 dark:via-gray-200 dark:to-gray-300 bg-clip-text text-transparent mb-4">
            Profile Setup Complete!
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Choose your role and complete profile to unlock personalized job matches</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Role Selection */}
          <div className="bg-white rounded-3xl shadow-2xl p-12 border border-white/50">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Choose Your Role</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => setUserRole('seeker')}
                className={`group p-8 rounded-3xl border-4 transition-all duration-300 hover:scale-105 hover:shadow-3xl ${
                  userRole === 'seeker' 
                    ? 'border-emerald-400 bg-emerald-50 shadow-2xl' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${
                    userRole === 'seeker' ? 'bg-emerald-500' : 'bg-blue-500'
                  }`}>
                    <UserPlus className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Job Seeker</h3>
                    <p className="text-lg text-gray-600">Find your dream job with AI matching</p>
                  </div>
                </div>
                {userRole === 'seeker' && <div className="w-full h-1 bg-emerald-500 rounded-full" />}
              </button>
              
              <button
                onClick={() => setUserRole('recruiter')}
                className={`group p-8 rounded-3xl border-4 transition-all duration-300 hover:scale-105 hover:shadow-3xl ${
                  userRole === 'recruiter' 
                    ? 'border-purple-400 bg-purple-50 shadow-2xl' 
                    : 'border-gray-200 hover:border-purple-300'
                }`}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${
                    userRole === 'recruiter' ? 'bg-purple-500' : 'bg-purple-500'
                  }`}>
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Recruiter</h3>
                    <p className="text-lg text-gray-600">Find top talent for your company</p>
                  </div>
                </div>
                {userRole === 'recruiter' && <div className="w-full h-1 bg-purple-500 rounded-full" />}
              </button>
            </div>
          </div>

          {/* Profile Form */}
          {userRole && (
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/50">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {userRole === 'seeker' ? 'Job Seeker Profile' : 'Company Profile'}
              </h2>
              <form onSubmit={createProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-lg font-semibold mb-4">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={e => setProfile({...profile, name: e.target.value})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Phone</label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={e => setProfile({...profile, phone: e.target.value})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                
                {userRole === 'seeker' && (
                  <>
                    <div>
                      <label className="block text-lg font-semibold mb-4">Skills (comma separated)</label>
                      <input
                        type="text"
                        value={profile.skills.join(', ')}
                        onChange={e => setProfile({...profile, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200/50"
                        placeholder="React, Node.js, Python, JavaScript, Docker"
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-semibold mb-4">Experience (years)</label>
                      <input
                        type="number"
                        value={profile.experience}
                        onChange={e => setProfile({...profile, experience: parseInt(e.target.value) || 0})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200/50"
                        min="0"
                      />
                    </div>
                  </>
                )}
                
                {userRole === 'recruiter' && (
                  <div>
                    <label className="block text-lg font-semibold mb-4">Company Name</label>
                    <input
                      type="text"
                      value={profile.company}
                      onChange={e => setProfile({...profile, company: e.target.value})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                      placeholder="TechCorp Solutions"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white py-6 px-8 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300"
                >
                  <CheckCircle className="w-7 h-7 inline mr-3" />
                  Complete Profile & Enter Dashboard
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// JOB SEEKER DASHBOARD (enhanced)
function JobSeekerDashboard({
  activeTab, setActiveTab, jobs, savedJobs, applications, searchTerm, setSearchTerm,
  filters, setFilters, user, logout, getMatchColor, toggleSaveJob, applyToJob,
  selectedJob, setSelectedJob, showJobModal, setShowJobModal, notifications, setNotifications, messages, setMessages, darkMode, setDarkMode,
  chatMessages, setChatMessages, activeChat, setActiveChat, newMessage, setNewMessage, isTyping, setIsTyping
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-blue-900 dark:from-gray-100 dark:to-blue-100 bg-clip-text text-transparent">
                  JobMatch Pro
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">Welcome back, {user.name}! 👋</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-3 bg-gray-100 dark:bg-gray-700 rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                {notifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{notifications.length}</span>}
              </button>
              <button onClick={() => setDarkMode(!darkMode)} className="p-3 bg-gray-100 dark:bg-gray-700 rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                {darkMode ? <Sun className="w-6 h-6 text-yellow-500" /> : <Moon className="w-6 h-6 text-gray-600 dark:text-gray-300" />}
              </button>
              <div className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/50 dark:to-purple-900/50 rounded-2xl border border-blue-100 dark:border-blue-800">
                <User className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold text-gray-900 dark:text-gray-100">{user.name}</span>
              </div>
              <button onClick={logout} className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Search and Filters */}
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1 relative">
              <Search className="w-6 h-6 absolute left-4 top-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs, companies, skills..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50"
              />
            </div>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={e => setFilters({...filters, location: e.target.value})}
                className="px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Min Salary"
                value={filters.salary}
                onChange={e => setFilters({...filters, salary: e.target.value})}
                className="px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Skills"
                value={filters.skills}
                onChange={e => setFilters({...filters, skills: e.target.value})}
                className="px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-emerald-600">{jobs.length}</p>
                <p className="text-lg font-semibold text-gray-700">New Matches</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-blue-600">95%</p>
                <p className="text-lg font-semibold text-gray-700">Match Rate</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-purple-600">{savedJobs.length}</p>
                <p className="text-lg font-semibold text-gray-700">Saved Jobs</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-orange-600">{applications.length}</p>
                <p className="text-lg font-semibold text-gray-700">Applications</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-2 mb-12 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'matches', label: `All Matches (${jobs.length})`, icon: Star },
            { id: 'applications', label: `Applications (${applications.length})`, icon: Calendar },
            { id: 'saved', label: `Saved Jobs (${savedJobs.length})`, icon: Bookmark },
            { id: 'messages', label: `Messages (${messages.length})`, icon: MessageSquare },
            { id: 'profile', label: 'My Profile', icon: User }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-3 px-8 py-5 rounded-2xl font-bold transition-all mx-1 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl -translate-y-1'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50 hover:shadow-lg hover:-translate-y-0.5'
              }`}
            >
              <tab.icon className="w-6 h-6" />
              <span>{tab.label}</span>
            </button>
          ))}
          <button
            onClick={() => setActiveTab('calendar')}
            className={`flex items-center space-x-3 px-8 py-5 rounded-2xl font-bold transition-all mx-1 whitespace-nowrap ${
              activeTab === 'calendar'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl -translate-y-1'
                : 'text-gray-600 hover:text-gray-900 hover:bg-white/50 hover:shadow-lg hover:-translate-y-0.5'
            }`}
          >
            <CalendarIcon className="w-6 h-6" />
            <span>Calendar</span>
          </button>
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {activeTab === 'dashboard' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
                  🎯 Your Perfect Matches
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                  {jobs.slice(0, 4).map(job => (
                    <JobCard key={job.id} job={job} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
                  ))}
                </div>
                <div className="mt-12 pt-12 border-t border-gray-200 text-center">
                  <button onClick={() => setActiveTab('matches')} className="inline-flex items-center space-x-3 px-12 py-5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1">
                    <Plus className="w-6 h-6" />
                    <span>View All Matches</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'matches' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent">
                    All Job Matches
                  </h2>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-semibold">
                      <Star className="w-5 h-5" />
                      <span>95% Match Rate</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {jobs.map(job => (
                    <JobCard key={job.id} job={job} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-amber-900 bg-clip-text text-transparent">
                  Saved Jobs
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {jobs.filter(job => savedJobs.includes(job.id)).map(job => (
                    <JobCard key={job.id} job={job} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-orange-900 bg-clip-text text-transparent">
                  My Applications
                </h2>
                <div className="space-y-6">
                  {applications.map(app => {
                    const job = jobs.find(j => j.id === app.jobId);
                    return (
                      <div key={app.jobId} className="bg-gradient-to-r from-white to-gray-50 rounded-3xl p-8 shadow-xl border border-gray-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">{job?.title}</h3>
                            <p className="text-lg text-gray-600">{job?.company}</p>
                            <p className="text-sm text-gray-500">Applied on {new Date(app.date).toLocaleDateString()}</p>
                          </div>
                          <div className={`px-6 py-3 rounded-2xl text-white font-semibold ${app.status === 'Applied' ? 'bg-blue-500' : app.status === 'Interview' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                            {app.status}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent">
                    Messages
                  </h2>
                  <button
                    onClick={() => setShowChatModal(true)}
                    className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-semibold hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>New Message</span>
                  </button>
                </div>
                <div className="space-y-6">
                  {Object.keys(chatMessages).length === 0 ? (
                    <div className="text-center py-12">
                      <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-xl text-gray-500">No conversations yet</p>
                      <p className="text-gray-400">Start a conversation with recruiters or candidates</p>
                    </div>
                  ) : (
                    Object.entries(chatMessages).map(([contactId, conversation]) => {
                      const lastMessage = conversation.messages[conversation.messages.length - 1];
                      const contactName = contactId.startsWith('recruiter_') ? `Recruiter ${contactId.split('_')[1]}` : `Candidate ${contactId.split('_')[1]}`;
                      return (
                        <div
                          key={contactId}
                          onClick={() => { setActiveChat(contactId); setShowChatModal(true); }}
                          className="bg-gradient-to-r from-white to-blue-50 rounded-3xl p-8 shadow-xl border border-blue-200 cursor-pointer hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                                <User className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-gray-900">{contactName}</h3>
                                <p className="text-gray-600 truncate max-w-md">{lastMessage?.text || 'No messages yet'}</p>
                                <p className="text-sm text-gray-500">{lastMessage ? new Date(lastMessage.timestamp).toLocaleDateString() : ''}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              {conversation.unread > 0 && (
                                <div className="bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center mb-2">
                                  {conversation.unread}
                                </div>
                              )}
                              <MessageCircle className="w-6 h-6 text-blue-500" />
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-green-900 bg-clip-text text-transparent">
                  My Profile
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-lg font-semibold mb-4">Full Name</label>
                    <input type="text" value={user.name} className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl" readOnly />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Email</label>
                    <input type="email" value={`${user.name}@example.com`} className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl" readOnly />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Skills</label>
                    <input type="text" value="React, JavaScript, Node.js" className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl" />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Experience</label>
                    <input type="number" value="3" className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl" />
                  </div>
                </div>
                <button className="mt-8 px-12 py-5 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all">
                  Update Profile
                </button>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-orange-900 bg-clip-text text-transparent">
                    📅 Calendar View
                  </h2>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setCalendarView('month')}
                      className={`px-6 py-3 rounded-2xl font-semibold transition-all ${calendarView === 'month' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Month
                    </button>
                    <button
                      onClick={() => setCalendarView('week')}
                      className={`px-6 py-3 rounded-2xl font-semibold transition-all ${calendarView === 'week' ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      Week
                    </button>
                  </div>
                </div>

                {/* Calendar Header */}
                <div className="flex items-center justify-between mb-8">
                  <button
                    onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1))}
                    className="p-3 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-all"
                  >
                    ←
                  </button>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h3>
                  <button
                    onClick={() => setSelectedDate(new Date(selectedDate.getFullYear(), selectedDate.getMonth() + 1, 1))}
                    className="p-3 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-all"
                  >
                    →
                  </button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-4 mb-8">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="p-4 text-center font-bold text-gray-600">
                      {day}
                    </div>
                  ))}

                  {Array.from({ length: 42 }, (_, i) => {
                    const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i - selectedDate.getDay() + 1);
                    const isCurrentMonth = date.getMonth() === selectedDate.getMonth();
                    const isToday = date.toDateString() === new Date().toDateString();

                    // Mock events for demonstration
                    const dayEvents = [
                      ...applications.filter(app => {
                        const appDate = new Date(app.date);
                        return appDate.toDateString() === date.toDateString();
                      }).map(app => ({ ...app, type: 'application' })),
                      ...interviews.filter(int => {
                        const intDate = new Date(int.date);
                        return intDate.toDateString() === date.toDateString();
                      }).map(int => ({ ...int, type: 'interview' }))
                    ];

                    return (
                      <div
                        key={i}
                        className={`min-h-[120px] p-4 border rounded-2xl transition-all hover:shadow-lg ${
                          isCurrentMonth ? 'bg-white border-gray-200' : 'bg-gray-50 border-gray-100'
                        } ${isToday ? 'ring-2 ring-orange-400' : ''}`}
                      >
                        <div className={`text-lg font-semibold mb-2 ${isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}`}>
                          {date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {dayEvents.slice(0, 3).map((event, idx) => (
                            <div
                              key={idx}
                              className={`text-xs px-2 py-1 rounded-lg font-semibold ${
                                event.type === 'application' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                              }`}
                            >
                              {event.type === 'application' ? 'App' : 'Int'}
                            </div>
                          ))}
                          {dayEvents.length > 3 && (
                            <div className="text-xs text-gray-500 font-semibold">
                              +{dayEvents.length - 3} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Upcoming Events */}
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-3xl p-8 border border-orange-200">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">📋 Upcoming Events</h3>
                  <div className="space-y-4">
                    {applications.slice(0, 5).map(app => {
                      const job = jobs.find(j => j.id === app.jobId);
                      return (
                        <div key={app.jobId} className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-lg border border-orange-100">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center">
                              <Calendar className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-gray-900">Application Deadline</h4>
                              <p className="text-gray-600">{job?.title} at {job?.company}</p>
                              <p className="text-sm text-gray-500">Applied on {new Date(app.date).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`px-4 py-2 rounded-2xl text-sm font-semibold ${app.status === 'Applied' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                              {app.status}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {interviews.slice(0, 5).map(int => (
                      <div key={int.id} className="flex items-center justify-between bg-white rounded-2xl p-6 shadow-lg border border-green-100">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center">
                            <Clock className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-gray-900">Interview Scheduled</h4>
                            <p className="text-gray-600">{int.company} - {int.position}</p>
                            <p className="text-sm text-gray-500">{new Date(int.date).toLocaleDateString()} at {int.time}</p>
                          </div>
                        </div>
                        <button className="px-6 py-3 bg-green-500 text-white rounded-2xl font-semibold hover:bg-green-600 transition-all">
                          Join Meeting
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white p-8 rounded-3xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">💎 Premium Features</h3>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>Unlimited Applications</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>AI Interview Prep</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>Priority Matching</span>
                </li>
              </ul>
              <button className="w-full mt-8 bg-white/20 backdrop-blur-sm text-white py-4 px-6 rounded-2xl font-bold border-2 border-white/30 hover:bg-white/30 transition-all">
                Upgrade Now
              </button>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
              <h4 className="text-xl font-bold mb-6 text-gray-900">Quick Actions</h4>
              <div className="space-y-4">
                <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-400 to-teal-500 text-white rounded-2xl font-semibold hover:from-emerald-500 hover:to-teal-600 shadow-lg hover:shadow-xl transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Post Resume Update</span>
                </button>
                <button onClick={() => setActiveTab('matches')} className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-2xl font-semibold hover:from-blue-500 hover:to-indigo-600 shadow-lg hover:shadow-xl transition-all">
                  <Search className="w-5 h-5" />
                  <span>Browse All Jobs</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Job Modal */}
      {showJobModal && selectedJob && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-12 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-4xl font-black text-gray-900">{selectedJob.title}</h2>
              <button onClick={() => setShowJobModal(false)} className="p-3 bg-gray-100 rounded-2xl hover:bg-gray-200">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className={`inline-flex items-center px-6 py-3 rounded-2xl text-sm font-bold text-white mb-6 shadow-2xl ${getMatchColor(selectedJob.score)}`}>
                  {selectedJob.score}% Match
                </div>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Building className="w-6 h-6 text-gray-500" />
                    <span className="text-lg">{selectedJob.company}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <MapPin className="w-6 h-6 text-gray-500" />
                    <span className="text-lg">{selectedJob.location}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <DollarSign className="w-6 h-6 text-gray-500" />
                    <span className="text-lg">₹{selectedJob.salary.toLocaleString()}+ / month</span>
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold mb-4">Skills Required</h3>
                  <div className="flex flex-wrap gap-3">
                    {selectedJob.skills.map((skill, idx) => (
                      <span key={idx} className="px-5 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 font-semibold rounded-2xl text-lg">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Job Description</h3>
                <p className="text-gray-600 mb-6">{selectedJob.description}</p>
                <h3 className="text-2xl font-bold mb-4">Requirements</h3>
                <p className="text-gray-600">{selectedJob.requirements}</p>
                <div className="mt-8 flex gap-4">
                  <button onClick={() => { applyToJob(selectedJob.id); setShowJobModal(false); }} className="flex-1 bg-gradient-to-r from-blue-600 to-purple-700 text-white py-4 px-6 rounded-3xl font-bold shadow-2xl hover:shadow-3xl transition-all">
                    Apply Now
                  </button>
                  <button onClick={() => { toggleSaveJob(selectedJob.id); }} className={`p-4 rounded-3xl font-bold shadow-2xl ${savedJobs.includes(selectedJob.id) ? 'bg-yellow-500 text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {savedJobs.includes(selectedJob.id) ? <BookmarkCheck className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChatModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
            <div className="flex items-center justify-between p-8 border-b border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-gray-900">
                    {activeChat ? (activeChat.startsWith('recruiter_') ? `Recruiter ${activeChat.split('_')[1]}` : `Candidate ${activeChat.split('_')[1]}`) : 'New Conversation'}
                  </h2>
                  {isTyping && <p className="text-sm text-gray-500">Typing...</p>}
                </div>
              </div>
              <button onClick={() => { setShowChatModal(false); setActiveChat(null); setNewMessage(''); }} className="p-3 bg-gray-100 rounded-2xl hover:bg-gray-200">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {activeChat && chatMessages[activeChat] ? (
                chatMessages[activeChat].messages.map((message, idx) => (
                  <div key={idx} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-md px-6 py-4 rounded-3xl shadow-lg ${message.sender === 'me' ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                      <p className="text-lg">{message.text}</p>
                      <p className={`text-sm mt-2 ${message.sender === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-xl text-gray-500">Start a new conversation</p>
                  <p className="text-gray-400">Select a contact or start messaging someone new</p>
                </div>
              )}
            </div>

            <div className="p-8 border-t border-gray-200">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-6 py-4 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200/50"
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Send className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// RECRUITER DASHBOARD
function RecruiterDashboard({ activeTab, setActiveTab, postedJobs, setPostedJobs, jobForm, setJobForm, showJobForm, setShowJobForm, postJob, user, logout, notifications, setNotifications, messages, setMessages, darkMode, setDarkMode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Header */}
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Building className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-purple-900 dark:from-gray-100 dark:to-purple-100 bg-clip-text text-transparent">
                  Recruiter Portal
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300">Welcome back, {user.name}! 👋</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-3 bg-gray-100 dark:bg-gray-700 rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                <Bell className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                {notifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{notifications.length}</span>}
              </button>
              <button onClick={() => setDarkMode(!darkMode)} className="p-3 bg-gray-100 dark:bg-gray-700 rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                {darkMode ? <Sun className="w-6 h-6 text-yellow-500" /> : <Moon className="w-6 h-6 text-gray-600 dark:text-gray-300" />}
              </button>
              <div className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/50 dark:to-pink-900/50 rounded-2xl border border-purple-100 dark:border-purple-800">
                <User className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                <span className="font-semibold text-gray-900 dark:text-gray-100">{user.name}</span>
              </div>
              <button onClick={logout} className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 dark:border-gray-700/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-purple-600 dark:text-purple-400">{postedJobs.length}</p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Posted Jobs</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 dark:border-gray-700/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-blue-600 dark:text-blue-400">24</p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Applications</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 dark:border-gray-700/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-emerald-600 dark:text-emerald-400">{messages.length}</p>
                <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">Messages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-2 mb-12 overflow-x-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'jobs', label: `My Jobs (${postedJobs.length})`, icon: Briefcase },
            { id: 'post', label: 'Post Job', icon: Plus },
            { id: 'candidates', label: 'Candidates', icon: Users },
            { id: 'messages', label: `Messages (${messages.length})`, icon: MessageSquare },
            { id: 'profile', label: 'Company Profile', icon: Building }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); if (tab.id === 'post') setShowJobForm(true); }}
              className={`flex items-center space-x-3 px-8 py-5 rounded-2xl font-bold transition-all mx-1 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-xl -translate-y-1'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-white/50 dark:hover:bg-gray-700/50 hover:shadow-lg hover:-translate-y-0.5'
              }`}
            >
              <tab.icon className="w-6 h-6" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent">
                  Recruiter Dashboard
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {postedJobs.slice(0, 4).map(job => (
                    <div key={job.id} className="bg-gradient-to-r from-white to-purple-50 rounded-3xl p-8 shadow-xl border border-purple-200">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{job.title}</h3>
                      <p className="text-gray-600 mb-4">{job.company}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-purple-600">12 Applications</span>
                        <button className="px-6 py-3 bg-purple-500 text-white rounded-2xl font-semibold hover:bg-purple-600">
                          View Candidates
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'jobs' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent">
                  My Posted Jobs
                </h2>
                <div className="space-y-6">
                  {postedJobs.map(job => (
                    <div key={job.id} className="bg-gradient-to-r from-white to-purple-50 rounded-3xl p-8 shadow-xl border border-purple-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                          <p className="text-gray-600">{job.company} • {job.location}</p>
                          <p className="text-sm text-gray-500">Posted on {new Date().toLocaleDateString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-purple-600">8 Applications</p>
                          <button className="px-6 py-3 bg-purple-500 text-white rounded-2xl font-semibold hover:bg-purple-600 mt-2">
                            Manage
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showJobForm && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent">
                    Post New Job
                  </h2>
                  <button onClick={() => setShowJobForm(false)} className="p-3 bg-gray-100 rounded-2xl hover:bg-gray-200">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <form onSubmit={postJob} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-lg font-semibold mb-4">Job Title</label>
                      <input
                        type="text"
                        value={jobForm.title}
                        onChange={e => setJobForm({...jobForm, title: e.target.value})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-semibold mb-4">Company</label>
                      <input
                        type="text"
                        value={jobForm.company}
                        onChange={e => setJobForm({...jobForm, company: e.target.value})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-semibold mb-4">Location</label>
                      <input
                        type="text"
                        value={jobForm.location}
                        onChange={e => setJobForm({...jobForm, location: e.target.value})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-lg font-semibold mb-4">Salary (₹)</label>
                      <input
                        type="number"
                        value={jobForm.salary}
                        onChange={e => setJobForm({...jobForm, salary: e.target.value})}
                        className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Skills (comma separated)</label>
                    <input
                      type="text"
                      value={jobForm.skills.join(', ')}
                      onChange={e => setJobForm({...jobForm, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                      placeholder="React, Node.js, Python"
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Job Description</label>
                    <textarea
                      value={jobForm.description}
                      onChange={e => setJobForm({...jobForm, description: e.target.value})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                      rows="4"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold mb-4">Requirements</label>
                    <textarea
                      value={jobForm.requirements}
                      onChange={e => setJobForm({...jobForm, requirements: e.target.value})}
                      className="w-full px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200/50"
                      rows="4"
                      required
                    />
                  </div>
                  <button type="submit" className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white py-6 px-8 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300">
                    Post Job
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'candidates' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
                  Candidate Applications
                </h2>
                <div className="space-y-6">
                  {Array.from({length: 8}, (_, i) => (
                    <div key={i} className="bg-gradient-to-r from-white to-blue-50 rounded-3xl p-8 shadow-xl border border-blue-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">John Doe {i+1}</h3>
                          <p className="text-gray-600">Applied for Senior Frontend Developer</p>
                          <p className="text-sm text-gray-500">95% match • 5 years experience</p>
                        </div>
                        <div className="flex gap-4">
                          <button className="px-6 py-3 bg-green-500 text-white rounded-2xl font-semibold hover:bg-green-600">
                            View Profile
                          </button>
                          <button className="px-6 py-3 bg-blue-500 text-white rounded-2xl font-semibold hover:bg-blue-600">
                            Message
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent">
                  Messages
                </h2>
                <div className="space-y-6">
                  {messages.map(msg => (
                    <div key={msg.id} className="bg-gradient-to-r from-white to-indigo-50 rounded-3xl p-8 shadow-xl border border-indigo-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{msg.from}</h3>
                          <p className="text-gray-600">{msg.message}</p>
                        </div>
                        <button className="px-6 py-3 bg-indigo-500 text-white rounded-2xl font-semibold hover:bg-indigo-600">
                          Reply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-8 rounded-3xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">🚀 Premium Features</h3>
              <ul className="space-y-3 text-purple-100">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>Advanced Analytics</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>Bulk Messaging</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6" />
                  <span>Priority Support</span>
                </li>
              </ul>
              <button className="w-full mt-8 bg-white/20 backdrop-blur-sm text-white py-4 px-6 rounded-2xl font-bold border-2 border-white/30 hover:bg-white/30 transition-all">
                Upgrade Now
              </button>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50">
              <h4 className="text-xl font-bold mb-6 text-gray-900">Quick Actions</h4>
              <div className="space-y-4">
                <button onClick={() => { setActiveTab('post'); setShowJobForm(true); }} className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-2xl font-semibold hover:from-purple-500 hover:to-pink-600 shadow-lg hover:shadow-xl transition-all">
                  <Plus className="w-5 h-5" />
                  <span>Post New Job</span>
                </button>
                <button onClick={() => setActiveTab('candidates')} className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-2xl font-semibold hover:from-blue-500 hover:to-indigo-600 shadow-lg hover:shadow-xl transition-all">
                  <Users className="w-5 h-5" />
                  <span>View Candidates</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// JOB CARD COMPONENT (enhanced)
function JobCard({ job, getMatchColor, toggleSaveJob, savedJobs, applyToJob, applications, setSelectedJob, setShowJobModal }) {
  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-3xl border border-white/50 overflow-hidden hover:-translate-y-4 transition-all duration-500 hover:border-blue-200">
      <div className="p-10">
        {/* Match Badge */}
        <div className={`inline-flex items-center px-6 py-3 rounded-2xl text-sm font-bold text-white mb-8 shadow-2xl transform group-hover:scale-105 transition-all duration-300 ${getMatchColor(job.score)}`}>
          {job.score}% Match
        </div>

        {/* Job Title */}
        <h3 className="text-3xl font-black text-gray-900 mb-6 group-hover:text-blue-600 transition-all duration-300 line-clamp-2">
          {job.title}
        </h3>

        {/* Company & Location */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4 text-gray-600">
            <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl">
              <Briefcase className="w-5 h-5 text-gray-500" />
              <span className="font-semibold text-gray-900">{job.company}</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>{job.location}</span>
            </div>
          </div>
        </div>

        {/* Salary */}
        <div className="flex items-center mb-10">
          <DollarSign className="w-7 h-7 text-emerald-600 mr-3" />
          <span className="text-3xl font-black text-emerald-600">₹{job.salary.toLocaleString()}+</span>
          <span className="ml-2 text-lg text-gray-600 font-semibold">/ month</span>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {job.skills.slice(0, 4).map((skill, idx) => (
            <span key={idx} className="px-5 py-3 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 font-semibold rounded-2xl text-lg border border-blue-200 hover:bg-blue-200 transition-all cursor-pointer">
              {skill}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button onClick={() => { setSelectedJob(job); setShowJobModal(true); }} className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white py-4 px-6 rounded-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300">
            <Eye className="w-5 h-5" />
            <span>View Details</span>
          </button>
          <button onClick={() => toggleSaveJob(job.id)} className={`p-4 rounded-3xl font-bold shadow-lg transition-all duration-300 ${savedJobs.includes(job.id) ? 'bg-yellow-500 text-white hover:bg-yellow-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {savedJobs.includes(job.id) ? <BookmarkCheck className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
          </button>
        </div>

        {/* Apply Button */}
        <button
          onClick={() => applyToJob(job.id)}
          disabled={applications.some(app => app.jobId === job.id)}
          className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed text-white py-6 px-8 rounded-3xl font-black text-xl shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 transition-all duration-300 group-hover:scale-[1.02]"
        >
          {applications.some(app => app.jobId === job.id) ? 'Applied ✓' : 'Apply Now ✨'}
        </button>
      </div>
    </div>
  );
}

export default App;