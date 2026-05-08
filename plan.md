### WhatsApp Clone Implementation Plan

1. **Type Definitions**: Define `User`, `Message`, and `Conversation` interfaces.
2. **Authentication Flow**:
   - `AuthLayout`: Wrapper for auth screens.
   - `LoginForm`: Phone/Email login simulation.
   - `SignupForm`: New user registration.
3. **Chat Interface**:
   - `ChatLayout`: Main container with Sidebar and ChatWindow.
   - `Sidebar`: Search bar, conversation list, and user profile header.
   - `ChatWindow`: Header (contact info), MessageList (scrollable), and MessageInput.
   - `MessageBubble`: Styled bubbles for sent/received messages.
4. **Responsive Strategy**:
   - Mobile: Single view (List OR Chat).
   - Desktop: Side-by-side view.
5. **Animation & UX**:
   - Use `framer-motion` for page transitions and message appearance.
   - Use `sonner` for auth success/error feedback.
6. **State Management**: Mock user session and conversation data to demonstrate functionality.