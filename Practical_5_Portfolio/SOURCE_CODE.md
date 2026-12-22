# Source Code – Practical 5 Portfolio

This file contains the complete source code used in this practical. The original runnable files are also kept separately in this folder.


## `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kanak Singh Dixit | Portfolio</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <nav class="navbar">
      <a class="brand" href="#home">Kanak.</a>
      <div class="nav-links">
        <a href="#about">About</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
      </div>
    </nav>
  </header>
  <main>
    <section id="home" class="hero">
      <img class="profile-photo" src="kanak-profile.jpg" alt="Portrait of Kanak Singh Dixit">
      <p class="eyebrow">HELLO, I'M</p>
      <h1>Kanak Singh Dixit</h1>
      <h2>B.Tech CSE – Artificial Intelligence &amp; Machine Learning</h2>
      <p>A curious learner exploring technology, creativity, and new possibilities.</p>
      <a class="button" href="#about">Explore My Portfolio</a>
    </section>
    <section id="about" class="section">
      <h2>About Me</h2>
      <p>I am a student at Rungta International Skills University, Bhilai. I enjoy learning new things, exploring technology, travelling, cooking, dancing, singing, and learning languages. I am currently building my foundation in computer science and web development.</p>
    </section>
    <section id="education" class="section">
      <h2>Education</h2>
      <div class="item"><h3>B.Tech – CSE (AI &amp; ML)</h3><p>Rungta International Skills University, Bhilai</p></div>
      <div class="item"><h3>Class 12 – CBSE</h3><p>Neeraj Public School, Rajnandgaon</p></div>
      <div class="item"><h3>Class 10 – CBSE</h3><p>Neeraj Vidya Mandir</p></div>
    </section>
    <section id="skills" class="section">
      <h2>Skills &amp; Interests</h2>
      <div class="chips"><span>HTML</span><span>CSS</span><span>Python Basics</span><span>Creative Thinking</span><span>Communication</span><span>Learning French</span></div>
    </section>
    <section id="contact" class="section">
      <h2>Contact</h2>
      <p>Email: <a href="mailto:kanak.singh.dixit@rungta.org">kanak.singh.dixit@rungta.org</a></p>
    </section>
  </main>
  <footer>© 2026 Kanak Singh Dixit · Personal Portfolio</footer>
</body>
</html>
```


## `style.css`

```css
* { box-sizing: border-box; scroll-behavior: smooth; }
body { margin: 0; font-family: Arial, sans-serif; color: #243247; background: #f7f9fc; line-height: 1.6; }
header { background: white; position: sticky; top: 0; box-shadow: 0 2px 10px #0000000d; }
.navbar { max-width: 1000px; margin: auto; padding: 16px 22px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.brand { font-size: 24px; font-weight: bold; color: #173b68; text-decoration: none; }
.nav-links { display: flex; flex-wrap: wrap; gap: 18px; }
.nav-links a { text-decoration: none; color: #34445b; }
.nav-links a:hover { color: #b16b2d; }
.hero { text-align: center; padding: 100px 20px; background: linear-gradient(135deg, #e8efff, #fff2e8); }
.profile-photo { width: 150px; height: 150px; object-fit: cover; object-position: center 25%; border-radius: 50%; border: 5px solid white; box-shadow: 0 4px 18px #173b6830; }
.eyebrow { letter-spacing: 4px; color: #b16b2d; font-weight: bold; }
.hero h1 { font-size: clamp(36px, 7vw, 60px); color: #173b68; margin: 8px 0; }
.hero h2 { font-size: 20px; font-weight: normal; }
.button { display: inline-block; margin-top: 18px; padding: 12px 20px; border-radius: 7px; color: white; background: #173b68; text-decoration: none; }
.section { max-width: 850px; margin: 35px auto; padding: 28px; background: white; border-radius: 12px; box-shadow: 0 3px 15px #00000009; }
.section h2 { color: #173b68; }
.item { border-left: 3px solid #b16b2d; padding-left: 15px; margin: 18px 0; }
.item h3 { margin-bottom: 2px; }
.item p { margin-top: 0; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; }
.chips span { background: #e8efff; color: #173b68; padding: 8px 13px; border-radius: 20px; }
footer { text-align: center; padding: 25px; color: #66758a; }
@media (max-width: 600px) {
  .navbar { flex-direction: column; }
  .nav-links { justify-content: center; gap: 12px; }
  .hero { padding: 70px 18px; }
  .section { margin: 18px 12px; padding: 22px; }
}

#contact a { color: #173b68; font-weight: bold; }
```
