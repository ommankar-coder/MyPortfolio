import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { 
  Plus, Trash, Save, LogOut, Camera, Code, GraduationCap, 
  Trophy, Briefcase, User as UserIcon, X, Check, Image as ImageIcon, 
  Sparkles, ExternalLink, Globe, LayoutDashboard, Settings
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "@/hooks/usePortfolioData.tsx";
import { supabase } from "@/lib/supabase";

const Admin = () => {
  const { data: contextData, updateData } = usePortfolio();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("hero");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setIsAuthenticated(true);
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast({ title: "Access Denied", description: error.message, variant: "destructive" });
    } else {
      setIsAuthenticated(true);
      toast({ title: "Welcome back!", description: "Authenticated successfully." });
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
  };

  const [portfolioData, setPortfolioData] = useState(contextData);

  // Sync with context on mount/change
  useEffect(() => {
    setPortfolioData(contextData);
  }, [contextData]);

  const handleSave = (section: string) => {
    setLoading(true);
    updateData(portfolioData);
    
    // Simulate API delay for premium feel
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Changes Saved",
        description: `${section} has been updated successfully.`,
        variant: "default",
      });
    }, 600);
  };

  // Helper functions for dynamic lists
  const addItem = (section: keyof typeof portfolioData) => {
    const newData = { ...portfolioData };
    if (section === 'education') (newData[section] as any[]).push({ institution: "", degree: "", duration: "" });
    if (section === 'projects') (newData[section] as any[]).push({ title: "", desc: "", tech: "", link: "" });
    if (section === 'hackathons') (newData[section] as any[]).push({ name: "", role: "" });
    if (section === 'achievements') (newData[section] as any[]).push({ title: "", date: "" });
    setPortfolioData(newData);
  };

  const removeItem = (section: keyof typeof portfolioData, index: number) => {
    const newData = { ...portfolioData };
    (newData[section] as any[]).splice(index, 1);
    setPortfolioData(newData);
  };

  const updateItem = (section: keyof typeof portfolioData, index: number, field: string, value: string) => {
    const newData = { ...portfolioData };
    (newData[section] as any[])[index][field] = value;
    setPortfolioData(newData);
  };

  const addSkill = (skill: string) => {
    if (!skill.trim()) return;
    if (portfolioData.skills.includes(skill.trim())) return;
    setPortfolioData({
      ...portfolioData,
      skills: [...portfolioData.skills, skill.trim()]
    });
  };

  const removeSkill = (index: number) => {
    const newSkills = [...portfolioData.skills];
    newSkills.splice(index, 1);
    setPortfolioData({ ...portfolioData, skills: newSkills });
  };

 if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#020205] flex items-center justify-center p-4">
         <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="w-full max-w-md bg-white/[0.03] border-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-8">
            <CardHeader className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-indigo-500/20 shadow-xl">
                <Settings className="text-white h-8 w-8" />
              </div>
              <div>
                <CardTitle className="text-3xl font-black">Admin Access</CardTitle>
                <CardDescription>Enter your secure password to continue</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email</Label>
                    <Input 
                      type="email"
                      placeholder="admin@portfolio.com"
                      className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 focus:ring-2 focus:ring-indigo-500/20"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Password</Label>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 text-2xl tracking-[0.3em] focus:ring-2 focus:ring-indigo-500/20"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <Button className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-indigo-600/20">
                    Unlock Console
                  </Button>
                </form>
            </CardContent>
            <CardFooter>
               <Button variant="link" className="w-full text-slate-500 hover:text-indigo-400 font-bold text-xs" onClick={() => navigate("/")}>
                  Return to Portfolio
               </Button>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020205] text-[#f8fafc] selection:bg-indigo-500/30 font-sans">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[140px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 py-8 lg:px-12 flex flex-col gap-8">
        
        {/* Animated Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 sm:p-6 rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-xl shadow-2xl gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20 shrink-0">
              <LayoutDashboard className="text-white h-5 w-5 sm:h-7 sm:w-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-3xl font-black tracking-tight">
                Portfolio <span className="text-indigo-400">Admin</span>
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm font-medium hidden sm:flex items-center gap-2">
                <Sparkles size={14} className="text-indigo-400" /> Real-time administration
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-white/10 bg-white/5 hover:bg-rose-500/10 hover:text-rose-400 h-10 w-10 shrink-0"
              onClick={handleLogout}
              title="Sign Out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-white/10 bg-white/5 hover:bg-white/10 h-10 w-10 shrink-0"
              onClick={() => navigate("/")}
              title="Live Site"
            >
              <Globe className="h-4 w-4" />
            </Button>
            <Button
              className="flex-1 sm:flex-none rounded-xl bg-indigo-600 hover:bg-indigo-700 h-10 px-4 font-semibold shadow-xl shadow-indigo-600/20 text-sm"
              onClick={() => handleSave("Universal Changes")}
              disabled={loading}
            >
              {loading ? <div className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full" /> : <Save className="mr-1.5 h-4 w-4" />}
              Save All
            </Button>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-10">

          {/* Navigation Sidebar */}
          <aside className="lg:col-span-1 space-y-4">
            {/* Mobile: horizontal scroll nav */}
            <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 scrollbar-none p-2 rounded-2xl bg-white/[0.03] border border-white/5">
              {[
                { id: 'hero', icon: UserIcon, label: 'Profile' },
                { id: 'about', icon: Sparkles, label: 'Bio' },
                { id: 'education', icon: GraduationCap, label: 'Education' },
                { id: 'skills', icon: Code, label: 'Skills' },
                { id: 'projects', icon: Briefcase, label: 'Projects' },
                { id: 'hackathons', icon: Trophy, label: 'Events' },
                { id: 'achievements', icon: Check, label: 'Awards' },
                { id: 'media', icon: Camera, label: 'Media' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all shrink-0 ${
                    activeTab === item.id
                    ? 'bg-indigo-600/20 text-indigo-400'
                    : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <item.icon size={18} />
                  <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Desktop: vertical sidebar */}
            <div className="hidden lg:block p-2 rounded-3xl bg-white/[0.03] border border-white/5 backdrop-blur-xl h-fit sticky top-8">
              {[
                { id: 'hero', icon: UserIcon, label: 'Profile Settings', desc: 'Hero section & ID' },
                { id: 'about', icon: Sparkles, label: 'Bio & Experience', desc: 'About section data' },
                { id: 'education', icon: GraduationCap, label: 'Academic Path', desc: 'Degrees & institutions' },
                { id: 'skills', icon: Code, label: 'Core Skills', desc: 'Technologies & tools' },
                { id: 'projects', icon: Briefcase, label: 'Work Showcase', desc: 'Projects & case studies' },
                { id: 'hackathons', icon: Trophy, label: 'Events & Comps', desc: 'Hackathons & summits' },
                { id: 'achievements', icon: Check, label: 'Recognition', desc: 'Awards & honors' },
                { id: 'media', icon: Camera, label: 'Media Gallery', desc: 'Photography portfolio' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group ${
                    activeTab === item.id 
                    ? 'bg-indigo-600/10 border border-indigo-500/20 text-indigo-400' 
                    : 'hover:bg-white/5 text-slate-400 border border-transparent'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl transition-colors ${
                    activeTab === item.id ? 'bg-indigo-600/20 text-indigo-400' : 'bg-white/5 group-hover:bg-white/10'
                  }`}>
                    <item.icon size={20} />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-sm">{item.label}</div>
                    <div className="text-[10px] opacity-60 font-medium uppercase tracking-wider">{item.desc}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Quick Status Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-white/5 backdrop-blur-xl">
              <h3 className="text-sm font-bold flex items-center gap-2 mb-4">
                <Settings size={16} /> System Status
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Database</span>
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Supabase
                    </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Total Entries</span>
                  <span className="text-white font-medium">
                    {portfolioData.projects.length + portfolioData.achievements.length + portfolioData.education.length} Items
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Dynamic Content Area */}
          <main className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                
                {/* Hero Section Page */}
                {activeTab === 'hero' && (
                  <Card className="bg-white/[0.03] border-white/5 shadow-2xl rounded-[2rem] overflow-hidden backdrop-blur-xl relative">
                    <div className="h-32 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 border-b border-white/5" />
                    <CardHeader className="pt-0 -mt-12">
                      <div className="flex flex-col md:flex-row items-end gap-6 px-4">
                        <div className="relative group">
                          <div className="w-32 h-32 rounded-3xl border-4 border-[#020205] overflow-hidden bg-indigo-950/50 shadow-2xl flex items-center justify-center">
                            {portfolioData.hero.image ? (
                              <img src={portfolioData.hero.image} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                              <UserIcon size={48} className="text-slate-600" />
                            )}
                          </div>
                          <label className="absolute -bottom-2 -right-2 p-2.5 bg-indigo-600 rounded-xl cursor-pointer shadow-xl hover:scale-110 transition-transform active:scale-95">
                            <Camera size={16} className="text-white" />
                            <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const fileExt = file.name.split('.').pop();
                              const fileName = `hero_${Date.now()}.${fileExt}`;
                              const { error } = await supabase.storage.from('portfolio-images').upload(fileName, file);
                              if (error) { console.error('Upload failed', error); return; }
                              const { data: { publicUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                              setPortfolioData({ ...portfolioData, hero: { ...portfolioData.hero, image: publicUrl }});
                            }} />
                          </label>
                        </div>
                        <div className="pb-2">
                          <CardTitle className="text-2xl font-black">Identity Design</CardTitle>
                          <CardDescription>Visual branding & typography</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label className="text-slate-400 font-bold text-xs uppercase tracking-widest pl-1">Display Name</Label>
                          <Input 
                            value={portfolioData.hero.name}
                            onChange={(e) => setPortfolioData({...portfolioData, hero: {...portfolioData.hero, name: e.target.value}})}
                            className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 focus:ring-2 focus:ring-indigo-500/20" 
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-slate-400 font-bold text-xs uppercase tracking-widest pl-1">Professional Headline</Label>
                          <Input 
                            value={portfolioData.hero.title}
                            onChange={(e) => setPortfolioData({...portfolioData, hero: {...portfolioData.hero, title: e.target.value}})}
                            className="h-14 bg-white/5 border-white/10 rounded-2xl px-6 focus:ring-2 focus:ring-indigo-500/20" 
                          />
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="bg-white/[0.02] border-t border-white/5 p-6 mt-10">
                      <Button onClick={() => handleSave("Hero Details")} className="bg-indigo-600 hover:bg-slate-800 rounded-xl h-12 px-8">Save Profile</Button>
                    </CardFooter>
                  </Card>
                )}

                {/* About & Stats */}
                {activeTab === 'about' && (
                  <Card className="bg-white/[0.03] border-white/5 shadow-2xl rounded-[2rem] backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-2xl font-black">Story & Statistics</CardTitle>
                      <CardDescription>Personal narrative and quantitative impact</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                       <div className="space-y-3">
                          <Label className="text-slate-400 font-bold text-xs uppercase tracking-widest pl-1">The Narrative (Markdown Supported)</Label>
                          <Textarea 
                            value={portfolioData.about.bio}
                            onChange={(e) => setPortfolioData({...portfolioData, about: {...portfolioData.about, bio: e.target.value}})}
                            className="min-h-[220px] bg-white/5 border-white/10 rounded-2xl p-6 leading-relaxed resize-none focus:ring-2 focus:ring-indigo-500/20" 
                            placeholder="Tell your professional story..."
                          />
                       </div>
                       
                       <div className="space-y-4">
                          <Label className="text-slate-400 font-bold text-xs uppercase tracking-widest pl-1">Real-time Stats</Label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {portfolioData.about.stats.map((stat, idx) => (
                              <div key={idx} className="p-6 rounded-3xl bg-indigo-600/[0.03] border border-indigo-500/10 group hover:border-indigo-500/30 transition-all duration-300">
                                <div className="space-y-4">
                                  <div className="grid gap-1.5">
                                    <Label className="text-[10px] opacity-40 uppercase tracking-tighter">Metric Title</Label>
                                    <Input value={stat.label} className="h-9 bg-white/5 border-transparent focus:border-indigo-500/40 rounded-xl text-sm" onChange={(e) => {
                                      const newStats = [...portfolioData.about.stats];
                                      newStats[idx].label = e.target.value;
                                      setPortfolioData({...portfolioData, about: {...portfolioData.about, stats: newStats}});
                                    }} />
                                  </div>
                                  <div className="flex gap-2">
                                     <div className="flex-1 space-y-1.5">
                                        <Label className="text-[10px] opacity-40 uppercase">Value</Label>
                                        <Input value={stat.value} className="h-9 bg-white/5 border-transparent rounded-xl text-center font-black" onChange={(e) => {
                                          const newStats = [...portfolioData.about.stats];
                                          newStats[idx].value = e.target.value;
                                          setPortfolioData({...portfolioData, about: {...portfolioData.about, stats: newStats}});
                                        }} />
                                     </div>
                                     <div className="w-16 space-y-1.5">
                                        <Label className="text-[10px] opacity-40 uppercase">Suff</Label>
                                        <Input value={stat.suffix} className="h-9 bg-white/5 border-transparent rounded-xl text-center text-indigo-400 font-bold" onChange={(e) => {
                                          const newStats = [...portfolioData.about.stats];
                                          newStats[idx].suffix = e.target.value;
                                          setPortfolioData({...portfolioData, about: {...portfolioData.about, stats: newStats}});
                                        }} />
                                     </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                       </div>
                    </CardContent>
                    <CardFooter className="bg-white/[0.02] border-t border-white/5 p-6">
                      <Button onClick={() => handleSave("About Section")} className="bg-indigo-600 rounded-xl h-12 px-8">Sync Biography</Button>
                    </CardFooter>
                  </Card>
                )}

                {/* Education Page */}
                {activeTab === 'education' && (
                  <div className="space-y-6">
                    <AnimatePresence>
                      {portfolioData.education.map((edu, idx) => (
                        <motion.div 
                          key={idx} 
                          initial={{ opacity: 0, scale: 0.95 }} 
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, x: 20 }}
                        >
                          <Card className="bg-white/[0.03] border-white/5 rounded-3xl overflow-hidden relative group">
                            <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600/40" />
                            <CardHeader className="pb-2">
                              <div className="flex justify-between items-center">
                                <div className="p-2 bg-indigo-600/10 rounded-xl text-indigo-400">
                                  <GraduationCap size={20} />
                                </div>
                                <Button variant="ghost" size="icon" className="text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeItem('education', idx)}>
                                  <Trash size={18} />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="grid md:grid-cols-2 gap-6 pt-2">
                               <div className="space-y-2">
                                 <Label className="text-xs font-bold text-slate-500 uppercase ml-1">Learning Institution</Label>
                                 <Input value={edu.institution} onChange={(e) => updateItem('education', idx, 'institution', e.target.value)} className="h-12 bg-white/5 border-white/5 focus:border-white/20 rounded-xl" />
                               </div>
                               <div className="space-y-2">
                                 <Label className="text-xs font-bold text-slate-500 uppercase ml-1">Specialization / Degree</Label>
                                 <Input value={edu.degree} onChange={(e) => updateItem('education', idx, 'degree', e.target.value)} className="h-12 bg-white/5 border-white/5 focus:border-white/20 rounded-xl" />
                               </div>
                               <div className="md:col-span-2 space-y-2">
                                 <Label className="text-xs font-bold text-slate-500 uppercase ml-1">Time Period</Label>
                                 <Input value={edu.duration} onChange={(e) => updateItem('education', idx, 'duration', e.target.value)} className="h-12 bg-white/5 border-white/5 focus:border-white/20 rounded-xl" placeholder="e.g. 2021 - Present" />
                               </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    <Button 
                      variant="outline" 
                      className="w-full h-16 border-dashed border-white/10 rounded-3xl bg-white/[0.02] hover:bg-indigo-600/[0.04] hover:border-indigo-500/30 text-slate-400 hover:text-indigo-400 font-bold transition-all text-xs uppercase tracking-widest"
                      onClick={() => addItem('education')}
                    >
                      <Plus size={18} className="mr-2" /> Append Qualification
                    </Button>
                  </div>
                )}

                {/* Skills Manager */}
                {activeTab === 'skills' && (
                  <Card className="bg-white/[0.03] border-white/5 shadow-2xl rounded-[2rem] backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-2xl font-black">Skill Inventory</CardTitle>
                      <CardDescription>Your technical weapons & stack</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
                        <Label className="text-xs font-bold text-slate-500 uppercase ml-1">Quick Add Skill</Label>
                        <div className="flex gap-3">
                          <Input 
                            id="skill-input"
                            placeholder="e.g. Next.js, Docker, Figma..." 
                            className="h-12 bg-white/5 border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500/20" 
                            onKeyDown={(e) => {
                              if(e.key === 'Enter') {
                                addSkill((e.target as HTMLInputElement).value);
                                (e.target as HTMLInputElement).value = '';
                              }
                            }}
                          />
                          <Button 
                            onClick={() => {
                              const input = document.getElementById('skill-input') as HTMLInputElement;
                              addSkill(input.value);
                              input.value = '';
                            }}
                            className="bg-indigo-600 rounded-xl px-10 h-12"
                          >
                            Add
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <AnimatePresence>
                          {portfolioData.skills.map((skill, idx) => (
                            <motion.div
                              key={skill}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              className="group flex items-center gap-2 px-4 py-2 bg-indigo-600/10 border border-indigo-500/20 rounded-xl text-indigo-400 text-sm font-bold shadow-indigo-500/5 hover:shadow-indigo-500/10 hover:border-indigo-500/40 transition-all"
                            >
                              {skill}
                              <button onClick={() => removeSkill(idx)} className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-rose-500">
                                <X size={14} />
                              </button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                    </CardContent>
                    <CardFooter className="bg-white/[0.02] border-t border-white/5 p-6">
                       <Button onClick={() => handleSave("Technology Stack")} className="bg-indigo-600 rounded-xl h-12">Commit Changes</Button>
                    </CardFooter>
                  </Card>
                )}

                {/* Projects Showcase */}
                {activeTab === 'projects' && (
                  <div className="space-y-6">
                    <AnimatePresence>
                      {portfolioData.projects.map((proj, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
                          <Card className="bg-white/[0.03] border-white/5 rounded-3xl overflow-hidden group">
                             <CardHeader className="bg-white/[0.02] border-b border-white/5 px-8 pt-8 flex flex-row justify-between items-center">
                                <CardTitle className="text-lg font-black tracking-tight flex items-center gap-3">
                                   <div className="p-2 bg-indigo-600/10 rounded-xl text-indigo-400"><Briefcase size={18} /></div>
                                   Project Manifest
                                </CardTitle>
                                <Button variant="ghost" size="icon" className="text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl hover:bg-rose-500/10" onClick={() => removeItem('projects', idx)}>
                                  <Trash size={18} />
                                </Button>
                             </CardHeader>
                             <CardContent className="p-8 space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                   <div className="space-y-2">
                                      <Label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">Global Title</Label>
                                      <Input value={proj.title} onChange={(e) => updateItem('projects', idx, 'title', e.target.value)} className="h-12 bg-white/5 border-white/5 rounded-xl font-bold" />
                                   </div>
                                   <div className="space-y-2">
                                      <Label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">Stack Manifest</Label>
                                      <Input value={proj.tech} onChange={(e) => updateItem('projects', idx, 'tech', e.target.value)} className="h-12 bg-white/5 border-white/5 rounded-xl text-indigo-400 font-mono" placeholder="React, Three.js, AWS..." />
                                   </div>
                                </div>
                                <div className="space-y-2">
                                   <Label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">Detailed Summary</Label>
                                   <Textarea value={proj.desc} onChange={(e) => updateItem('projects', idx, 'desc', e.target.value)} className="min-h-[120px] bg-white/5 border-white/5 rounded-2xl p-6 resize-none" />
                                </div>
                                <div className="space-y-2">
                                   <Label className="text-xs font-bold text-slate-500 uppercase ml-1 tracking-widest">Production URL</Label>
                                   <div className="relative">
                                      <Input value={proj.link} onChange={(e) => updateItem('projects', idx, 'link', e.target.value)} className="h-12 bg-white/5 border-white/5 rounded-xl pl-12 pr-4" />
                                      <ExternalLink size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                                   </div>
                                </div>
                             </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    <Button 
                      variant="outline" 
                      className="w-full h-20 border-dashed border-white/10 rounded-[2rem] bg-white/[0.01] hover:bg-indigo-600/[0.05] text-slate-500 hover:text-indigo-400 font-black transition-all text-[10px] uppercase tracking-[0.2em]"
                      onClick={() => addItem('projects')}
                    >
                      <Plus size={24} className="mb-1" /> Deploy New Project Section
                    </Button>
                  </div>
                )}

                {/* Hackathons / Events */}
                {activeTab === 'hackathons' && (
                  <Card className="bg-white/[0.03] border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-2xl font-black">Field Deployments</CardTitle>
                      <CardDescription>Hackathons, summits and workshops</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid gap-4">
                        <AnimatePresence>
                          {portfolioData.hackathons.map((event, idx) => (
                            <motion.div key={idx} className="flex items-center gap-4 group p-2 pr-4 bg-white/2 rounded-2xl border border-transparent hover:border-white/5 hover:bg-white/5 transition-all">
                               <div className="h-12 w-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0 shadow-inner">
                                 <Trophy size={20} />
                               </div>
                               <div className="flex-1 grid md:grid-cols-2 gap-4">
                                  <Input value={event.name} placeholder="Event Name" className="h-10 bg-transparent border-none font-bold text-slate-100" onChange={(e) => updateItem('hackathons', idx, 'name', e.target.value)} />
                                  <Input value={event.role} placeholder="Role / Impact" className="h-10 bg-transparent border-none text-slate-400 italic" onChange={(e) => updateItem('hackathons', idx, 'role', e.target.value)} />
                               </div>
                               <Button variant="ghost" size="icon" className="text-rose-500/50 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all rounded-xl" onClick={() => removeItem('hackathons', idx)}>
                                 <X size={18} />
                               </Button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>
                      <Button variant="outline" className="w-full h-14 border-dashed border-white/10 rounded-2xl mt-4" onClick={() => addItem('hackathons')}>
                        <Plus size={16} className="mr-2" /> Log New Event
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Achievements */}
                {activeTab === 'achievements' && (
                    <Card className="bg-white/[0.03] border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl">
                    <CardHeader>
                      <CardTitle className="text-2xl font-black">Merit & Honor</CardTitle>
                      <CardDescription>Certifications and industry recognition</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <AnimatePresence>
                        {portfolioData.achievements.map((item: any, idx) => (
                          <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 group hover:border-white/10 transition-all space-y-4 relative"
                          >
                            <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-rose-500/40 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all rounded-xl" onClick={() => removeItem('achievements', idx)}>
                              <X size={16} />
                            </Button>

                            <div className="grid md:grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Award Title</Label>
                                <Input value={item.title ?? ''} placeholder="e.g. ISTE Vice President" className="h-11 bg-white/5 border-white/10 rounded-xl font-bold" onChange={(e) => updateItem('achievements', idx, 'title', e.target.value)} />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Year / Context</Label>
                                <Input value={item.date ?? ''} placeholder="e.g. 2023" className="h-11 bg-white/5 border-white/10 rounded-xl text-slate-300" onChange={(e) => updateItem('achievements', idx, 'date', e.target.value)} />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description</Label>
                              <Textarea value={item.description ?? ''} placeholder="Describe this achievement..." className="min-h-[90px] bg-white/5 border-white/10 rounded-xl resize-none text-sm text-slate-300" onChange={(e) => updateItem('achievements', idx, 'description', e.target.value)} />
                            </div>

                            <div className="space-y-2">
                              <Label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Icon</Label>
                              <div className="flex flex-wrap gap-2">
                                {['users','code','ribbon','medal','star'].map(ic => (
                                  <button key={ic} onClick={() => updateItem('achievements', idx, 'icon', ic)}
                                    className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                                      item.icon === ic
                                      ? 'bg-indigo-600/30 border-indigo-500/50 text-indigo-300'
                                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white'
                                    }`}>
                                    {ic}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                      <Button variant="outline" className="w-full h-14 border-dashed border-white/10 rounded-2xl" onClick={() => addItem('achievements')}>
                        <Plus size={16} className="mr-2" /> Record Achievement
                      </Button>
                    </CardContent>
                  </Card>
                )}


                {/* Gallery Manager */}
                {activeTab === 'media' && (
                  <Card className="bg-white/[0.03] border-white/5 rounded-[2rem] overflow-hidden backdrop-blur-xl">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-2xl font-black">Visual Timeline</CardTitle>
                        <CardDescription>Photography and branding assets</CardDescription>
                      </div>
                      <label className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold h-12 px-8 rounded-2xl flex items-center gap-2 cursor-pointer shadow-xl shadow-indigo-600/20 transition-all active:scale-95">
                        <Camera size={18} /> Upload Media
                        <input 
                          type="file" 
                          multiple 
                          className="hidden" 
                          accept="image/*" 
                          onChange={async (e) => {
                            const files = Array.from(e.target.files || []);
                            for (const file of files) {
                              const fileExt = file.name.split('.').pop();
                              const fileName = `photo_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
                              const { error } = await supabase.storage.from('portfolio-images').upload(fileName, file);
                              if (error) { console.error('Upload failed', error); continue; }
                              const { data: { publicUrl } } = supabase.storage.from('portfolio-images').getPublicUrl(fileName);
                              setPortfolioData(prev => ({
                                ...prev,
                                photographs: [...prev.photographs, { url: publicUrl, caption: file.name }] as any
                              }));
                            }
                          }} 
                        />
                      </label>
                    </CardHeader>
                    <CardContent className="pt-4 pb-12">
                       {portfolioData.photographs.length === 0 ? (
                         <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-white/5 rounded-3xl bg-white/[0.01]">
                            <ImageIcon className="h-16 w-16 text-slate-700 mb-4" />
                            <p className="text-slate-500 font-bold tracking-widest text-[10px] uppercase">No media assets found</p>
                         </div>
                       ) : (
                         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                            {portfolioData.photographs.map((photo: any, idx) => (
                              <motion.div 
                                key={idx}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden group border border-white/5 bg-slate-900 shadow-xl"
                              >
                                <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#020205] to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                                   <Button variant="destructive" size="icon" className="h-10 w-10 rounded-xl" onClick={() => {
                                      const newPhotos = [...portfolioData.photographs];
                                      newPhotos.splice(idx, 1);
                                      setPortfolioData({...portfolioData, photographs: newPhotos});
                                   }}>
                                      <Trash size={16} />
                                   </Button>
                                </div>
                              </motion.div>
                            ))}
                         </div>
                       )}
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
      
      {/* Interaction Footer */}
      <footer className="mt-auto py-12 border-t border-white/5 bg-[#020205] text-center">
         <div className="flex justify-center gap-6 mb-4">
            <div className="h-1 w-1 rounded-full bg-indigo-500" />
            <div className="h-1 w-1 rounded-full bg-purple-500" />
            <div className="h-1 w-1 rounded-full bg-pink-500" />
         </div>
         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700">
           Portfolio Core Management System v4.0.2
         </p>
      </footer>
    </div>
  );
};

export default Admin;
