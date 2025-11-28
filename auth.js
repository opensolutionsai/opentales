const API_URL = 'https://sheetdb.io/api/v1/5nngo25l0w0v0';
const SECRET_KEY = 'storyverse_secret_key_change_this_in_production'; // In a real app, use env vars or user-derived keys

// Encryption Helpers
const Auth = {
    encrypt: (text) => {
        return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
    },

    decrypt: (ciphertext) => {
        const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
        return bytes.toString(CryptoJS.enc.Utf8);
    },

    hash: (text) => {
        return CryptoJS.SHA256(text).toString();
    },

    generateId: () => {
        return 'user_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
    },

    // API Interactions
    signup: async (name, username, email, password) => {
        const emailHash = Auth.hash(email);

        // Check if user exists
        const exists = await Auth.checkUserExists(emailHash);
        if (exists) {
            throw new Error('User already exists');
        }

        const user = {
            special_id: Auth.generateId(),
            account_name: Auth.encrypt(name),
            username: Auth.encrypt(username),
            email: emailHash, // Store hash for lookup
            password: Auth.hash(password) // Store hash for verification
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: user })
            });

            if (!response.ok) throw new Error('Signup failed');

            // Auto login after signup
            Auth.loginLocal(user, name, username); // Pass decrypted values
            return true;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    login: async (email, password) => {
        const emailHash = Auth.hash(email);
        const passwordHash = Auth.hash(password);

        try {
            // Search by email hash
            const response = await fetch(`${API_URL}/search?email=${emailHash}`);
            const data = await response.json();

            if (data.length === 0) {
                throw new Error('User not found');
            }

            const user = data[0];

            if (user.password !== passwordHash) {
                throw new Error('Invalid password');
            }

            // Decrypt data for local session
            const name = Auth.decrypt(user.account_name);
            const username = Auth.decrypt(user.username);

            Auth.loginLocal(user, name, username);
            return true;
        } catch (error) {
            console.error(error);
            throw error;
        }
    },

    checkUserExists: async (emailHash) => {
        try {
            const response = await fetch(`${API_URL}/search?email=${emailHash}`);
            const data = await response.json();
            return data.length > 0;
        } catch (error) {
            return false;
        }
    },

    loginLocal: (user, name, username) => {
        const session = {
            id: user.special_id,
            name: name,
            username: username,
            isLoggedIn: true
        };
        localStorage.setItem('storyverse_user', JSON.stringify(session));
        window.location.href = 'index.html';
    },

    logout: () => {
        localStorage.removeItem('storyverse_user');
        window.location.href = 'login.html';
    },

    getUser: () => {
        return JSON.parse(localStorage.getItem('storyverse_user'));
    },

    checkAuth: () => {
        const user = Auth.getUser();
        if (!user || !user.isLoggedIn) {
            // Optional: Redirect to login if page is protected
            // window.location.href = 'login.html';
            return null;
        }
        return user;
    }
};
