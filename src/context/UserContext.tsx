
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  name: string;
  role: 'student' | 'teacher' | 'admin';
  enrolledCourseIds: string[];
}

interface UserContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  enrollInCourse: (courseId: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  // On initial load, try to get user data from localStorage
  useEffect(() => {
    try {
        const storedUser = localStorage.getItem('campus-user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('campus-user');
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('campus-user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campus-user');
    router.push('/');
  };

  const enrollInCourse = (courseId: string) => {
    setUser(currentUser => {
        if (currentUser && currentUser.role === 'student' && !currentUser.enrolledCourseIds.includes(courseId)) {
            const updatedUser = {
                ...currentUser,
                enrolledCourseIds: [...currentUser.enrolledCourseIds, courseId]
            };
            localStorage.setItem('campus-user', JSON.stringify(updatedUser));
            router.push('/student/my-courses');
            return updatedUser;
        }
        return currentUser;
    });
  };

  return (
    <UserContext.Provider value={{ user, login, logout, enrollInCourse }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
