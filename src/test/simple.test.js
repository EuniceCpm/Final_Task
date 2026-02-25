describe ('SauceDemo page', () => {
    beforeEach (async () => {
        const myBaseUrl = browser.options.baseUrl;
        await browser.url(myBaseUrl);
    });
    it ('Check page title', async () =>{
        await expect(browser).toHaveTitle('Swag Labs');

    });

    it ('Test Login form with empty credentials', async () =>{
    
     await $('#user-name').setValue('kjfdnk');
     await $('#password').setValue('sdf659');
     await $('#user-name').click();
     await browser.keys(['Control', 'a', 'NULL']);
     await browser.keys('Backspace');
     await $('#password').click();
     await browser.keys(['Control', 'a', 'NULL']);
     await browser.keys('Backspace');
     await $('#login-button').click();
     await expect(await $('.error-message-container.error')).toHaveText('Epic sadface: Username is required');

     
     
    });

    it ('Test Login form with credentials by passing Username', async () =>{
    
     await $('#user-name').setValue('kjfdnk');
     await $('#password').click();
     await browser.keys('Enter');
     await $('#password').click();
     await browser.keys(['Control', 'a', 'NULL']);
     await browser.keys('Backspace');
     await $('#login-button').click();
     await expect(await $('.error-message-container.error')).toHaveText('Epic sadface: Password is required');

    });

    it ('Test Login form with credentials by passing Username & Password', async () =>{
    
     await $('#user-name').setValue('standard_user');
     await $('#password').setValue('secret_sauce');
     await $('#login-button').click();
     await expect(await $('.app_logo')).toHaveText('Swag Labs');

    });
    
    // it('Agregar nuevo doctor', async () =>{
    //     await pages('dashboard').sideMenu.item('doctors').click();
    //     await pages('doctors').doctorListHeader.addNewDoctorBtn.click();
    //     await pages('doctors').addDoctorModal.rootEl.waitForDisplayed();

    //     await pages('doctors').addDoctorModal.input('name').setValue('José Pérez');
    //     await pages('doctors').addDoctorModal.input('phone').setValue('2222222222');
    //     await pages('doctors').addDoctorModal.input('email').setValue('mail@test.com');
    //     await pages('doctors').addDoctorModal.input('education').setValue('Basic');
    //     await pages('doctors').addDoctorModal.input('designation').setValue('Test');

    //     await pages('doctors').addDoctorModal.saveBtn.click();

    //     await expect(pages('doctors').addDoctorModal.rootEl).not.toBeDisplayed();

        
    //     await expect(pages('doctors').specialistCard(8).name).toHaveText('Dr. José Pérez');
    //     await expect(pages('doctors').specialistCard(8).education).toHaveText('Basic', {ignoreCase: true});

    // })

    // it ('Cerrar modal de agregar nuevo doctor', async () =>{
    //     await pages('dashboard').sideMenu.item('doctors').click();
    //     await pages('doctors').doctorListHeader.addNewDoctorBtn.click();
    //     await pages('doctors').addDoctorModal.rootEl.waitForDisplayed();
    //     await pages('doctors').addDoctorModal.closeBtn.click();
    //     await expect(pages('doctors').addDoctorModal.rootEl).not.toBeDisplayed();

    
    // });
}
)