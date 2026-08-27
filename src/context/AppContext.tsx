/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  UserRole,
  Post,
  Comment,
  PrayerRequest,
  LiveRoom,
  LiveChatMessage,
  Devotional,
  BibleVerse,
  BibleBookmark,
  Conversation,
  Community,
  EventItem,
  AudioBibleTrack,
  NotificationItem,
  AdminSettings,
  FeatureFlags,
  ReportItem,
  AuditLog
} from '../types';
import {
  SAMPLE_USERS,
  INITIAL_POSTS,
  INITIAL_COMMENTS,
  INITIAL_PRAYER_REQUESTS,
  INITIAL_LIVE_ROOMS,
  INITIAL_LIVE_CHAT,
  INITIAL_DEVOTIONAL,
  INITIAL_CONVERSATIONS,
  INITIAL_COMMUNITIES,
  INITIAL_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ADMIN_SETTINGS,
  INITIAL_FEATURE_FLAGS,
  INITIAL_REPORTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_AUDIO_TRACKS
} from '../data/seedData';
import confetti from 'canvas-confetti';

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: (user: UserProfile) => void;
  users: UserProfile[];
  posts: Post[];
  createPost: (data: Partial<Post>) => void;
  deletePost: (postId: string) => void;
  likePost: (postId: string) => void;
  savePost: (postId: string) => void;
  prayForPost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  deleteComment: (commentId: string) => void;
  comments: Comment[];
  prayerRequests: PrayerRequest[];
  createPrayerRequest: (data: Partial<PrayerRequest>) => void;
  deletePrayerRequest: (prayerId: string) => void;
  prayForRequest: (prayerId: string) => void;
  markPrayerAnswered: (prayerId: string, testimony: string) => void;
  liveRooms: LiveRoom[];
  liveChat: LiveChatMessage[];
  sendLiveChatMessage: (roomId: string, message: string, isPrayer?: boolean) => void;
  toggleHostLive: (roomId: string) => void;
  pinLiveMessage: (roomId: string, messageId: string) => void;
  devotionals: Devotional[];
  todayDevotional: Devotional;
  saveDevotional: (dev: Devotional) => void;
  bibleBookmarks: BibleBookmark[];
  toggleBookmark: (verse: BibleVerse, note?: string, color?: string) => void;
  isVerseBookmarked: (verseId: string) => boolean;
  readingStreak: number;
  incrementStreak: () => void;
  conversations: Conversation[];
  activeConversationId: string | null;
  setActiveConversationId: (id: string | null) => void;
  sendMessage: (conversationId: string, text: string, scriptureRef?: string, prayerRefId?: string) => void;
  communities: Community[];
  addCommunity: (comm: Partial<Community>) => void;
  joinCommunity: (communityId: string) => void;
  events: EventItem[];
  addEvent: (evt: Partial<EventItem>) => void;
  toggleAttendEvent: (eventId: string) => void;
  notifications: NotificationItem[];
  addNotification: (item: Partial<NotificationItem>) => void;
  unreadNotifsCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  adminSettings: AdminSettings;
  updateAdminSettings: (newSettings: Partial<AdminSettings>) => void;
  featureFlags: FeatureFlags;
  toggleFeatureFlag: (key: keyof FeatureFlags) => void;
  reports: ReportItem[];
  createReport: (data: Partial<ReportItem>) => void;
  resolveReport: (reportId: string, actionTaken: string) => void;
  auditLogs: AuditLog[];
  addAuditLog: (action: string, targetType: string, targetId: string, details: string) => void;
  updateUserRole: (userId: string, newRole: UserRole) => void;
  toggleUserBan: (userId: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  selectedVerseForReader: { bookId: string; chapter: number; verse?: number } | null;
  setSelectedVerseForReader: (selection: { bookId: string; chapter: number; verse?: number } | null) => void;
  activeAudioTrack: AudioBibleTrack | null;
  setActiveAudioTrack: (track: AudioBibleTrack | null) => void;
  isPlayingAudio: boolean;
  setIsPlayingAudio: (playing: boolean) => void;
  audioTracks: AudioBibleTrack[];
  addAudioTrack: (track: Partial<AudioBibleTrack>) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  isAiModalOpen: boolean;
  setIsAiModalOpen: (open: boolean) => void;
  aiInitialPrompt: string;
  setAiInitialPrompt: (p: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function safeGetStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    if (!saved || saved === 'undefined' || saved === 'null') return fallback;
    const parsed = JSON.parse(saved);
    if (Array.isArray(fallback)) {
      return (Array.isArray(parsed) && parsed.length > 0) ? (parsed as unknown as T) : fallback;
    }
    if (fallback && typeof fallback === 'object') {
      return (parsed && typeof parsed === 'object') ? { ...fallback, ...parsed } : fallback;
    }
    return (parsed !== undefined && parsed !== null) ? (parsed as unknown as T) : fallback;
  } catch (err) {
    console.warn(`Failed to parse storage item ${key}:`, err);
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load or fallback to seed data
  const [currentUser, setCurrentUser] = useState<UserProfile>(() =>
    safeGetStorage('gw_current_user', SAMPLE_USERS[0])
  );

  const [users, setUsers] = useState<UserProfile[]>(() =>
    safeGetStorage('gw_users', SAMPLE_USERS)
  );

  const [posts, setPosts] = useState<Post[]>(() =>
    safeGetStorage('gw_posts', INITIAL_POSTS)
  );

  const [comments, setComments] = useState<Comment[]>(() =>
    safeGetStorage('gw_comments', INITIAL_COMMENTS)
  );

  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(() =>
    safeGetStorage('gw_prayers', INITIAL_PRAYER_REQUESTS)
  );

  const [liveRooms, setLiveRooms] = useState<LiveRoom[]>(() =>
    safeGetStorage('gw_live_rooms', INITIAL_LIVE_ROOMS)
  );

  const [liveChat, setLiveChat] = useState<LiveChatMessage[]>(() =>
    safeGetStorage('gw_live_chat', INITIAL_LIVE_CHAT)
  );

  const [devotionals, setDevotionals] = useState<Devotional[]>([INITIAL_DEVOTIONAL]);
  const [todayDevotional, setTodayDevotional] = useState<Devotional>(INITIAL_DEVOTIONAL);

  const [bibleBookmarks, setBibleBookmarks] = useState<BibleBookmark[]>(() =>
    safeGetStorage('gw_bible_bookmarks', [
      {
        id: 'bm_1',
        verseId: 'PSA_121_1',
        reference: 'Zaburi 121:1-2',
        text: 'Nuburira amaso yanjye ku misozi; Gutabarwa kwanjye kuzaturuka he? Gutabarwa kwanjye guturuka ku Uwiteka...',
        color: '#D4AF37',
        createdAt: '2026-08-26T10:00:00Z'
      }
    ])
  );

  const [readingStreak, setReadingStreak] = useState<number>(() => {
    const saved = localStorage.getItem('gw_streak');
    return saved ? parseInt(saved, 10) || 7 : 7;
  });

  const [conversations, setConversations] = useState<Conversation[]>(() =>
    safeGetStorage('gw_convos', INITIAL_CONVERSATIONS)
  );

  const [activeConversationId, setActiveConversationId] = useState<string | null>('conv_1');

  const [communities, setCommunities] = useState<Community[]>(() =>
    safeGetStorage('gw_communities', INITIAL_COMMUNITIES)
  );

  const [events, setEvents] = useState<EventItem[]>(() =>
    safeGetStorage('gw_events', INITIAL_EVENTS)
  );

  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    safeGetStorage('gw_notifs', INITIAL_NOTIFICATIONS)
  );

  const [adminSettings, setAdminSettings] = useState<AdminSettings>(() =>
    safeGetStorage('gw_admin_settings', INITIAL_ADMIN_SETTINGS)
  );

  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>(() =>
    safeGetStorage('gw_feature_flags', INITIAL_FEATURE_FLAGS)
  );

  const [reports, setReports] = useState<ReportItem[]>(() =>
    safeGetStorage('gw_reports', INITIAL_REPORTS)
  );

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() =>
    safeGetStorage('gw_audit_logs', INITIAL_AUDIT_LOGS)
  );

  const [audioTracks, setAudioTracks] = useState<AudioBibleTrack[]>(INITIAL_AUDIO_TRACKS);
  const [activeAudioTrack, setActiveAudioTrack] = useState<AudioBibleTrack | null>(INITIAL_AUDIO_TRACKS[0]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('gw_theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedVerseForReader, setSelectedVerseForReader] = useState<{ bookId: string; chapter: number; verse?: number } | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);

  // Synchronize admin profile to Rev. Sara NIYIGENA
  useEffect(() => {
    if (currentUser && (currentUser.id === 'usr_super_admin' || currentUser.name.includes('Emmanuel') || currentUser.name.includes('Rugamba'))) {
      const updatedAdmin: UserProfile = {
        ...currentUser,
        id: 'usr_super_admin',
        name: 'Rev. Sara NIYIGENA',
        email: 'rev.sara@gutabarwakwange.rw',
        avatar: '/rev_sara_niyigena.jpg',
        bio: 'Umukozi w\'Imana & Umuyobozi Mukuru wa GUTABARWAKWANGE. Umuhamagaro wanjye ni ugukwiza Ubutumwa Bwiza, gusengera abafite ibyifuzo no kubaka umuryango w\'abizera mu rukundo n\'amahoro ya Kristo.',
        church: 'ADEPR Kigali / Urusengero rw\'Amasengesho',
        role: 'SUPER_ADMIN',
        isVerified: true
      };
      setCurrentUser(updatedAdmin);
    }
    setUsers(prevUsers =>
      (prevUsers || []).map(u =>
        u.id === 'usr_super_admin' || u.name.includes('Emmanuel') || u.name.includes('Rugamba')
          ? {
              ...u,
              id: 'usr_super_admin',
              name: 'Rev. Sara NIYIGENA',
              email: 'rev.sara@gutabarwakwange.rw',
              avatar: '/rev_sara_niyigena.jpg',
              bio: 'Umukozi w\'Imana & Umuyobozi Mukuru wa GUTABARWAKWANGE. Umuhamagaro wanjye ni ugukwiza Ubutumwa Bwiza, gusengera abafite ibyifuzo no kubaka umuryango w\'abizera mu rukundo n\'amahoro ya Kristo.',
              church: 'ADEPR Kigali / Urusengero rw\'Amasengesho',
              role: 'SUPER_ADMIN',
              isVerified: true
            }
          : u
      )
    );
  }, []);

  // Persist important data
  useEffect(() => {
    localStorage.setItem('gw_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('gw_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('gw_prayers', JSON.stringify(prayerRequests));
  }, [prayerRequests]);

  useEffect(() => {
    localStorage.setItem('gw_bible_bookmarks', JSON.stringify(bibleBookmarks));
  }, [bibleBookmarks]);

  useEffect(() => {
    localStorage.setItem('gw_streak', readingStreak.toString());
  }, [readingStreak]);

  useEffect(() => {
    localStorage.setItem('gw_admin_settings', JSON.stringify(adminSettings));
  }, [adminSettings]);

  useEffect(() => {
    localStorage.setItem('gw_feature_flags', JSON.stringify(featureFlags));
  }, [featureFlags]);

  useEffect(() => {
    localStorage.setItem('gw_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const addAuditLog = (action: string, targetType: string, targetId: string, details: string) => {
    const newLog: AuditLog = {
      id: `log_${Date.now()}`,
      adminId: currentUser.id,
      adminName: currentUser.name,
      action,
      targetType,
      targetId,
      details,
      timestamp: new Date().toISOString(),
      ip: '197.243.22.45'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const createPost = (data: Partial<Post>) => {
    const newPost: Post = {
      id: `post_${Date.now()}`,
      author: currentUser,
      type: data.type || 'general',
      content: data.content || '',
      bibleReference: data.bibleReference,
      imageUrl: data.imageUrl,
      tags: data.tags || ['Kwizera', 'GUTABARWAKWANGE'],
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      savesCount: 0,
      prayerReactionCount: 0,
      likedByMe: false,
      savedByMe: false,
      prayedByMe: false,
      createdAt: new Date().toISOString(),
      privacy: data.privacy || 'public',
      communityName: data.communityName
    };
    setPosts(prev => [newPost, ...prev]);

    // Confetti effect for testimony or post
    if (newPost.type === 'testimony') {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#123A73', '#1E8E5A']
      });
    }
  };

  const likePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isLiked = !p.likedByMe;
          return {
            ...p,
            likedByMe: isLiked,
            likesCount: isLiked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1)
          };
        }
        return p;
      })
    );
  };

  const savePost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isSaved = !p.savedByMe;
          return {
            ...p,
            savedByMe: isSaved,
            savesCount: isSaved ? p.savesCount + 1 : Math.max(0, p.savesCount - 1)
          };
        }
        return p;
      })
    );
  };

  const prayForPost = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isPrayed = !p.prayedByMe;
          if (isPrayed) {
            confetti({
              particleCount: 30,
              spread: 45,
              origin: { y: 0.7 },
              colors: ['#D4AF37', '#123A73']
            });
          }
          return {
            ...p,
            prayedByMe: isPrayed,
            prayerReactionCount: isPrayed ? p.prayerReactionCount + 1 : Math.max(0, p.prayerReactionCount - 1)
          };
        }
        return p;
      })
    );
  };

  const addComment = (postId: string, content: string) => {
    if (!content.trim()) return;
    const newComment: Comment = {
      id: `cmt_${Date.now()}`,
      postId,
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likesCount: 0,
      likedByMe: false
    };
    setComments(prev => [...prev, newComment]);
    setPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, commentsCount: p.commentsCount + 1 } : p))
    );
  };

  const createPrayerRequest = (data: Partial<PrayerRequest>) => {
    const newPrayer: PrayerRequest = {
      id: `pray_${Date.now()}`,
      author: currentUser,
      title: data.title || 'Gusaba amasengesho',
      description: data.description || '',
      category: data.category || 'Kwizera (Faith)',
      isAnswered: false,
      prayingUsersCount: 1,
      prayedByMe: true,
      isPrivate: !!data.isPrivate,
      createdAt: new Date().toISOString(),
      tags: data.tags || ['Gusenga']
    };
    setPrayerRequests(prev => [newPrayer, ...prev]);
  };

  const prayForRequest = (prayerId: string) => {
    setPrayerRequests(prev =>
      prev.map(pr => {
        if (pr.id === prayerId) {
          const isPrayed = !pr.prayedByMe;
          if (isPrayed) {
            confetti({
              particleCount: 40,
              spread: 50,
              origin: { y: 0.65 },
              colors: ['#D4AF37', '#1E8E5A', '#123A73']
            });
          }
          return {
            ...pr,
            prayedByMe: isPrayed,
            prayingUsersCount: isPrayed ? pr.prayingUsersCount + 1 : Math.max(1, pr.prayingUsersCount - 1)
          };
        }
        return pr;
      })
    );
  };

  const markPrayerAnswered = (prayerId: string, testimony: string) => {
    setPrayerRequests(prev =>
      prev.map(pr => {
        if (pr.id === prayerId) {
          return {
            ...pr,
            isAnswered: true,
            answeredTestimony: testimony,
            answeredAt: new Date().toISOString()
          };
        }
        return pr;
      })
    );

    // Auto-create a testimony post
    const targetPrayer = prayerRequests.find(p => p.id === prayerId);
    if (targetPrayer) {
      createPost({
        type: 'testimony',
        content: `UBUHAMYA BW'ISENGESHO RYASUBIJWE: Ku cyifuzo "${targetPrayer.title}" - ${testimony}`,
        tags: ['IsengeshoRyashubijwe', 'Gushima', targetPrayer.category]
      });
    }

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#1E8E5A', '#123A73']
    });
  };

  const sendLiveChatMessage = (roomId: string, message: string, isPrayer = false) => {
    if (!message.trim()) return;
    const newMsg: LiveChatMessage = {
      id: `lmsg_${Date.now()}`,
      roomId,
      user: currentUser,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isPrayer
    };
    setLiveChat(prev => [...prev, newMsg]);
  };

  const toggleHostLive = (roomId: string) => {
    setLiveRooms(prev =>
      prev.map(room => (room.id === roomId ? { ...room, isLive: !room.isLive } : room))
    );
  };

  const pinLiveMessage = (roomId: string, messageId: string) => {
    setLiveChat(prev =>
      prev.map(m => {
        if (m.roomId === roomId) {
          return { ...m, isPinned: m.id === messageId ? !m.isPinned : false };
        }
        return m;
      })
    );
  };

  const saveDevotional = (dev: Devotional) => {
    setDevotionals(prev => [dev, ...prev.filter(d => d.id !== dev.id)]);
    setTodayDevotional(dev);
    addAuditLog('DEVOTIONAL_SAVED', 'Devotional', dev.id, `Created/Updated devotional: ${dev.title}`);
  };

  const toggleBookmark = (verse: BibleVerse, note?: string, color = '#D4AF37') => {
    const existing = bibleBookmarks.find(b => b.verseId === verse.id);
    if (existing) {
      setBibleBookmarks(prev => prev.filter(b => b.verseId !== verse.id));
    } else {
      const newBm: BibleBookmark = {
        id: `bm_${Date.now()}`,
        verseId: verse.id,
        reference: `${verse.bookNameRw} ${verse.chapter}:${verse.verse}`,
        text: verse.textKinyarwanda,
        note,
        color,
        createdAt: new Date().toISOString()
      };
      setBibleBookmarks(prev => [newBm, ...prev]);
    }
  };

  const isVerseBookmarked = (verseId: string) => {
    return bibleBookmarks.some(b => b.verseId === verseId);
  };

  const incrementStreak = () => {
    const newStreak = readingStreak + 1;
    setReadingStreak(newStreak);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#123A73']
    });
  };

  const sendMessage = (conversationId: string, text: string, scriptureRef?: string, prayerRefId?: string) => {
    if (!text.trim()) return;
    const newMsg = {
      id: `msg_${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      text,
      scriptureRef,
      prayerRefId,
      createdAt: new Date().toISOString(),
      readBy: [currentUser.id]
    };

    setConversations(prev =>
      prev.map(c => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessage: newMsg,
            updatedAt: new Date().toISOString()
          };
        }
        return c;
      })
    );
  };

  const joinCommunity = (communityId: string) => {
    setCommunities(prev =>
      prev.map(c => {
        if (c.id === communityId) {
          const isJoined = !c.isJoined;
          return {
            ...c,
            isJoined,
            membersCount: isJoined ? c.membersCount + 1 : Math.max(1, c.membersCount - 1)
          };
        }
        return c;
      })
    );
  };

  const toggleAttendEvent = (eventId: string) => {
    setEvents(prev =>
      prev.map(e => {
        if (e.id === eventId) {
          const isAttending = !e.isAttending;
          return {
            ...e,
            isAttending,
            attendeesCount: isAttending ? e.attendeesCount + 1 : Math.max(0, e.attendeesCount - 1)
          };
        }
        return e;
      })
    );
  };

  const unreadNotifsCount = notifications.filter(n => !n.isRead).length;

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const updateAdminSettings = (newSettings: Partial<AdminSettings>) => {
    setAdminSettings(prev => ({ ...prev, ...newSettings }));
    addAuditLog('SETTINGS_UPDATE', 'AdminSettings', 'global', 'Updated site configuration & branding');
  };

  const toggleFeatureFlag = (key: keyof FeatureFlags) => {
    setFeatureFlags(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      addAuditLog('FEATURE_FLAG_TOGGLED', 'FeatureFlag', String(key), `Flag ${String(key)} set to ${updated[key]}`);
      return updated;
    });
  };

  const createReport = (data: Partial<ReportItem>) => {
    const newReport: ReportItem = {
      id: `rep_${Date.now()}`,
      reporterId: currentUser.id,
      reporterName: currentUser.name,
      targetType: data.targetType || 'post',
      targetId: data.targetId || 'unknown',
      targetContentSummary: data.targetContentSummary || 'Reported item',
      reason: data.reason || 'other',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setReports(prev => [newReport, ...prev]);
  };

  const resolveReport = (reportId: string, actionTaken: string) => {
    setReports(prev =>
      prev.map(r => (r.id === reportId ? { ...r, status: 'resolved', actionTaken } : r))
    );
    addAuditLog('REPORT_RESOLVED', 'Report', reportId, `Resolved with action: ${actionTaken}`);
  };

  const updateUserRole = (userId: string, newRole: UserRole) => {
    setUsers(prev => prev.map(u => (u.id === userId ? { ...u, role: newRole } : u)));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role: newRole }));
    }
    addAuditLog('USER_ROLE_CHANGED', 'User', userId, `Role updated to ${newRole}`);
  };

  const toggleUserBan = (userId: string) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const isBanned = !u.isBanned;
          addAuditLog(isBanned ? 'USER_BANNED' : 'USER_UNBANNED', 'User', userId, `User status updated`);
          return { ...u, isBanned };
        }
        return u;
      })
    );
  };

  const deletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    setComments(prev => prev.filter(c => c.postId !== postId));
    addAuditLog('POST_DELETED', 'Post', postId, 'Post was deleted by administrator');
  };

  const deleteComment = (commentId: string) => {
    const target = comments.find(c => c.id === commentId);
    setComments(prev => prev.filter(c => c.id !== commentId));
    if (target) {
      setPosts(prev => prev.map(p => p.id === target.postId ? { ...p, commentsCount: Math.max(0, p.commentsCount - 1) } : p));
    }
    addAuditLog('COMMENT_DELETED', 'Comment', commentId, 'Comment was deleted by administrator');
  };

  const deletePrayerRequest = (prayerId: string) => {
    setPrayerRequests(prev => prev.filter(p => p.id !== prayerId));
    addAuditLog('PRAYER_DELETED', 'PrayerRequest', prayerId, 'Prayer request was removed');
  };

  const addNotification = (item: Partial<NotificationItem>) => {
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      userId: currentUser.id,
      title: item.title || 'Itangazo Rishya',
      message: item.message || '',
      type: item.type || 'system',
      link: item.link || 'feed',
      createdAt: new Date().toISOString(),
      isRead: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    addAuditLog('NOTIFICATION_SENT', 'Notification', newNotif.id, `Broadcast: ${newNotif.title}`);
  };

  const addCommunity = (comm: Partial<Community>) => {
    const newComm: Community = {
      id: `comm_${Date.now()}`,
      name: comm.name || 'Itsinda Rishya',
      description: comm.description || '',
      category: comm.category || 'PRAYER',
      membersCount: 1,
      isJoined: true,
      coverImage: comm.coverImage || 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&auto=format&fit=crop&q=80',
      rules: ['Gusangira ijambo ry\'Imana mu kinyabupfura', 'Kubahana no gusengerana'],
      createdBy: currentUser.id,
      moderators: [currentUser.id]
    };
    setCommunities(prev => [newComm, ...prev]);
    addAuditLog('COMMUNITY_CREATED', 'Community', newComm.id, `Created group: ${newComm.name}`);
  };

  const addEvent = (evt: Partial<EventItem>) => {
    const newEvt: EventItem = {
      id: `evt_${Date.now()}`,
      title: evt.title || 'Igiterane Gishya',
      description: evt.description || 'Igiterane cyo guhembuka no kuramya Imana',
      date: evt.date || '2026-09-01',
      time: evt.time || '18:00 - 20:30',
      location: evt.location || 'Kigali, Rwanda',
      organizer: evt.organizer || 'Pastor Emmanuel',
      attendeesCount: 0,
      isAttending: false,
      coverImage: evt.coverImage || 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?w=500&auto=format&fit=crop&q=80',
      category: 'REVIVAL',
      isOnline: !!evt.isOnline
    };
    setEvents(prev => [newEvt, ...prev]);
    addAuditLog('EVENT_CREATED', 'Event', newEvt.id, `Created event: ${newEvt.title}`);
  };

  const [audioTracksList, setAudioTracksList] = useState<AudioBibleTrack[]>(INITIAL_AUDIO_TRACKS);

  const addAudioTrack = (track: Partial<AudioBibleTrack>) => {
    const newTrack: AudioBibleTrack = {
      id: `aud_${Date.now()}`,
      bookId: track.bookId || 'PSA',
      bookName: track.bookName || 'Psalms',
      bookNameRw: track.bookNameRw || 'Zaburi',
      chapter: track.chapter || 1,
      title: track.title || `${track.bookNameRw || 'Zaburi'} ${track.chapter || 1}`,
      audioUrl: track.audioUrl || 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      durationSeconds: track.durationSeconds || 180,
      reader: track.reader || 'Pastor Emmanuel',
      language: 'rw'
    };
    setAudioTracksList(prev => [...prev, newTrack]);
    addAuditLog('AUDIO_TRACK_ADDED', 'AudioBible', newTrack.id, `Added audio for ${newTrack.bookNameRw} ${newTrack.chapter}`);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users,
        posts,
        createPost,
        deletePost,
        likePost,
        savePost,
        prayForPost,
        addComment,
        deleteComment,
        comments,
        prayerRequests,
        createPrayerRequest,
        deletePrayerRequest,
        prayForRequest,
        markPrayerAnswered,
        liveRooms,
        liveChat,
        sendLiveChatMessage,
        toggleHostLive,
        pinLiveMessage,
        devotionals,
        todayDevotional,
        saveDevotional,
        bibleBookmarks,
        toggleBookmark,
        isVerseBookmarked,
        readingStreak,
        incrementStreak,
        conversations,
        activeConversationId,
        setActiveConversationId,
        sendMessage,
        communities,
        addCommunity,
        joinCommunity,
        events,
        addEvent,
        toggleAttendEvent,
        notifications,
        addNotification,
        unreadNotifsCount,
        markNotificationRead,
        markAllNotificationsRead,
        adminSettings,
        updateAdminSettings,
        featureFlags,
        toggleFeatureFlag,
        reports,
        createReport,
        resolveReport,
        auditLogs,
        addAuditLog,
        updateUserRole,
        toggleUserBan,
        theme,
        toggleTheme,
        currentView,
        setCurrentView,
        selectedVerseForReader,
        setSelectedVerseForReader,
        activeAudioTrack,
        setActiveAudioTrack,
        isPlayingAudio,
        setIsPlayingAudio,
        audioTracks: audioTracksList,
        addAudioTrack,
        globalSearchQuery,
        setGlobalSearchQuery,
        isAiModalOpen,
        setIsAiModalOpen,
        aiInitialPrompt,
        setAiInitialPrompt,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        toggleMobileMenu
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
