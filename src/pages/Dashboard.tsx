import { useLanguage } from "@/hooks/useLanguage";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { SpyNavbar } from "@/components/SpyNavbar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Plus, ExternalLink, Calendar, Globe, Trash2, Sparkles, Zap } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

type Report = {
  id: string;
  competitor_url: string;
  competitor_name: string;
  created_at: string;
  isShared?: boolean;
};

const Dashboard = () => {
  const { t, locale } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState<Report[]>([]);
  const [hasPurchased, setHasPurchased] = useState(false);
  const [reportsRemaining, setReportsRemaining] = useState<number | null>(null);
  const [accessLoaded, setAccessLoaded] = useState(false);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const fetchReports = async () => {
      // Fetch own reports
      const { data } = await supabase
        .from("reports")
        .select("id, competitor_url, competitor_name, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setReports(data || []);

      setLoading(false);
    };
    const fetchAccess = async () => {
      try {
        const { data, error } = await supabase.functions.invoke("check-purchase");
        if (error) throw error;
        setHasPurchased(!!data?.hasPurchased);
        setReportsRemaining(data?.reportsRemaining ?? null);
      } catch (err) {
        console.error("Error checking access:", err);
      } finally {
        setAccessLoaded(true);
      }
    };
    fetchReports();
    fetchAccess();
  }, [user]);

  const handleDelete = async (e: React.MouseEvent, reportId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const { error } = await supabase.from("reports").delete().eq("id", reportId);
    if (error) {
      toast.error(t("Failed to delete report"));
    } else {
      setReports((prev) => prev.filter((r) => r.id !== reportId));
      toast.success(t("Report deleted"));
    }
  };

  if (authLoading) return null;

  return (
    <div className="min-h-screen bg-background">
      <SpyNavbar />
      <div className="container mx-auto px-4 py-6 sm:py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">{t("Dashboard")}</h1>
            <p className="text-sm text-muted-foreground mt-1">{t("Your competitive intelligence reports")}</p>
          </div>
          <Button asChild className="h-11 sm:h-10 w-full sm:w-auto">
            <Link to="/analyze">
              <Plus className="w-4 h-4 mr-2" />{t("New Analysis")}</Link>
          </Button>
        </div>

        {accessLoaded && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            {hasPurchased ? (
              <div className="flex items-center justify-between gap-4 glass-card rounded-xl px-5 py-4 border border-accent/30">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t("Unlimited access")}</p>
                    <p className="text-xs text-muted-foreground">{t("Run as many competitor reports as you want.")}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 glass-card rounded-xl px-5 py-4 border border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {reportsRemaining === null
                        ? t("Free plan")
                        : t(reportsRemaining === 1 ? "{count} of 2 free report remaining" : "{count} of 2 free reports remaining", { count: reportsRemaining })}
                    </p>
                    <p className="text-xs text-muted-foreground">{t("Unlock unlimited reports for a one-time $12.99.")}</p>
                  </div>
                </div>
                <Button asChild size="sm" variant={reportsRemaining === 0 ? "default" : "outline"}>
                  <Link to="/upgrade">{t("Upgrade")}</Link>
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {loading ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 rounded-xl bg-muted animate-pulse" />
            ))}
          </div>
        ) : reports.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Globe className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">{t("No reports yet")}</h2>
            <p className="text-muted-foreground mb-6">{t("Analyze your first competitor to get started")}</p>
            <Button asChild>
              <Link to="/analyze">
                <Plus className="w-4 h-4 mr-2" />{t("Run First Analysis")}</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reports.map((report, i) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={`/report/${report.id}`}
                  className="block glass-card rounded-xl p-5 hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-start justify-between">
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-foreground truncate group-hover:text-accent transition-colors">
                        {report.competitor_name || t("Unknown")}
                      </h3>
                      <p className="text-sm text-muted-foreground truncate mt-1">{report.competitor_url}</p>
                    </div>
                    <div onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors shrink-0 ml-2 mt-0.5"
                            title={t("Delete report")}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>{t("Are you really sure?")}</AlertDialogTitle>
                            <AlertDialogDescription>{t("This will permanently delete the report for {name}. This action cannot be undone.", { name: report.competitor_name || report.competitor_url })}</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>{t("Cancel")}</AlertDialogCancel>
                            <AlertDialogAction onClick={(e) => handleDelete(e, report.id)}>{t("Delete")}</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-4 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(report.created_at).toLocaleDateString(locale)}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;
