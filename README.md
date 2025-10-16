# BadgerChat

A mobile chat application built with React Native and Expo that enables University of Wisconsin-Madison students to participate in topic-based chatrooms with secure authentication and real-time messaging.

## Overview

BadgerChat is a cross-platform mobile forum app that allows users to register accounts, join different chatrooms, create posts, and engage in community discussions. The app features JWT-based authentication, secure credential storage, and an intuitive drawer navigation system. Built as part of my CS571 coursework, this project demonstrates advanced mobile development skills including authentication flows, secure data storage, and real-time content management.

## Features

- **User Authentication**: Secure registration and login system with JWT tokens
- **Secure Storage**: Credentials stored using expo-secure-store for enhanced security
- **Multiple Chatrooms**: Navigate between different topic-based discussion rooms via drawer navigation
- **Post Management**: Create and delete posts with title and body content
- **Pull-to-Refresh**: Swipe down to fetch the latest messages in real-time
- **Guest Access**: Browse chatrooms without creating an account (read-only mode)
- **Modal Interface**: Clean modal UI for creating new posts
- **User-Specific Actions**: Delete functionality only available for user's own posts
- **Input Validation**: Real-time validation for registration (7-digit PIN, matching PINs)
- **Cross-Platform**: Runs seamlessly on both iOS and Android devices

## Screenshots

### Login & Registration
![Login and Registration](_figures/step1.png)

### Chatroom Navigation & Messages
![Chatrooms](_figures/step2.png)

### Create Post Modal
![Create Post](_figures/step3.png)

### Delete Own Posts
![Delete Post](_figures/step4.png)

### Logout & Guest Access
![Logout and Guest Mode](_figures/step5.png)
![Guest Access](_figures/step6.png)

## Technologies Used

- **React Native** - Cross-platform mobile development framework
- **Expo** - Development platform and tooling
- **React Navigation** - Drawer navigation for chatroom switching
- **expo-secure-store** - Encrypted storage for JWT tokens and credentials
- **JWT Authentication** - Token-based authentication system
- **JavaScript (ES6+)** - Primary programming language
- **React Hooks** - State management (useState, useEffect, useContext)
- **FlatList** - Efficient list rendering with pull-to-refresh
- **Modal** - Native modal component for post creation
- **Alert** - User feedback for actions
- **REST API** - Backend communication and data management

## Installation & Setup

**Prerequisites:**
- Node.js and npm installed
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator, Android Emulator, or Expo Go app on your phone

**Steps:**

1. Clone the repository:
   ```bash
   git clone https://github.com/Amitesh-ux/BadgerChat.git
   cd BadgerChat
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure API access:
   - Copy `config.example.js` to `config.js`
   - Add your CS571 API key (Note: The course API is no longer active as of 2025)

4. Start the development server:
   ```bash
   npm start
   ```

5. Run on your device:
   - Scan the QR code with Expo Go (iOS/Android)
   - Or press `i` for iOS Simulator / `a` for Android Emulator

## Technical Highlights

- **Secure Authentication Flow**: Implemented JWT-based authentication with secure token storage using expo-secure-store, ensuring credentials are encrypted on device
- **Complex Navigation**: Built a drawer navigation system combined with stack navigation for seamless chatroom browsing and authentication screens
- **Optimized List Rendering**: Used FlatList with pull-to-refresh for efficient rendering of message lists and real-time updates
- **Role-Based Actions**: Implemented conditional rendering to show delete buttons only for user-owned posts
- **Input Validation**: Created real-time form validation for registration (PIN length, matching PINs, username availability)
- **Modal Management**: Developed a modal-based post creation system with form validation and error handling
- **Guest Mode**: Implemented a read-only guest access system that encourages user conversion to registered accounts
- **State Management**: Managed authentication state across the entire app using Context API and secure storage
- **API Integration**: Built comprehensive REST API integration with proper error handling and user feedback

## What I Learned

- Implementing secure authentication systems in mobile applications with JWT
- Using expo-secure-store for encrypted credential storage
- Building complex navigation patterns with React Navigation (Drawer + Stack navigators)
- Managing authentication state across multiple screens and navigation flows
- Working with FlatList for performance-optimized list rendering
- Creating modal-based interfaces for user interactions
- Implementing pull-to-refresh functionality for real-time data updates
- Handling role-based UI rendering and permissions
- Building conversion funnels (guest to registered user flow)
- Mobile-specific considerations like keyboard types, auto-capitalization, and secure input fields

## Note

This project originally used the CS571 course API (Fall 2024), which is no longer operational. The API endpoints referenced in the code are for demonstration purposes.