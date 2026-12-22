import nodemailer from 'nodemailer';
export const makeTransport = options => nodemailer.createTransport(options);
