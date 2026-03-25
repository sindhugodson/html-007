import React, { useEffect, useState } from "react";
import { auth } from "@/firebase";
import { api } from "@/services/api";
import { Notification } from "@/constants";
import { motion } from "motion/react";
import { Bell, Check, Trash2, Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const Notifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!auth.currentUser) return;
      try {
        const notificationsData = await api.getNotifications(auth.currentUser.uid);
        setNotifications(notificationsData);
      } catch (err) {
        console.error("Error fetching notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await api.updateNotification(id, { read: true });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) {
      console.error("Error marking as read:", err);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      await api.deleteNotification(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      console.error("Error deleting notification:", err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "warning": return <AlertTriangle className="w-5 h-5 text-orange-500" />;
      case "error": return <XCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 mt-1">Stay updated on your projects and collaborations.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest bg-white px-3 py-1.5 rounded-lg border border-gray-100 shadow-sm">
          <Bell className="w-4 h-4" />
          {notifications.filter(n => !n.read).length} New
        </div>
      </header>

      <div className="space-y-4">
        {notifications.map((notification, index) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              "p-6 rounded-2xl border transition-all flex items-start gap-4 group",
              notification.read
                ? "bg-white border-gray-100 opacity-75"
                : "bg-white border-blue-100 shadow-sm ring-1 ring-blue-50"
            )}
          >
            <div className={cn(
              "p-2 rounded-xl",
              notification.type === "success" ? "bg-green-50" :
              notification.type === "warning" ? "bg-orange-50" :
              notification.type === "error" ? "bg-red-50" : "bg-blue-50"
            )}>
              {getIcon(notification.type)}
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-1">
                <h3 className={cn("font-bold text-gray-900", !notification.read && "text-blue-900")}>
                  {notification.title}
                </h3>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  {format(new Date(notification.timestamp), "MMM d, HH:mm")}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{notification.message}</p>
              <div className="mt-4 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {!notification.read && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors gap-1.5"
                  >
                    <Check className="w-3 h-3" />
                    Mark as Read
                  </button>
                )}
                <button
                  onClick={() => deleteNotification(notification.id)}
                  className="inline-flex items-center px-3 py-1 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition-colors gap-1.5"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}

        {notifications.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
            <p className="text-gray-500">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;
