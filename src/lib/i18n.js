import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  en: {
    translation: {
      // Nav
      home: 'Home',
      profile: 'Profile',
      store: 'Store',
      messages: 'Messages',
      notifications: 'Notifications',
      settings: 'Settings',
      logout: 'Logout',
      login: 'Login',
      register: 'Register',

      // Feed
      whatsOnYourMind: "What's on your mind?",
      createPost: 'Create Post',
      photo: 'Photo',
      video: 'Video',
      feeling: 'Feeling',
      like: 'Like',
      comment: 'Comment',
      share: 'Share',
      save: 'Save',
      post: 'Post',
      cancel: 'Cancel',
      writeComment: 'Write a comment...',
      seeMore: 'See more',
      seeLess: 'See less',
      noPostsYet: 'No posts yet. Be the first to share something!',

      // Story
      yourStory: 'Your Story',
      addStory: 'Add Story',
      stories: 'Stories',

      // Profile
      followers: 'Followers',
      following: 'Following',
      friends: 'Friends',
      follow: 'Follow',
      unfollow: 'Unfollow',
      addFriend: 'Add Friend',
      message: 'Message',
      editProfile: 'Edit Profile',
      posts: 'Posts',
      photos: 'Photos',
      videos: 'Videos',
      about: 'About',
      bio: 'Bio',
      website: 'Website',
      location: 'Location',

      // Store / Marketplace
      marketplace: 'Store',
      products: 'Products',
      addProduct: 'Add Product',
      buyNow: 'Buy Now',
      addToCart: 'Add to Cart',
      price: 'Price',
      category: 'Category',
      description: 'Description',
      searchProducts: 'Search products...',
      allCategories: 'All Categories',
      featured: 'Featured',
      newArrivals: 'New Arrivals',
      bestSellers: 'Best Sellers',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      reviews: 'Reviews',
      noReviews: 'No reviews yet',
      condition: 'Condition',
      seller: 'Seller',
      viewDetails: 'View Details',
      wishlist: 'Wishlist',
      off: 'off',

      // Messages
      searchConversations: 'Search conversations...',
      typeMessage: 'Type a message...',
      send: 'Send',
      online: 'Online',
      offline: 'Offline',
      lastSeen: 'Last seen',
      noConversations: 'No conversations yet',
      startConversation: 'Start a conversation',

      // Notifications
      allNotifications: 'All Notifications',
      markAllRead: 'Mark all as read',
      noNotifications: 'No notifications yet',
      likedYourPost: 'liked your post',
      commentedOnPost: 'commented on your post',
      startedFollowing: 'started following you',
      sentFriendRequest: 'sent you a friend request',
      acceptedFriendRequest: 'accepted your friend request',

      // Auth
      emailAddress: 'Email Address',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      fullName: 'Full Name',
      username: 'Username',
      loginToAccount: 'Login to your account',
      createAccount: 'Create your account',
      dontHaveAccount: "Don't have an account?",
      alreadyHaveAccount: 'Already have an account?',
      signIn: 'Sign In',
      signUp: 'Sign Up',
      forgotPassword: 'Forgot Password?',
      rememberMe: 'Remember me',
      orContinueWith: 'Or continue with',

      // Common
      search: 'Search',
      submit: 'Submit',
      update: 'Update',
      delete: 'Delete',
      edit: 'Edit',
      back: 'Back',
      loading: 'Loading...',
      error: 'Something went wrong',
      success: 'Success!',
      confirm: 'Confirm',
      noData: 'Nothing to show here',
      viewAll: 'View All',
      peopleYouMayKnow: 'People you may know',
      trendingNow: 'Trending Now',
    }
  },
  bn: {
    translation: {
      // Nav
      home: 'হোম',
      profile: 'প্রোফাইল',
      store: 'স্টোর',
      messages: 'বার্তা',
      notifications: 'বিজ্ঞপ্তি',
      settings: 'সেটিংস',
      logout: 'লগআউট',
      login: 'লগইন',
      register: 'নিবন্ধন',

      // Feed
      whatsOnYourMind: 'আপনার মনে কী আছে?',
      createPost: 'পোস্ট তৈরি করুন',
      photo: 'ছবি',
      video: 'ভিডিও',
      feeling: 'অনুভূতি',
      like: 'পছন্দ',
      comment: 'মন্তব্য',
      share: 'শেয়ার',
      save: 'সংরক্ষণ',
      post: 'পোস্ট',
      cancel: 'বাতিল',
      writeComment: 'একটি মন্তব্য লিখুন...',
      seeMore: 'আরো দেখুন',
      seeLess: 'কম দেখুন',
      noPostsYet: 'এখনো কোনো পোস্ট নেই।',

      // Story
      yourStory: 'আপনার স্টোরি',
      addStory: 'স্টোরি যোগ করুন',
      stories: 'স্টোরিগুলো',

      // Profile
      followers: 'অনুসরণকারী',
      following: 'অনুসরণ করছেন',
      friends: 'বন্ধুরা',
      follow: 'অনুসরণ করুন',
      unfollow: 'অনুসরণ বন্ধ',
      addFriend: 'বন্ধু যোগ করুন',
      message: 'বার্তা',
      editProfile: 'প্রোফাইল সম্পাদনা',
      posts: 'পোস্টসমূহ',
      photos: 'ছবিসমূহ',
      videos: 'ভিডিওসমূহ',
      about: 'সম্পর্কে',
      bio: 'পরিচিতি',
      website: 'ওয়েবসাইট',
      location: 'অবস্থান',

      // Store
      marketplace: 'স্টোর',
      products: 'পণ্যসমূহ',
      addProduct: 'পণ্য যোগ করুন',
      buyNow: 'এখনই কিনুন',
      addToCart: 'কার্টে যোগ করুন',
      price: 'মূল্য',
      category: 'বিভাগ',
      description: 'বিবরণ',
      searchProducts: 'পণ্য খুঁজুন...',
      allCategories: 'সব বিভাগ',
      featured: 'বিশেষ',
      newArrivals: 'নতুন পণ্য',
      bestSellers: 'সেরা বিক্রয়',
      inStock: 'স্টকে আছে',
      outOfStock: 'স্টক নেই',
      reviews: 'পর্যালোচনা',
      noReviews: 'এখনো কোনো পর্যালোচনা নেই',
      condition: 'অবস্থা',
      seller: 'বিক্রেতা',
      viewDetails: 'বিস্তারিত দেখুন',
      wishlist: 'ইচ্ছাতালিকা',
      off: 'ছাড়',

      // Messages
      searchConversations: 'কথোপকথন খুঁজুন...',
      typeMessage: 'বার্তা টাইপ করুন...',
      send: 'পাঠান',
      online: 'অনলাইন',
      offline: 'অফলাইন',
      lastSeen: 'সর্বশেষ দেখা',
      noConversations: 'এখনো কোনো কথোপকথন নেই',
      startConversation: 'কথোপকথন শুরু করুন',

      // Notifications
      allNotifications: 'সব বিজ্ঞপ্তি',
      markAllRead: 'সব পড়া হিসেবে চিহ্নিত করুন',
      noNotifications: 'এখনো কোনো বিজ্ঞপ্তি নেই',
      likedYourPost: 'আপনার পোস্টটি পছন্দ করেছেন',
      commentedOnPost: 'আপনার পোস্টে মন্তব্য করেছেন',
      startedFollowing: 'আপনাকে অনুসরণ শুরু করেছেন',
      sentFriendRequest: 'আপনাকে বন্ধুত্বের অনুরোধ পাঠিয়েছেন',
      acceptedFriendRequest: 'আপনার বন্ধুত্বের অনুরোধ গ্রহণ করেছেন',

      // Auth
      emailAddress: 'ইমেইল ঠিকানা',
      password: 'পাসওয়ার্ড',
      confirmPassword: 'পাসওয়ার্ড নিশ্চিত করুন',
      fullName: 'পুরো নাম',
      username: 'ব্যবহারকারীর নাম',
      loginToAccount: 'আপনার অ্যাকাউন্টে লগইন করুন',
      createAccount: 'আপনার অ্যাকাউন্ট তৈরি করুন',
      dontHaveAccount: 'অ্যাকাউন্ট নেই?',
      alreadyHaveAccount: 'ইতিমধ্যে একটি অ্যাকাউন্ট আছে?',
      signIn: 'সাইন ইন',
      signUp: 'সাইন আপ',
      forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
      rememberMe: 'আমাকে মনে রাখুন',
      orContinueWith: 'অথবা দিয়ে চালিয়ে যান',

      // Common
      search: 'খুঁজুন',
      submit: 'জমা দিন',
      update: 'আপডেট',
      delete: 'মুছুন',
      edit: 'সম্পাদনা',
      back: 'ফিরে যান',
      loading: 'লোড হচ্ছে...',
      error: 'কিছু একটা ভুল হয়েছে',
      success: 'সফল!',
      confirm: 'নিশ্চিত করুন',
      noData: 'এখানে দেখানোর কিছু নেই',
      viewAll: 'সব দেখুন',
      peopleYouMayKnow: 'আপনি যাদের চিনতে পারেন',
      trendingNow: 'এখন ট্রেন্ডিং',
    }
  }
}

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources,
      fallbackLng: 'en',
      defaultNS: 'translation',
      interpolation: { escapeValue: false },
      detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
      },
    })
}

export default i18n;