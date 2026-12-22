# Source Code – Practical 3 Student Card

This file contains the complete source code used in this practical. The original runnable files are also kept separately in this folder.


## `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Student Information Card</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="student-card">
    <img class="photo" src="kanak-profile.jpg" alt="Portrait of Kanak Singh Dixit">
    <h1>Kanak Singh Dixit</h1>
    <p class="tag">B.Tech Student</p>
    <div class="details">
      <p><strong>Course:</strong> CSE – Artificial Intelligence &amp; Machine Learning</p>
      <p><strong>Institute:</strong> Rungta International Skills University, Bhilai</p>
      <p><strong>Interests:</strong> Technology, languages, dance, and creativity</p>
    </div>
    <a href="mailto:kanak.singh.dixit@rungta.org">Contact Student</a>
  </main>
</body>
</html>
```


## `style.css`

```css
* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh; display: flex; justify-content: center; align-items: center;
  padding: 20px; font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #e8efff, #fdf0e8);
}
.student-card {
  width: min(100%, 390px); text-align: center; background: white; padding: 30px;
  border: 2px solid #d6e0ef; border-radius: 18px; margin: 20px;
  box-shadow: 0 8px 25px #1c355522; transition: transform .25s, box-shadow .25s;
}
.student-card:hover { transform: translateY(-7px); box-shadow: 0 14px 30px #1c355533; }
.photo {
  width: 140px; height: 140px; margin: auto; border-radius: 50%; display: block;
  object-fit: cover; object-position: center 25%; border: 4px solid #dce8f8;
}
h1 { color: #173b68; font-size: 25px; margin-bottom: 6px; }
.tag { color: #b16b2d; font-weight: bold; margin-top: 0; }
.details { text-align: left; line-height: 1.55; margin: 22px 0; }
a { display: inline-block; padding: 11px 18px; color: white; background: #173b68; border-radius: 7px; text-decoration: none; }
a:hover { background: #b16b2d; }
@media (max-width: 480px) {
  .student-card { padding: 22px; margin: 8px; }
  h1 { font-size: 21px; }
}
```
