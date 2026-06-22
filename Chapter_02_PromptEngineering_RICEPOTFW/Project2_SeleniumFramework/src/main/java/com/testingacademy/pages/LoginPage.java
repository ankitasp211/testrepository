package com.testingacademy.pages;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.FindBy;
import org.openqa.selenium.support.PageFactory;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import java.time.Duration;

public class LoginPage {

    private final WebDriver driver;
    private final WebDriverWait wait;

    @FindBy(xpath = "//input[@id='username']")
    private WebElement username;

    @FindBy(xpath = "//input[@id='password']")
    private WebElement password;

    @FindBy(xpath = "//input[@id='Login']")
    private WebElement loginButton;

    @FindBy(xpath = "//div[contains(@class,'error') or contains(@id,'error')]")
    private WebElement loginError;

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(15));
        PageFactory.initElements(driver, this);
        wait.until(ExpectedConditions.visibilityOf(username));
    }

    public void enterUsername(String user) {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(username));
            username.clear();
            username.sendKeys(user);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public void enterPassword(String pass) {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(password));
            password.clear();
            password.sendKeys(pass);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public void clickLogin() {
        try {
            wait.until(ExpectedConditions.elementToBeClickable(loginButton));
            loginButton.click();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    public void doLogin(String user, String pass) {
        enterUsername(user);
        enterPassword(pass);
        clickLogin();
    }

    public boolean isLoginErrorDisplayed() {
        try {
            wait.until(ExpectedConditions.visibilityOf(loginError));
            return loginError.isDisplayed();
        } catch (Exception e) {
            return false;
        }
    }
}
