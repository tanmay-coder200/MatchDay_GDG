import { createContext, useState, useEffect } from "react";
import mockPosts from "../data/mockPosts.js";
import mockTournaments from "../data/mockTournaments.js";
import { getGeolocation } from "../utils/location.js";
import { isPostExpired } from "../utils/time.js";
import { savePost, removePost } from "../services/postservices.js";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase.js";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState("feed");
  const [posts, setPosts] = useState([]);
  const [tournaments, setTournaments] = useState(mockTournaments);
  const [userLocation, setUserLocation] = useState(null);
  const [selectedSport, setSelectedSport] = useState("all");
  const [feedToggle, setFeedToggle] = useState("solo");
  const [showPostModal, setShowPostModal] = useState(false);
  const [locationPermission, setLocationPermission] = useState("granted");
  const [isLoading, setIsLoading] = useState(true);

  // Real-time listener for Firebase posts
  useEffect(() => {
    // Check if db is available before trying to use it
    if (!db) {
      console.warn("Firebase Firestore not initialized. Using mock data.");
      setPosts(mockPosts);
      setIsLoading(false);
      return;
    }

    let postsQuery;
    let unsubscribe;
    
    try {
      try {
        postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));
      } catch (queryError) {
        console.warn("Error creating query with orderBy:", queryError);
        // If query fails (e.g., no index), try without orderBy
        postsQuery = collection(db, "posts");
      }
      
      unsubscribe = onSnapshot(
        postsQuery,
        (snapshot) => {
          try {
            const firebasePosts = snapshot.docs.map((doc) => {
              const data = doc.data();
              // Convert Firestore Timestamp to ISO string
              let createdAt = data.createdAt;
              if (createdAt && createdAt.toDate) {
                createdAt = createdAt.toDate().toISOString();
              } else if (createdAt && typeof createdAt === 'object' && createdAt.seconds) {
                // Handle Timestamp object
                createdAt = new Date(createdAt.seconds * 1000).toISOString();
              } else if (!createdAt) {
                createdAt = new Date().toISOString();
              }
              
              // Ensure gameTime is also properly formatted
              let gameTime = data.gameTime;
              if (gameTime && gameTime.toDate) {
                gameTime = gameTime.toDate().toISOString();
              } else if (gameTime && typeof gameTime === 'object' && gameTime.seconds) {
                gameTime = new Date(gameTime.seconds * 1000).toISOString();
              }
              
              return {
                id: doc.id,
                ...data,
                createdAt,
                gameTime: gameTime || data.gameTime,
              };
            });
            
            // Sort by createdAt if orderBy didn't work
            firebasePosts.sort((a, b) => {
              const timeA = new Date(a.createdAt || 0).getTime();
              const timeB = new Date(b.createdAt || 0).getTime();
              return timeB - timeA;
            });
            
            setPosts(firebasePosts);
            setIsLoading(false);
          } catch (parseError) {
            console.error("Error parsing Firebase posts:", parseError);
            setPosts(mockPosts);
            setIsLoading(false);
          }
        },
        (error) => {
          console.error("Error fetching posts from Firebase:", error);
          // Fallback to mock data if Firebase fails
          setPosts(mockPosts);
          setIsLoading(false);
        }
      );
    } catch (initError) {
      console.error("Error initializing Firebase listener:", initError);
      // Fallback to mock data
      setPosts(mockPosts);
      setIsLoading(false);
      return;
    }

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    const initializeLocation = async () => {
      try {
        const location = await getGeolocation();
        setUserLocation(location);
        setLocationPermission("granted");
      } catch (error) {
        setLocationPermission("denied");
        setUserLocation({
          lat: 22.3072,
          lng: 73.1812,
          city: "Vadodara",
          district: "Vadodara",
        });
      }
    };

    initializeLocation();
  }, []);

  useEffect(() => {
    const expireCheckInterval = setInterval(() => {
      setPosts((currentPosts) =>
        currentPosts.filter((post) => !isPostExpired(post.gameTime))
      );
    }, 1000);

    return () => clearInterval(expireCheckInterval);
  }, []);

  const addPost = async (newPost) => {
    try {
      // Save to Firebase
      await savePost(newPost);
      // Note: The real-time listener will automatically update the posts state
      // so we don't need to manually update it here
    } catch (error) {
      console.error("Error saving post to Firebase:", error);
      // Fallback: Add to local state if Firebase fails
      const post = {
        ...newPost,
        id: String(Date.now()),
        createdAt: new Date().toISOString(),
      };
      setPosts([post, ...posts]);
    }
  };

  const deletePost = async (postId) => {
    try {
      // Delete from Firebase
      await removePost(postId);
      // Note: The real-time listener will automatically update the posts state
    } catch (error) {
      console.error("Error deleting post from Firebase:", error);
      // Fallback: Remove from local state if Firebase fails
      setPosts(posts.filter((post) => post.id !== postId));
    }
  };

  const getFilteredPosts = () => {
    let filtered = posts;

    if (selectedSport !== "all") {
      filtered = filtered.filter(
        (post) => post.sport.toLowerCase() === selectedSport.toLowerCase()
      );
    }

    filtered = filtered.filter((post) => post.role === feedToggle);

    return filtered;
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        posts,
        setPosts,
        addPost,
        deletePost,
        tournaments,
        userLocation,
        selectedSport,
        setSelectedSport,
        feedToggle,
        setFeedToggle,
        showPostModal,
        setShowPostModal,
        locationPermission,
        getFilteredPosts,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
