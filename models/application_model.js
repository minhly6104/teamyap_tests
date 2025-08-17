import {Selector} from "testcafe";
class ApplicationModel {
   constructor(){
    this.sidebar = Selector("#sidebar");
    this.mainContent = Selector("main");
    this.orgSettingsLink = Selector(".sidebar-link")
    .withText("Organization Settings").nth(1);
    this.toastNotification = Selector(".Toastify");
    this.mobileMenuButton = Selector ("#mobile_menu_btn");
   } 
}
 export default new ApplicationModel();