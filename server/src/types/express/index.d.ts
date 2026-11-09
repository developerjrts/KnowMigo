declare global {
  namespace Express {
    interface User {
      user: any;
    }
    interface Request {
      user?: User;
    }
  }
}

export {};
