import { User, CreateUserRequest, UpdateUserRequest } from '../types';

class UserModel {
    private users: User[] = [];
    private nextId: number = 1;

    // Helper function to find user by ID
    findById(id: string): User | undefined {
        return this.users.find(user => user.id === parseInt(id));
    }

    // Get all users
    findAll(): User[] {
        return this.users;
    }

    // Create a new user
    create(userData: CreateUserRequest): User {
        const newUser: User = {
            id: this.nextId++,
            name: userData.name.trim(),
            email: userData.email.trim().toLowerCase(),
            age: userData.age || undefined,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.users.push(newUser);
        return newUser;
    }

    // Update an existing user
    update(id: string, userData: UpdateUserRequest): User | null {
        const user = this.findById(id);
        if (!user) {
            return null;
        }

        user.name = userData.name.trim();
        user.email = userData.email.trim().toLowerCase();
        user.age = userData.age || undefined;
        user.updatedAt = new Date().toISOString();

        return user;
    }

    // Delete a user
    delete(id: string): User | null {
        const userIndex = this.users.findIndex(user => user.id === parseInt(id));
        if (userIndex === -1) {
            return null;
        }

        return this.users.splice(userIndex, 1)[0];
    }

    // Check if email exists
    emailExists(email: string, excludeId?: number): boolean {
        return this.users.some(user => 
            user.email === email.trim().toLowerCase() && 
            (excludeId === undefined || user.id !== excludeId)
        );
    }

    // Get user count
    count(): number {
        return this.users.length;
    }
}

// Export singleton instance
export const userModel = new UserModel();