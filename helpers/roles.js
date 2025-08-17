import {Role} from "testcafe";
import loginPageModel from "../models/login_page_model";

export const adminUser = Role("https://teamyap.app/login", async t => {
 await loginPageModel.submitLoginForm (
    "minhly6104@gmail.com",
    "Abcd@1234"
 );
});

export const regularUser = Role("https://teamyap.app/login", async t => {
    
    await loginPageModel.submitLoginForm (
        "minhly0461@gmail.com",
        "Abcd@1234"
    );
});