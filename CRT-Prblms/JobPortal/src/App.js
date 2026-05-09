import React, { useState, useEffect } from 'react';
import {
  Search, Briefcase, TrendingUp, Loader2, User, LogOut, Mail, Lock, UserPlus,
  Award, MapPin, DollarSign, Star, CheckCircle, Calendar, Plus, Edit, MessageSquare,
  Bell, Filter, X, Eye, Bookmark, BookmarkCheck, Send, Building, Users, FileText
} from 'lucide-react';

function App() {
  const [step, setStep] = useState('auth'); // auth → profile → dashboard
  const [userRole, setUserRole] = useState(null); // seeker/recruiter
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);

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
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ location: '', salary: '', skills: '' });
  const [selectedJob, setSelectedJob] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [showChatModal, setShowChatModal] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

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
    const conversationsData = JSON.parse(localStorage.getItem('conversations') || '[]');

    setSavedJobs(savedJobsData);
    setApplications(applicationsData);
    setPostedJobs(postedJobsData);
    setNotifications(notificationsData);
    setMessages(messagesData);
    setConversations(conversationsData);
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    localStorage.setItem('applications', JSON.stringify(applications));
    localStorage.setItem('postedJobs', JSON.stringify(postedJobs));
    localStorage.setItem('notifications', JSON.stringify(notifications));
    localStorage.setItem('messages', JSON.stringify(messages));
    localStorage.setItem('conversations', JSON.stringify(conversations));
  }, [savedJobs, applications, postedJobs, notifications, messages, conversations]);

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
      const newApplication = { jobId, status: 'Applied', date: new Date().toISOString(), applicantName: user.name, applicantId: Date.now() };
      setApplications([...applications, newApplication]);
      setNotifications([...notifications, { id: Date.now(), message: `Application submitted for ${jobs.find(j => j.id === jobId)?.title}`, type: 'success' }]);
    }
  };

  const updateApplicationStatus = (applicantId, newStatus) => {
    setApplications(applications.map(app => 
      app.applicantId === applicantId ? { ...app, status: newStatus } : app
    ));
    setNotifications([...notifications, { id: Date.now(), message: `Application status updated to ${newStatus}`, type: 'info' }]);
  };

  const postJob = (e) => {
    e.preventDefault();
    const newJob = { ...jobForm, id: Date.now(), postedBy: user.name };
    setPostedJobs([...postedJobs, newJob]);
    setJobForm({ title: '', company: '', location: '', salary: '', description: '', requirements: '', skills: [] });
    setShowJobForm(false);
    setNotifications([...notifications, { id: Date.now(), message: 'Job posted successfully!', type: 'success' }]);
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

  // Message handlers
  const startConversation = (withUser) => {
    const newConversation = {
      id: Date.now(),
      with: withUser,
      messages: []
    };
    setConversations([...conversations, newConversation]);
    setSelectedConversation(newConversation);
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message = {
      id: Date.now(),
      sender: user.name,
      text: newMessage.trim(),
      timestamp: new Date().toISOString()
    };

    const updatedConversations = conversations.map(conv =>
      conv.id === selectedConversation.id
        ? { ...conv, messages: [...conv.messages, message] }
        : conv
    );

    setConversations(updatedConversations);
    setSelectedConversation(updatedConversations.find(conv => conv.id === selectedConversation.id));
    setNewMessage('');

    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      // Simulate a response
      const responseMessage = {
        id: Date.now() + 1,
        sender: selectedConversation.with,
        text: `Thanks for your message! This is a simulated response from ${selectedConversation.with}.`,
        timestamp: new Date().toISOString()
      };

      const updatedWithResponse = updatedConversations.map(conv =>
        conv.id === selectedConversation.id
          ? { ...conv, messages: [...conv.messages, responseMessage] }
          : conv
      );

      setConversations(updatedWithResponse);
      setSelectedConversation(updatedWithResponse.find(conv => conv.id === selectedConversation.id));
    }, 2000);
  };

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
      jobs={jobs}
      applications={applications}
      updateApplicationStatus={updateApplicationStatus}
      user={user} logout={logout}
      notifications={notifications} setNotifications={setNotifications}
      messages={messages} setMessages={setMessages}
    />;
  }

  return <JobSeekerDashboard
    activeTab={activeTab} setActiveTab={setActiveTab}
    jobs={filteredJobs} savedJobs={savedJobs} applications={applications}
    searchTerm={searchTerm} setSearchTerm={setSearchTerm}
    filters={filters} setFilters={setFilters}
    user={user} profile={profile} logout={logout}
    getMatchColor={getMatchColor}
    toggleSaveJob={toggleSaveJob}
    applyToJob={applyToJob}
    selectedJob={selectedJob} setSelectedJob={setSelectedJob}
    showJobModal={showJobModal} setShowJobModal={setShowJobModal}
    notifications={notifications} setNotifications={setNotifications}
    messages={messages} setMessages={setMessages}
    conversations={conversations} setConversations={setConversations}
    selectedConversation={selectedConversation} setSelectedConversation={setSelectedConversation}
    showChatModal={showChatModal} setShowChatModal={setShowChatModal}
    newMessage={newMessage} setNewMessage={setNewMessage}
    isTyping={isTyping} setIsTyping={setIsTyping}
    startConversation={startConversation}
    sendMessage={sendMessage}
  />;
}

// AUTH SCREEN (unchanged)
function AuthScreen({ loginForm, setLoginForm, registerForm, setRegisterForm, handleLogin, handleRegister, loading, setStep }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left - Branding */}
        <div className="text-center lg:text-left">
          <div className="w-28 h-28 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto lg:mx-0 mb-8 shadow-2xl">
            <Briefcase className="w-12 h-12 text-white drop-shadow-lg" />
          </div>
          <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6 leading-tight">
            Job<span className="text-transparent bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text">Match</span> Pro
          </h1>
          <div className="space-y-4 text-xl text-gray-600">
            <p>AI-powered skill matching</p>
            <p>95% accuracy • 10K+ jobs</p>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
              <p className="font-bold text-lg">4.9⭐</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <Award className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <p className="font-bold text-lg">#1 Portal</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl shadow-lg text-center">
              <UserPlus className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="font-bold text-lg">50K+ Users</p>
            </div>
          </div>
        </div>

        {/* Right - Forms */}
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-12 border border-white/50">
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
                <input type="email" placeholder="Email" className="px-6 py-5 rounded-3xl border-2 border-gray-200 focus:border-emerald-500" />
                <input type="password" placeholder="Password" className="px-6 py-5 rounded-3xl border-2 border-gray-200 focus:border-emerald-500" />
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

// PROFILE CREATION (unchanged)
function ProfileCreationScreen({ profile, setProfile, userRole, setUserRole, createProfile, user }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-24 h-24 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-black bg-gradient-to-r from-gray-900 to-emerald-900 bg-clip-text text-transparent mb-4">
            Profile Setup Complete!
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose your role and complete profile to unlock personalized job matches</p>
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
  filters, setFilters, user, profile, logout, getMatchColor, toggleSaveJob, applyToJob,
  selectedJob, setSelectedJob, showJobModal, setShowJobModal, notifications, setNotifications, messages, setMessages
}) {
  const [sortBy, setSortBy] = useState('match'); // match, salary, date

  const sortedJobs = [...jobs].sort((a, b) => {
    if (sortBy === 'salary') return b.salary - a.salary;
    if (sortBy === 'match') return b.score - a.score;
    return b.id - a.id; // date (id as proxy)
  });

  const calculateCompleteness = () => {
    let score = 0;
    if (profile.name) score += 20;
    if (profile.email) score += 20;
    if (profile.skills.length > 0) score += 20;
    if (profile.experience > 0) score += 20;
    if (profile.phone) score += 20;
    return score;
  };

  const completeness = calculateCompleteness();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
                  JobMatch Pro
                </h1>
                <p className="text-lg text-gray-600">Welcome back, {user.name}! 👋</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:block w-48 mr-4 text-right">
                <p className="text-xs font-black text-gray-500 mb-1 uppercase tracking-wider">Profile Completeness</p>
                <div className="w-full bg-gray-200 rounded-full h-3 p-0.5 border border-gray-100 shadow-inner">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-600 h-full rounded-full transition-all duration-1000 relative overflow-hidden" 
                    style={{ width: `${completeness}%` }}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </div>
                </div>
                <p className="text-[10px] font-bold text-blue-600 mt-1">{completeness}% Complete</p>
              </div>
              <button className="relative p-3 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-all">
                <Bell className="w-6 h-6 text-gray-600" />
                {notifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{notifications.length}</span>}
              </button>
              <div className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
                <User className="w-6 h-6 text-blue-600" />
                <span className="font-semibold text-gray-900">{user.name}</span>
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
              <select 
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="px-6 py-5 text-lg border-2 border-gray-200 rounded-3xl focus:border-blue-500 bg-white"
              >
                <option value="match">Sort by: Best Match</option>
                <option value="salary">Sort by: Salary (High to Low)</option>
                <option value="date">Sort by: Newest First</option>
              </select>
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
                  {sortedJobs.slice(0, 4).map(job => (
                    <JobCard key={job.id} job={job} profile={profile} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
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
                  {sortedJobs.map(job => (
                    <JobCard key={job.id} job={job} profile={profile} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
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
                  {sortedJobs.filter(job => savedJobs.includes(job.id)).map(job => (
                    <JobCard key={job.id} job={job} profile={profile} getMatchColor={getMatchColor} toggleSaveJob={toggleSaveJob} savedJobs={savedJobs} applyToJob={applyToJob} applications={applications} setSelectedJob={setSelectedJob} setShowJobModal={setShowJobModal} />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                <h2 className="text-4xl font-black mb-12 bg-gradient-to-r from-gray-900 to-orange-900 bg-clip-text text-transparent">
                  My Applications
                </h2>
                <div className="space-y-8">
                  {applications.map(app => {
                    const job = jobs.find(j => j.id === app.jobId);
                    const stages = [
                      { label: 'Applied', date: app.date, completed: true },
                      { label: 'Review', date: null, completed: false },
                      { label: 'Interview', date: null, completed: false },
                      { label: 'Decision', date: null, completed: false }
                    ];
                    
                    return (
                      <div key={app.jobId} className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-2xl font-bold text-gray-900">{job?.title}</h3>
                              <span className="px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-bold">{app.status}</span>
                            </div>
                            <p className="text-lg text-gray-600 font-semibold mb-6 flex items-center">
                              <Building className="w-5 h-5 mr-2" />
                              {job?.company}
                            </p>
                            
                            {/* Timeline */}
                            <div className="relative mt-8">
                              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2"></div>
                              <div className="relative flex justify-between">
                                {stages.map((stage, idx) => (
                                  <div key={idx} className="flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 shadow-lg transition-all duration-500 ${stage.completed ? 'bg-emerald-500 text-white' : 'bg-white border-4 border-gray-200 text-gray-400'}`}>
                                      {stage.completed ? <CheckCircle className="w-5 h-5" /> : <div className="w-2 h-2 bg-gray-200 rounded-full"></div>}
                                    </div>
                                    <span className={`text-xs font-bold mt-3 uppercase tracking-tighter ${stage.completed ? 'text-emerald-600' : 'text-gray-400'}`}>
                                      {stage.label}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex md:flex-col gap-4">
                            <button className="flex-1 px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center">
                              <Eye className="w-5 h-5 mr-2" />
                              Details
                            </button>
                            <button className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-bold hover:shadow-lg transition-all flex items-center justify-center">
                              <MessageSquare className="w-5 h-5 mr-2" />
                              Chat
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  {applications.length === 0 && (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border-4 border-dashed border-gray-200">
                      <Briefcase className="w-20 h-20 text-gray-300 mx-auto mb-6" />
                      <p className="text-2xl font-bold text-gray-400">No applications yet. Start your journey today!</p>
                      <button onClick={() => setActiveTab('matches')} className="mt-8 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg">Browse Jobs</button>
                    </div>
                  )}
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
                    onClick={() => startConversation('New Conversation')}
                    className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-3xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <Plus className="w-6 h-6" />
                    <span>New Chat</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Conversations List */}
                  <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Conversations</h3>
                    {conversations.length === 0 ? (
                      <div className="text-center py-12 bg-gray-50 rounded-3xl border-4 border-dashed border-gray-200">
                        <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-xl font-bold text-gray-400">No conversations yet</p>
                        <p className="text-gray-500 mt-2">Start a new chat to connect with recruiters</p>
                      </div>
                    ) : (
                      conversations.map(conv => (
                        <div
                          key={conv.id}
                          onClick={() => setSelectedConversation(conv)}
                          className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 hover:shadow-xl ${
                            selectedConversation?.id === conv.id
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-2xl'
                              : 'bg-white hover:bg-indigo-50 border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                              selectedConversation?.id === conv.id ? 'bg-white/20' : 'bg-indigo-100'
                            }`}>
                              <MessageSquare className={`w-6 h-6 ${
                                selectedConversation?.id === conv.id ? 'text-white' : 'text-indigo-600'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-bold text-lg ${
                                selectedConversation?.id === conv.id ? 'text-white' : 'text-gray-900'
                              }`}>
                                {conv.with}
                              </h4>
                              <p className={`text-sm ${
                                selectedConversation?.id === conv.id ? 'text-indigo-100' : 'text-gray-500'
                              }`}>
                                {conv.messages[conv.messages.length - 1]?.text || 'No messages yet'}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Chat Area */}
                  <div className="lg:col-span-2">
                    {selectedConversation ? (
                      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-[600px] flex flex-col">
                        {/* Chat Header */}
                        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-3xl">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                              <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold">{selectedConversation.with}</h3>
                              <p className="text-indigo-100 text-sm">Active now</p>
                            </div>
                          </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-6 overflow-y-auto space-y-4">
                          {selectedConversation.messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === user.name ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-xs lg:max-w-md px-6 py-4 rounded-3xl ${
                                msg.sender === user.name
                                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                                  : 'bg-gray-100 text-gray-900'
                              }`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-xs mt-2 ${
                                  msg.sender === user.name ? 'text-indigo-100' : 'text-gray-500'
                                }`}>
                                  {new Date(msg.timestamp).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          ))}
                          {isTyping && (
                            <div className="flex justify-start">
                              <div className="bg-gray-100 px-6 py-4 rounded-3xl">
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Message Input */}
                        <div className="p-6 border-t border-gray-200">
                          <div className="flex space-x-4">
                            <input
                              type="text"
                              value={newMessage}
                              onChange={e => setNewMessage(e.target.value)}
                              onKeyPress={e => e.key === 'Enter' && sendMessage()}
                              placeholder="Type your message..."
                              className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-3xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200/50"
                            />
                            <button
                              onClick={sendMessage}
                              disabled={!newMessage.trim()}
                              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 text-white rounded-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                              <Send className="w-6 h-6" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-[600px] flex items-center justify-center">
                        <div className="text-center">
                          <MessageSquare className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                          <h3 className="text-2xl font-bold text-gray-400 mb-4">Select a conversation</h3>
                          <p className="text-gray-500">Choose a conversation from the list to start chatting</p>
                        </div>
                      </div>
                    )}
                  </div>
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
    </div>
  );
}

// RECRUITER DASHBOARD
function RecruiterDashboard({ activeTab, setActiveTab, postedJobs, setPostedJobs, jobForm, setJobForm, showJobForm, setShowJobForm, postJob, jobs, applications, updateApplicationStatus, user, logout, notifications, setNotifications, messages, setMessages, conversations, setConversations, selectedConversation, setSelectedConversation, showChatModal, setShowChatModal, newMessage, setNewMessage, isTyping, setIsTyping, startConversation, sendMessage }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-xl shadow-lg border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Building className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-purple-900 bg-clip-text text-transparent">
                  Recruiter Portal
                </h1>
                <p className="text-lg text-gray-600">Welcome back, {user.name}! 👋</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-3 bg-gray-100 rounded-2xl hover:bg-gray-200 transition-all">
                <Bell className="w-6 h-6 text-gray-600" />
                {notifications.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{notifications.length}</span>}
              </button>
              <div className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                <User className="w-6 h-6 text-purple-600" />
                <span className="font-semibold text-gray-900">{user.name}</span>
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
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-purple-400 to-pink-500 rounded-2xl">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-purple-600">{postedJobs.length}</p>
                <p className="text-lg font-semibold text-gray-700">Posted Jobs</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-blue-600">24</p>
                <p className="text-lg font-semibold text-gray-700">Applications</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center justify-between">
              <div className="p-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-2xl">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <div className="text-right">
                <p className="text-4xl font-black text-emerald-600">{messages.length}</p>
                <p className="text-lg font-semibold text-gray-700">Messages</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-2 mb-12 overflow-x-auto">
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
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50 hover:shadow-lg hover:-translate-y-0.5'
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
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-indigo-900 bg-clip-text text-transparent">
                    Messages
                  </h2>
                  <button
                    onClick={() => startConversation('New Conversation')}
                    className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-3xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <Plus className="w-6 h-6" />
                    <span>New Chat</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Conversations List */}
                  <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Conversations</h3>
                    {conversations.length === 0 ? (
                      <div className="text-center py-12 bg-gray-50 rounded-3xl border-4 border-dashed border-gray-200">
                        <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-xl font-bold text-gray-400">No conversations yet</p>
                        <p className="text-gray-500 mt-2">Start a new chat to connect with candidates</p>
                      </div>
                    ) : (
                      conversations.map(conv => (
                        <div
                          key={conv.id}
                          onClick={() => setSelectedConversation(conv)}
                          className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 hover:shadow-xl ${
                            selectedConversation?.id === conv.id
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-2xl'
                              : 'bg-white hover:bg-indigo-50 border border-gray-200'
                          }`}
                        >
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                              selectedConversation?.id === conv.id ? 'bg-white/20' : 'bg-indigo-100'
                            }`}>
                              <MessageSquare className={`w-6 h-6 ${
                                selectedConversation?.id === conv.id ? 'text-white' : 'text-indigo-600'
                              }`} />
                            </div>
                            <div className="flex-1">
                              <h4 className={`font-bold text-lg ${
                                selectedConversation?.id === conv.id ? 'text-white' : 'text-gray-900'
                              }`}>
                                {conv.with}
                              </h4>
                              <p className={`text-sm ${
                                selectedConversation?.id === conv.id ? 'text-indigo-100' : 'text-gray-500'
                              }`}>
                                {conv.messages[conv.messages.length - 1]?.text || 'No messages yet'}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Chat Area */}
                  <div className="lg:col-span-2">
                    {selectedConversation ? (
                      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-[600px] flex flex-col">
                        {/* Chat Header */}
                        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-3xl">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                              <MessageSquare className="w-6 h-6" />
                            </div>
                            <div>
                              <h3 className="text-xl font-bold">{selectedConversation.with}</h3>
                              <p className="text-indigo-100 text-sm">Active now</p>
                            </div>
                          </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 p-6 overflow-y-auto space-y-4">
                          {selectedConversation.messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === user.name ? 'justify-end' : 'justify-start'}`}>
                              <div className={`max-w-xs lg:max-w-md px-6 py-4 rounded-3xl ${
                                msg.sender === user.name
                                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                                  : 'bg-gray-100 text-gray-900'
                              }`}>
                                <p className="text-sm">{msg.text}</p>
                                <p className={`text-xs mt-2 ${
                                  msg.sender === user.name ? 'text-indigo-100' : 'text-gray-500'
                                }`}>
                                  {new Date(msg.timestamp).toLocaleTimeString()}
                                </p>
                              </div>
                            </div>
                          ))}
                          {isTyping && (
                            <div className="flex justify-start">
                              <div className="bg-gray-100 px-6 py-4 rounded-3xl">
                                <div className="flex space-x-1">
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Message Input */}
                        <div className="p-6 border-t border-gray-200">
                          <div className="flex space-x-4">
                            <input
                              type="text"
                              value={newMessage}
                              onChange={e => setNewMessage(e.target.value)}
                              onKeyPress={e => e.key === 'Enter' && sendMessage()}
                              placeholder="Type your message..."
                              className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-3xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200/50"
                            />
                            <button
                              onClick={sendMessage}
                              disabled={!newMessage.trim()}
                              className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 text-white rounded-3xl font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                              <Send className="w-6 h-6" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 h-[600px] flex items-center justify-center">
                        <div className="text-center">
                          <MessageSquare className="w-24 h-24 text-gray-300 mx-auto mb-6" />
                          <h3 className="text-2xl font-bold text-gray-400 mb-4">Select a conversation</h3>
                          <p className="text-gray-500">Choose a conversation from the list to start chatting</p>
                        </div>
                      </div>
                    )}
                  </div>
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
function JobCard({ job, profile, getMatchColor, toggleSaveJob, savedJobs, applyToJob, applications, setSelectedJob, setShowJobModal }) {
  const matchedSkills = job.skills.filter(skill => 
    profile.skills.some(s => s.toLowerCase() === skill.toLowerCase())
  );
  const missingSkills = job.skills.filter(skill => 
    !profile.skills.some(s => s.toLowerCase() === skill.toLowerCase())
  );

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

        {/* Skills Breakdown */}
        <div className="mb-10">
          <p className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-widest">Skill Analysis</p>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, idx) => (
              <span key={idx} className="flex items-center px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-sm font-bold">
                <CheckCircle className="w-4 h-4 mr-1.5" />
                {skill}
              </span>
            ))}
            {missingSkills.slice(0, 3).map((skill, idx) => (
              <span key={idx} className="flex items-center px-4 py-2 bg-gray-50 text-gray-500 border border-gray-200 rounded-xl text-sm font-bold italic">
                {skill}
              </span>
            ))}
            {missingSkills.length > 3 && (
              <span className="text-gray-400 text-sm self-center font-bold ml-1">+{missingSkills.length - 3} more</span>
            )}
          </div>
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