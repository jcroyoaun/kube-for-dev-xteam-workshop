import { Request, Response } from 'express';
import { userModel } from '../models/user.model';
import { validateUserData } from '../utils/validation';
import { ApiResponse, User, CreateUserRequest, UpdateUserRequest } from '../types';

export class UserController {
    // GET - Retrieve all users
    getAllUsers = (req: Request, res: Response<ApiResponse<User[]>>) => {
        const users = userModel.findAll();
        res.json({
            success: true,
            data: users,
            count: users.length
        });
    };

    // GET - Retrieve a specific user by ID
    getUserById = (req: Request, res: Response<ApiResponse<User>>) => {
        const user = userModel.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        res.json({
            success: true,
            data: user
        });
    };

    // POST - Create a new user
    createUser = (req: Request<{}, ApiResponse<User>, CreateUserRequest>, res: Response<ApiResponse<User>>) => {
        const { name, email, age }: CreateUserRequest = req.body;
        
        // Validate input
        const validationError = validateUserData(name, email);
        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }
        
        // Check if email already exists
        if (userModel.emailExists(email)) {
            return res.status(409).json({
                success: false,
                message: 'User with this email already exists'
            });
        }
        
        const newUser = userModel.create({ name, email, age });
        
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: newUser
        });
    };

    // PUT - Update an existing user
    updateUser = (req: Request<{ id: string }, ApiResponse<User>, UpdateUserRequest>, res: Response<ApiResponse<User>>) => {
        const user = userModel.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        const { name, email, age }: UpdateUserRequest = req.body;
        
        // Validate input
        const validationError = validateUserData(name, email);
        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }
        
        // Check if email already exists for another user
        if (userModel.emailExists(email, user.id)) {
            return res.status(409).json({
                success: false,
                message: 'Another user with this email already exists'
            });
        }
        
        const updatedUser = userModel.update(req.params.id, { name, email, age });
        
        res.json({
            success: true,
            message: 'User updated successfully',
            data: updatedUser!
        });
    };

    // DELETE - Delete a user
    deleteUser = (req: Request<{ id: string }>, res: Response<ApiResponse<User>>) => {
        const deletedUser = userModel.delete(req.params.id);
        
        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        res.json({
            success: true,
            message: 'User deleted successfully',
            data: deletedUser
        });
    };
}

export const userController = new UserController();