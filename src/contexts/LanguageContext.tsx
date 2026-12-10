import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ar";

const translations = {
  en: {
    // Navbar & Auth links
    feed: "Feed",
    profile: "Profile",
    notifications: "Notifications",
    login: "Login",
    signup: "Signup",
    signedInAs: "Signed in as",
    settings: "Settings",
    logout: "Log Out",
    darkMode: "Dark mode",
    lightMode: "Light mode",
    switchLangLabel: "عربي",

    // Feed tabs
    myPosts: "My Posts",
    community: "Community",
    saved: "Saved",
    noPostsYet: "No posts yet.",

    // CreatePost
    whatsOnMindPrompt: "What's on your mind? Share a post...",
    whatsOnMindPlaceholder: "What's on your mind?",
    photo: "Photo",
    cancel: "Cancel",
    post: "Post",
    posting: "Posting...",

    // PostCard
    savedBadge: "Saved",
    savePost: "Save post",
    unsavePost: "Unsave post",
    edit: "Edit",
    delete: "Delete",
    changePhoto: "Change Photo",
    saveChanges: "Save Changes",
    originalPost: "Original Post",
    likes: "likes",
    comments: "comments",
    shares: "shares",
    like: "Like",
    liked: "Liked",
    comment: "Comment",
    share: "Share",
    commentPlaceholder: "comment...",
    save: "Save",
    sharePostTitle: "Share post",
    sharePlaceholder: "Say something about this...",
    shareNow: "Share now",

    // SuggestedFriends
    suggestedFriends: "Suggested Friends",
    searchFriends: "Search friends...",
    noSuggestions: "No suggestions found",
    follow: "Follow",
    following: "Following",
    followers: "followers",

    // Profile & UserProfile
    back: "Back",
    changePassword: "Change Password",
    followersTitle: "Followers",
    followingTitle: "Following",
    bookmarksTitle: "Bookmarks",
    postsTitle: "Posts",
    noPostsHereYet: "No posts here yet.",
    userNotFound: "User not found.",

    // Notifications
    notificationsSubtitle: "Updates for likes, comments, shares, and follows.",
    markAsRead: "Mark as read",
    all: "All",
    unread: "Unread",
    noNotifications: "No notifications found.",
    noUnreadNotifications: "No unread notifications.",
    likedYourPost: "liked your post",
    commentedOnYourPost: "commented on your post",
    sharedYourPost: "shared your post",
    startedFollowingYou: "started following you",
    interactedWithYou: "interacted with you",

    // Settings
    changePasswordSubtitle:
      "Keep your account secure by using a strong password.",
    currentPassword: "Current password",
    newPassword: "New password",
    confirmNewPassword: "Confirm new password",
    updatePassword: "Update password",
    passwordsDontMatch: "passwords dont match",

    // PostDetails
    couldNotLoadPost: "Could not load this post.",
    backToFeed: "Back to Feed",

    // Auth pages
    signInTitle: "Sign In",
    signupTitle: "Signup",
    email: "Email",
    password: "Password",
    name: "Name",
    dateOfBirth: "Date Of Birth",
    gender: "Gender",
    selectGender: "select a gender",
    male: "Male",
    female: "Female",
    confirmPassword: "Confirm Password",
    alreadyHaveAccount: "Already have an account? ",
    dontHaveAccount: "Don't have an account? ",
    signInLink: "Sign in",
    signUpLink: "Sign up",
  },
  ar: {
    // Navbar & Auth links
    feed: "الرئيسية",
    profile: "الملف الشخصي",
    notifications: "الإشعارات",
    login: "دخول",
    signup: "حساب جديد",
    signedInAs: "مسجل الدخول بـ",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",
    darkMode: "الوضع الداكن",
    lightMode: "الوضع الفاتح",
    switchLangLabel: "EN",

    // Feed tabs
    myPosts: "منشوراتي",
    community: "المجتمع",
    saved: "المحفوظة",
    noPostsYet: "لا توجد منشورات بعد.",

    // CreatePost
    whatsOnMindPrompt: "بم تفكر؟ شارك منشوراً...",
    whatsOnMindPlaceholder: "بم تفكر؟",
    photo: "صورة",
    cancel: "إلغاء",
    post: "نشر",
    posting: "جاري النشر...",

    // PostCard
    savedBadge: "محفوظ",
    savePost: "حفظ المنشور",
    unsavePost: "إلغاء الحفظ",
    edit: "تعديل",
    delete: "حذف",
    changePhoto: "تغيير الصورة",
    saveChanges: "حفظ التعديلات",
    originalPost: "المنشور الأصلي",
    likes: "إعجاب",
    comments: "تعليق",
    shares: "مشاركة",
    like: "إعجاب",
    liked: "أعجبني",
    comment: "تعليق",
    share: "مشاركة",
    commentPlaceholder: "اكتب تعليقاً...",
    save: "حفظ",
    sharePostTitle: "مشاركة المنشور",
    sharePlaceholder: "أضف تعليقاً على المشاركة...",
    shareNow: "شارك الآن",

    // SuggestedFriends
    suggestedFriends: "أصدقاء مقترحون",
    searchFriends: "ابحث عن أصدقاء...",
    noSuggestions: "لا توجد اقتراحات",
    follow: "متابعة",
    following: "متابَع",
    followers: "متابع",

    // Profile & UserProfile
    back: "رجوع",
    changePassword: "تغيير كلمة المرور",
    followersTitle: "المتابعون",
    followingTitle: "يتابع",
    bookmarksTitle: "المحفوظات",
    postsTitle: "المنشورات",
    noPostsHereYet: "لا توجد منشورات هنا بعد.",
    userNotFound: "المستخدم غير موجود.",

    // Notifications
    notificationsSubtitle: "تحديثات الإعجابات والتعليقات والمشاركات والمتابعات.",
    markAsRead: "تحديد كمقروء",
    all: "الكل",
    unread: "غير مقروء",
    noNotifications: "لا توجد إشعارات.",
    noUnreadNotifications: "لا توجد إشعارات غير مقروءة.",
    likedYourPost: "أعجب بمنشورك",
    commentedOnYourPost: "علّق على منشورك",
    sharedYourPost: "شارك منشورك",
    startedFollowingYou: "بدأ بمتابعتك",
    interactedWithYou: "تفاعل معك",

    // Settings
    changePasswordSubtitle: "حافظ على أمان حسابك باستخدام كلمة مرور قوية.",
    currentPassword: "كلمة المرور الحالية",
    newPassword: "كلمة المرور الجديدة",
    confirmNewPassword: "تأكيد كلمة المرور الجديدة",
    updatePassword: "تحديث كلمة المرور",
    passwordsDontMatch: "كلمات المرور غير متطابقة",

    // PostDetails
    couldNotLoadPost: "تعذر تحميل هذا المنشور.",
    backToFeed: "العودة للرئيسية",

    // Auth pages
    signInTitle: "تسجيل الدخول",
    signupTitle: "إنشاء حساب",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    name: "الاسم",
    dateOfBirth: "تاريخ الميلاد",
    gender: "النوع",
    selectGender: "اختر النوع",
    male: "ذكر",
    female: "أنثى",
    confirmPassword: "تأكيد كلمة المرور",
    alreadyHaveAccount: "لديك حساب بالفعل؟ ",
    dontHaveAccount: "ليس لديك حساب؟ ",
    signInLink: "تسجيل الدخول",
    signUpLink: "حساب جديد",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  lang: Lang;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
};

// eslint-disable-next-line react-refresh/only-export-components
export const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {},
  t: (key) => translations.en[key],
});

export default function LanguageContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("lang");
    return saved === "ar" ? "ar" : "en";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);

  function toggleLang() {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }

  function t(key: TranslationKey): string {
    return translations[lang][key];
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
