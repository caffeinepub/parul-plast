import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface QuoteRequest {
    id: bigint;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    companyName: string;
    quantity: bigint;
    phone: string;
    product: Product;
}
export enum Product {
    helmet = "helmet",
    seat = "seat",
    bubbleBag = "bubbleBag",
    epBox = "epBox",
    evaBox = "evaBox",
    evaPad = "evaPad",
    epeFoamBag = "epeFoamBag",
    puFoamProtector = "puFoamProtector",
    eptSealer = "eptSealer"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllQuoteRequests(): Promise<Array<QuoteRequest>>;
    getCallerUserRole(): Promise<UserRole>;
    getProducts(): Promise<Array<Product>>;
    isCallerAdmin(): Promise<boolean>;
    submitQuoteRequest(name: string, companyName: string, email: string, phone: string, product: Product, quantity: bigint, message: string): Promise<bigint>;
}
