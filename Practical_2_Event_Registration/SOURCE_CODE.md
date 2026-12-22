# Source Code – Practical 2 Event Registration

This file contains the complete source code used in this practical. The original runnable files are also kept separately in this folder.


## `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>College Event Registration</title>
  <style>
    body { font-family: Arial, sans-serif; background: #f2f5fa; margin: 0; padding: 24px; }
    .container { max-width: 560px; margin: auto; background: white; padding: 26px; border-radius: 12px; box-shadow: 0 4px 18px #0002; }
    h1 { color: #173b68; }
    label { display: block; margin-top: 14px; font-weight: bold; }
    input, select { width: 100%; box-sizing: border-box; padding: 10px; margin-top: 6px; border: 1px solid #bbb; border-radius: 6px; }
    .choice { display: inline-block; font-weight: normal; margin-right: 16px; }
    .choice input { width: auto; }
    .buttons { display: flex; gap: 10px; margin-top: 20px; }
    button { padding: 10px 18px; border: 0; border-radius: 6px; cursor: pointer; }
    button[type=submit] { background: #173b68; color: white; }
  </style>
</head>
<body>
  <main class="container">
    <h1>TechFest 2027 – Registration</h1>
    <p>Join us for a day of technology, creativity, coding activities, and fun at our college event.</p>
    <form action="#" method="post">
      <label for="name">Participant Name</label>
      <input id="name" name="name" type="text" required placeholder="Enter your full name">

      <label for="email">Email Address</label>
      <input id="email" name="email" type="email" required placeholder="name@example.com">

      <label for="phone">Phone Number</label>
      <input id="phone" name="phone" type="tel" pattern="[0-9]{10}" required placeholder="10-digit phone number">

      <label for="dob">Date of Birth</label>
      <input id="dob" name="dob" type="date" required>

      <label for="category">Event Category</label>
      <select id="category" name="category" required>
        <option value="">Choose a category</option>
        <option>Coding Challenge</option>
        <option>Web Design</option>
        <option>Quiz Competition</option>
        <option>Gaming</option>
      </select>

      <label class="choice"><input type="checkbox" name="terms" required> I accept the event terms and conditions.</label>

      <div class="buttons">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  </main>
</body>
</html>
```
