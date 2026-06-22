package com.testingacademy.tests;

import com.testingacademy.pages.HomePage;
import com.testingacademy.pages.LoginPage;
import org.testng.Assert;
import org.testng.SkipException;
import org.testng.annotations.Test;

public class ValidLoginTest extends BaseTest {

    @Test
    public void validLogin() {
        String user = System.getProperty("validUser");
        String pass = System.getProperty("validPass");
        if (user == null || pass == null) {
            throw new SkipException("Valid credentials not provided via system properties");
        }
        try {
            driver.get("https://login.salesforce.com/?locale=in");
            LoginPage login = new LoginPage(driver);
            login.doLogin(user, pass);
            HomePage home = new HomePage(driver);
            Assert.assertTrue(home.isAt(), "Expected to be at home page after valid login");
        } catch (Exception e) {
            Assert.fail(e.getMessage());
        }
    }
}
