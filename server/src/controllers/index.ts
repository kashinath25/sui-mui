import { Request, Response } from 'express';

export const getHome = (req: Request, res: Response) => {
    res.send('Welcome to the SUI MUI API');
};

// Additional controller functions can be added here as needed.