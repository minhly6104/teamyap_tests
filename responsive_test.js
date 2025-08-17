import applicationModel from "./models/application_model";
import { adminUser } from "./helpers/roles";

fixture ("Teamyap responsive test")
.page("https://teamyap.app/feed")
.beforeEach(async t => {
await t.useRole(adminUser);
});
test
.after(async t=> {
    await t.maximizeWindow();
})
("The application hides the sidebar when resizing viewport", async t => {
await t.maximizeWindow();

await t
.expect(applicationModel.mobileMenuButton.visible)
.notOk();

await t.resizeWindow(175, 500);

await t
.expect(applicationModel.mobileMenuButton.visible)
.ok();
});