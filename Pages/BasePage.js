class BasePage{
    constructor(page){
        this.page = page;
        this.baseURL = 'https://mazzakotrip.com/';
    }
    async navigateToHomePage(){
        await this.page.goto(this.baseURL);

    }
}
export default BasePage;