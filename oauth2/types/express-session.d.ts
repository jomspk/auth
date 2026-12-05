import "express-session";

declare module "express-session" {
    interface SessionData {
        authRequest?: {
            clientId: string;
            scope: string;
            state: string;
        };
    }
}
