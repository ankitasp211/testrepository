package com.testingacademy.tests;

import com.testingacademy.pages.LoginPage;
import org.testng.Assert;
import org.testng.annotations.Test;

public class InvalidLoginTest extends BaseTest {

    @Test
    public void invalidLogin() {
        try {
            driver.get("https://login.salesforce.com/?locale=in");
            LoginPage login = new LoginPage(driver);
            login.doLogin("invalid_user@example.com", "InvalidPass123!");
            Assert.assertTrue(login.isLoginErrorDisplayed(), "Expected login error to be displayed for invalid credentials");
        } catch (Exception e) {
            Assert.fail(e.getMessage());
        }
    }
}
