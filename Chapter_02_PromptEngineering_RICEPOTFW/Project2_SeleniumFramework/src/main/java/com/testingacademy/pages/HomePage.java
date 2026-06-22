package com.testingacademy.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.PageFactory;

public class HomePage {

    private final WebDriver driver;

    public HomePage(WebDriver driver) {
        this.driver = driver;
        PageFactory.initElements(driver, this);
    }

    public boolean isAt() {
        try {
            return !driver.getCurrentUrl().contains("login.salesforce.com");
        } catch (Exception e) {
            return false;
        }
    }
}
