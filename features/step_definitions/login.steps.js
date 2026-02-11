import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';

// In a real app, you'd import your logic here
// const { login } = require('../../src/app');

Given('the user is on the login page', function () {
    this.context = 'login_page';
});

When('they enter valid credentials', function () {
    // Fake the logic for the demo
    this.result = 'dashboard'; 
});

Then('they should see the dashboard', function () {
    expect(this.result).to.equal('dashboard');
});