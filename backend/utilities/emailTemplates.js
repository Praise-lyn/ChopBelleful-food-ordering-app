const welcomeEmailTemplate = (name) => {
  return `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 10px; overflow: hidden;">

<!-- Header (TEAL COLOR) -->
<div style="background-color: #0d9488; padding: 20px; text-align: center;">
<h1 style="color: white; margin: 0; font-size: 28px;">ChopBelleful </h1>
</div>

<!-- Body -->
<div style="padding: 30px; background-color: #ffffff;">
<h2 style="color: #333333;">Welcome to the family, ${name}!</h2>
<p style="color: #555555; font-size: 16px; line-height: 1.5;">
We are absolutely thrilled to have you on board. ChopBelleful is your new home for the most delicious meals, delivered fast and fresh to your doorstep.
</p>
<p style="color: #555555; font-size: 16px; line-height: 1.5;">
Your account has been successfully created. You can now log in, browse our mouth-watering menu, and place your first order!
</p>

<div style="text-align: center; margin: 30px 0;">
<!-- Button (TEAL COLOR) -->
<a href="http://localhost:5173/login" style="background-color: #0d9488; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold; font-size: 16px;">
Start Ordering Now
</a>
</div>
</div>

<!-- Footer -->
<div style="background-color: #f4f4f4; padding: 15px; text-align: center; color: #888888; font-size: 12px;">
<p style="margin: 0;">&copy; ${new Date().getFullYear()} ChopBelleful. All rights reserved.</p>
<p style="margin: 5px 0 0 0;">If you didn't create this account, please ignore this email.</p>
</div>

</div>
`;
};

module.exports = { welcomeEmailTemplate };
