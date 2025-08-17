import applicationModel from "./models/application_model";
import loginPageModel from "./models/login_page_model";

fixture("TeamYap Login")
 .page("https://teamyap.app/login");

test
.meta ({"priority": "high"})
("User with valid account can log in", async t => {
    await loginPageModel.submitLoginForm(
        "minhly6104@gmail.com",
        "Abcd@1234"
    );
 await t
 .expect(applicationModel.sidebar.innerText)
 .contains("NGUYEN MINH LY");
});