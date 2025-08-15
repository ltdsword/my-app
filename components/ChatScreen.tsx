    import 'react-native-get-random-values';
    import React, { useState, useRef, useEffect } from "react";
    import {
    View,
    Text,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
    } from "react-native";
    import * as ImagePicker from 'expo-image-picker';
    import { v4 as uuidv4 } from 'uuid'; // For generating a unique client ID

    // --- Types ---
    type Message = {
    id: string;
    role: "user" | "model";
    text: string;
    imageUri?: string; // For displaying user-selected images
    };

    type ImageAsset = {
    uri: string;
    type?: string; // This will hold the mimeType
    fileName?: string;
    };

    // --- Main Component ---
    export default function ChatScreen() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [prompt, setPrompt] = useState("");
    const [selectedImage, setSelectedImage] = useState<ImageAsset | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [clientId] = useState(uuidv4()); // Generate a unique ID for this session
    const scrollRef = useRef<ScrollView | null>(null);

    // --- Configuration ---
    const backendURL = "http://192.168.1.111:3000";
    // --- Functions ---
    const handlePickImage = async () => {
        console.log("Attempting to launch image library with Expo module...");

        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Sorry, we need camera roll permissions to make this work!');
        return;
        }

        try {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            quality: 0.7,
        });

        if (!result.canceled) {
            const image = result.assets[0]; 
            console.log('Image selected successfully:', image.uri);
            
            setSelectedImage({ 
            uri: image.uri, 
            type: image.mimeType,
            fileName: image.fileName ?? undefined,
            });
        } else {
            console.log('User cancelled image picker');
        }

        } catch (error) {
        console.error("An unexpected error occurred in launchImageLibraryAsync: ", error);
        Alert.alert("An Unexpected Error Occurred", "Could not open the photo library.");
        }
    };

    const sendMessage = async () => {
        if ((!prompt.trim() && !selectedImage) || isLoading) return;

        setIsLoading(true);
        const userMessageId = uuidv4();
        const modelMessageId = uuidv4();

        const userMsg: Message = { id: userMessageId, role: "user", text: prompt, imageUri: selectedImage?.uri };
        setMessages((prev) => [...prev, userMsg, { id: modelMessageId, role: "model", text: "" }]);
        const imageToSend = selectedImage; // Keep a reference to the image
        setPrompt("");
        setSelectedImage(null);
        setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);

        const formData = new FormData();
        formData.append("prompt", prompt);
        formData.append("clientId", clientId);

        if (imageToSend && imageToSend.uri) {
        const file = {
            uri: imageToSend.uri,
            type: imageToSend.type || 'image/jpeg',
            name: imageToSend.fileName || 'image.jpg',
        };
        formData.append("image", file as any);
        }

        try {
        const response = await fetch(`${backendURL}/chat`, {
            method: "POST",
            body: formData,
            headers: { 'Content-Type': 'multipart/form-data' },
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => null);
            throw new Error(errorData?.error || `HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        const responseText = data.text;

        setMessages((prev) =>
            prev.map((m) =>
            m.id === modelMessageId ? { ...m, text: responseText } : m
            )
        );

        } catch (error) {
        let errorMessage = "Failed to get response from server.";

        if (error instanceof Error) {
            // If it's a standard Error object, we can safely use its message
            errorMessage = error.message;
        } else {
            // If it's something else (e.g., a string was thrown), convert it to a string
            errorMessage = String(error);
        }
        
        console.error("Fetch error:", errorMessage);
        Alert.alert("Error", errorMessage);
        
        setMessages((prev) =>
            prev.map((m) =>
            m.id === modelMessageId ? { ...m, text: "Sorry, I ran into an error." } : m
            )
        );

        } finally {
        setIsLoading(false);
        }
    };

    // --- Render ---
    return (
        <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={5}
        >
        <ScrollView
            style={styles.chatContainer}
            ref={scrollRef}
            onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
            {messages.map((m) => (
            <View key={m.id} style={m.role === "user" ? styles.userBubble : styles.aiBubble}>
                {m.imageUri && <Image source={{ uri: m.imageUri }} style={styles.messageImage} />}
                <Text style={styles.msgText}>{m.text}</Text>
            </View>
            ))}
            {isLoading && messages[messages.length - 1]?.role === 'model' && (
            <View style={styles.aiBubble}>
                <ActivityIndicator size="small" color="#555" />
            </View>
            )}
        </ScrollView>

        <View style={styles.inputArea}>
            {selectedImage && (
            <View style={styles.imagePreviewContainer}>
                <Image source={{ uri: selectedImage.uri }} style={styles.imagePreview} />
                <TouchableOpacity onPress={() => setSelectedImage(null)} style={styles.removeImageButton}>
                <Text style={styles.removeImageText}>X</Text>
                </TouchableOpacity>
            </View>
            )}
            <View style={styles.inputContainer}>
            <TouchableOpacity onPress={handlePickImage} style={styles.attachButton}>
                <Text style={styles.attachButtonText}>+</Text>
            </TouchableOpacity>
            <TextInput
                style={styles.input}
                value={prompt}
                onChangeText={setPrompt}
                placeholder="Type or attach an image..."
                multiline
            />
            <TouchableOpacity onPress={sendMessage} disabled={isLoading} style={[styles.sendButton, isLoading && styles.sendButtonDisabled]}>
                <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
            </View>
        </View>
        </KeyboardAvoidingView>
    );
    }

    // --- Styles ---
    const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f5f5f5" },
    chatContainer: { flex: 1, paddingHorizontal: 12, paddingTop: 10 },
    userBubble: { alignSelf: "flex-end", backgroundColor: "#007AFF", padding: 10, borderRadius: 18, marginVertical: 5, maxWidth: "85%" },
    aiBubble: { alignSelf: "flex-start", backgroundColor: "#E5E5EA", padding: 10, borderRadius: 18, marginVertical: 5, maxWidth: "85%" },
    msgText: { fontSize: 16, color: "#000" },
    userBubble_msgText: { color: "#fff" }, // Specific text color for user bubbles
    messageImage: { width: 200, height: 200, borderRadius: 10, marginBottom: 8 },
    inputArea: { borderTopWidth: 1, borderColor: "#ddd", backgroundColor: '#fff' },
    imagePreviewContainer: { padding: 10, position: 'relative', width: 100 },
    imagePreview: { width: 80, height: 80, borderRadius: 10 },
    removeImageButton: { position: 'absolute', top: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 12, width: 24, height: 24, justifyContent: 'center', alignItems: 'center' },
    removeImageText: { color: 'white', fontWeight: 'bold' },
    inputContainer: { flexDirection: "row", paddingHorizontal: 10, paddingVertical: 8, alignItems: "flex-end" },
    attachButton: { padding: 10, justifyContent: 'center', alignItems: 'center', marginRight: 5 },
    attachButtonText: { fontSize: 24, color: '#007AFF', fontWeight: 'bold' },
    input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10, fontSize: 16, maxHeight: 120, backgroundColor: '#f0f0f0' },
    sendButton: { backgroundColor: "#007AFF", paddingHorizontal: 18, paddingVertical: 12, borderRadius: 20, marginLeft: 8 },
    sendButtonDisabled: { backgroundColor: '#A9A9A9' },
    sendButtonText: { color: "#fff", fontSize: 16, fontWeight: 'bold' },
    });