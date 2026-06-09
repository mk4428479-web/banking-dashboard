import { useDispatch, useSelector } from 'react-redux'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Check, CheckCheck, Trash2, Shield, Tag, ArrowUpRight } from 'lucide-react'
import { format } from 'date-fns'
import { markAsRead, markAllAsRead, removeNotification } from '../store/slices/notificationsSlice'
import { PageHeader, EmptyState } from '../components/common/index'
import toast from 'react-hot-toast'

const TYPE_STYLES = {
  transaction: 'bg-brand-50 dark:bg-brand-950/40 border-brand-200 dark:border-brand-800',
  security: 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800',
  alert: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
  promo: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800',
}

export default function NotificationsPage() {
  const dispatch = useDispatch()
  const { items } = useSelector(s => s.notifications)
  const unread = items.filter(n => !n.read).length

  const handleMarkAll = () => {
    dispatch(markAllAsRead())
    toast.success('All notifications marked as read')
  }

  const handleRemove = (id) => {
    dispatch(removeNotification(id))
  }

  return (
    <div className="space-y-6 max-w-[800px]">
      <PageHeader
        title="Notifications"
        subtitle={unread > 0 ? `${unread} unread notification${unread > 1 ? 's' : ''}` : 'All caught up!'}
        action={
          unread > 0 && (
            <button onClick={handleMarkAll} className="flex items-center gap-2 btn-secondary text-sm py-2.5">
              <CheckCheck size={15} /> Mark all read
            </button>
          )
        }
      />

      {items.length === 0 ? (
        <div className="card">
          <EmptyState
            title="No notifications"
            description="You're all caught up! New notifications will appear here."
            icon={Bell}
          />
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {items.map(notification => (
              <motion.div
                key={notification.id}
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100, height: 0, marginBottom: 0 }}
                className={`relative flex items-start gap-4 p-5 rounded-2xl border transition-all ${
                  notification.read ? 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800' : TYPE_STYLES[notification.type] || TYPE_STYLES.transaction
                }`}
              >
                {!notification.read && (
                  <span className="absolute top-5 right-5 w-2 h-2 bg-brand-500 rounded-full" />
                )}

                <div className="text-2xl flex-shrink-0">{notification.icon}</div>

                <div className="flex-1 min-w-0 pr-8">
                  <p className={`font-semibold text-sm ${notification.read ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white'}`}>
                    {notification.title}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{notification.message}</p>
                  <p className="text-xs text-slate-400 mt-2">{format(new Date(notification.time), 'MMM d, yyyy • h:mm a')}</p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0 mt-0.5">
                  {!notification.read && (
                    <button
                      onClick={() => dispatch(markAsRead(notification.id))}
                      className="p-1.5 rounded-lg hover:bg-white/50 dark:hover:bg-slate-700/50 text-brand-500 transition-colors"
                      title="Mark as read"
                    >
                      <Check size={14} />
                    </button>
                  )}
                  <button
                    onClick={() => handleRemove(notification.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-400 transition-colors"
                    title="Remove"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
