def test_find_username_field(page):

    page.goto("Your_actual_login_url")

    username = page.locator('input[type="text"]')

    username.highlight()
