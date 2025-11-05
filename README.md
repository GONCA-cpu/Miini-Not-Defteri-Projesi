🇹🇷 Türkçe 
# 🧠 JavaScript Event Uygulaması

Bu proje, **JavaScript’te event (olay) kullanımı** konusunu öğrenmek ve pekiştirmek amacıyla hazırlanmıştır.  
Proje basit görünse de, içinde birçok **event türü** (klavye, mouse ve input eventleri) aktif olarak kullanılmıştır.  

---

## 🎯 Amaç
- Event'lerin (olayların) nasıl çalıştığını öğrenmek  
- Farklı event türlerini (click, dblclick, keydown, focus vb.) uygulamalı görmek  
- Kullanıcı etkileşimini algılayarak sayfadaki değişimleri kontrol etmek  

---

## ⚙️ Kullanılan Event Türleri

### 🖱️ **Mouse Eventleri**
- `click` → Bir elemana tıklandığında tetiklenir  
- `dblclick` → Çift tıklama olayını yakalar  
- `mouseover` → Fare, bir öğenin üzerine geldiğinde çalışır  

### ⌨️ **Klavye Eventleri**
- `keydown` → Klavyedeki tuşa basıldığında tetiklenir  
- `keyup` → Tuştan el çekildiğinde çalışır  
- `keypress` → Harf veya sayı tuşuna basıldığında tetiklenir  
- `preventDefault()` → Örneğin F5 ile sayfanın yenilenmesini engellemek için kullanıldı  

### 🧾 **Input Eventleri**
- `focus` → Input alanına girildiğinde tetiklenir  
- `blur` → Inputtan çıkıldığında çalışır  
- `copy` / `paste` / `cut` / `select` → Kullanıcının metin üzerinde yaptığı işlemleri algılar  

---

## 💻 Proje Özellikleri
- Kullanıcıdan input alarak etkileşim sağlar  
- Klavye kısayollarına tepki verir  
- Fare hareketleriyle bazı işlemler tetiklenir  
- F5 yenilemesi engellenmiştir (örnek amaçlı)  

---

## 🧩 Öğrenilenler
Bu proje sayesinde:
- JavaScript’te **eventListener** kullanımı öğrenildi  
- **Event parametreleri (e)** üzerinden `e.type`, `e.key`, `e.keyCode` gibi özellikler uygulandı  
- Kullanıcı eylemleriyle (click, yazma, kopyalama vb.) sayfa dinamik hale getirildi  

---

## 🚀 Nasıl Çalıştırılır?
1. Proje dosyasını indir veya klonla  
2. `events.html` dosyasını bir tarayıcıda aç  
3. Konsolu (F12 → Console) açarak event mesajlarını gözlemle  

---

## ✨ Geliştirici Notu
Bu proje, temel seviyede **event mantığını** öğrenmek için yapılmıştır.  
Amacım, hoca veya ekip arkadaşlarına bu konuyu uygulamalı olarak gösterebilmektir.  
Gelecekte bu yapıyı daha büyük bir “To-Do List” projesine dönüştürmeyi planlıyorum. 💡


 🇬🇧 English
🧠 JavaScript Event Application

This project was created to learn and practice the use of events in JavaScript.
Although it looks simple, it actively includes many types of events such as keyboard, mouse, and input events.

🎯 Purpose

To understand how JavaScript events work

To apply different types of events (click, dblclick, keydown, focus, etc.)

To detect user interactions and control changes on the page

⚙️ Event Types Used
🖱️ Mouse Events

click → Triggered when an element is clicked

dblclick → Triggered on a double-click

mouseover → Triggered when the mouse pointer hovers over an element

⌨️ Keyboard Events

keydown → Triggered when a key is pressed

keyup → Triggered when a key is released

keypress → Triggered when a letter or number key is pressed

preventDefault() → Used to prevent default browser actions (e.g., disabling F5 refresh)

🧾 Input Events

focus → Triggered when entering an input field

blur → Triggered when leaving an input field

copy / paste / cut / select → Detects user actions on input text

💻 Project Features

Captures user input and interactions

Responds to keyboard shortcuts

Reacts to mouse movements

Prevents F5 page refresh (for demonstration purposes)

🧩 What I Learned

Through this project:

I learned how to use addEventListener in JavaScript

I practiced accessing event parameters (e) such as e.type, e.key, and e.keyCode

I made the page interactive by reacting to user actions (clicking, typing, copying, etc.)

🚀 How to Run

Download or clone the project files

Open the index.html file in your browser

Open the console (F12 → Console) to observe the event logs

✨ Developer’s Note

This project was built to understand the basic logic of JavaScript events.
My goal was to demonstrate my understanding of the topic through a simple, hands-on example.
In the future, I plan to extend this project into a more advanced To-Do List application. 💡
