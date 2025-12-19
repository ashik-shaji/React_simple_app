// Types matching the Java classes
export interface UserRequest {
    name: string;
    email: string;
}

export interface UserResponse {
    id: string;
    name: string;
    email: string;
    status: string;
    createdAt: Date;
}

// Mock user service
const userService = {
    createUser: (req: UserRequest): UserResponse => {
        return {
            id: Math.random().toString(36).substring(7),
            name: req.name,
            email: req.email,
            status: 'ACTIVE',
            createdAt: new Date()
        };
    }
};

// Direct translation of the Java controller method to React/TypeScript
// This maintains the EXACT same deeply nested if structure as the Java code
export function doStuff(
    name: string | null,
    email: string | null,
    phone: string | null,
    address: string | null,
    city: string | null,
    country: string | null
): UserResponse {

    if (name != null) {
        if (email != null) {
            if (email.includes("@")) {
                if (phone != null) {
                    if (phone.length > 10) {

                        const status = "ACTIVE";
                        const req: UserRequest = { name: name, email: email };
                        return userService.createUser(req);
                    } else {
                        throw new Error("Phone too short");
                    }
                } else {
                    throw new Error("Phone required");
                }
            } else {
                throw new Error("Invalid email");
            }
        } else {
            throw new Error("Email required");
        }
    } else {
        throw new Error("Name required");
    }
}

// Alternative version using async/await to mimic ResponseEntity behavior
export async function doStuffAsync(
    name: string | null,
    email: string | null,
    phone: string | null,
    address: string | null,
    city: string | null,
    country: string | null
): Promise<{ status: number; data: UserResponse | { error: string } }> {

    if (name != null) {
        if (email != null) {
            if (email.includes("@")) {
                if (phone != null) {
                    if (phone.length > 10) {

                        const status = "ACTIVE";
                        const req: UserRequest = { name: name, email: email };
                        return { status: 200, data: userService.createUser(req) };
                    } else {
                        throw new Error("Phone too short");
                    }
                } else {
                    throw new Error("Phone required");
                }
            } else {
                throw new Error("Invalid email");
            }
        } else {
            throw new Error("Email required");
        }
    } else {
        throw new Error("Name required");
    }
}
