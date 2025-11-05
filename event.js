// Sayfa yüklendiğinde
window.addEventListener("load", () => {
  console.log("Sayfa yüklendi.");
});

const input = document.querySelector("#todoName");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");

/*MOUSE EVENTLERİ ( Fare Olayları)
1-click --> butonlara basıldığında işlem başlatmak için kullanılır.

2-dblclick --> çift tıklama yaptığında Bir öğeyi açmak, düzenleme 
moduna geçmek veya özel bir işlem yapmak için kullanılır.

3-mouseover --> Bir öğenin üzerine gelince renk, 
stil veya bilgi kutusu (tooltip) göstermek için kullanılır.

 */

addBtn.addEventListener("click", run);
addBtn.addEventListener("dblclick", run);
addBtn.addEventListener("mouseover", run);

function run(e) 
{
  console.log("Mouse olayı:", e.type);
}

/*INPUT EVENTLERİ (Girdi Kutusu)
1-focus ->bir inpusun içine odaklanınca çalışır

2-blur ->bir inputtan çıkınca tetiklenir

3-copy -> kullanıcı tarafından kopyalanan kısmı yakalıyor

4-paste --> Yapıştırılan veriyi yakalamak veya 
yapıştırmayı engellemek için kullanılır.

5-cut --> Kullanıcının metni kestiğini
 tespit edebilir veya kesmeyi engelleyebilirsin.

6-select  --> Kullanıcının hangi kısmı seçtiğini 
bulmak veya seçimi özel şekilde kullanmak için.
*/

input.addEventListener("focus", logEvent);
input.addEventListener("blur", logEvent);
input.addEventListener("copy", logEvent);
input.addEventListener("paste", logEvent);
input.addEventListener("cut", logEvent);
input.addEventListener("select", logEvent);

function logEvent(e) 
{
  console.log("Input olayı:", e.type);
}

/*Klavye Eventleri
1-keypress --> harf ve sayılarda tetiklenen eventtir.
2-keydown --> klavyedeki harf sayıve diğer özel tuşları da  algılar,
üzerine basınca çalışır
3-keyup --> tuştan elını kaldırdıgında çalışır



document.addEventListener("keydown",run);
function run(e)
{
  console.log(e.key);--> bastığımız tuşu yakalamk ıcın 
  console.log(e.keyCode); --> klavyeden girilen harflerin aski tablosundakı sayı karsılıklarını verir.
  console.log(e.which); --> hangi demek zaten keyCode ile aynı ışlevlerde kullanılabılırler

}
*/

document.addEventListener("keydown", function (e) {
  console.log("Keydown:", e.key, e.keyCode);
  
  // F5 engelleme , bu kısımı ekxtradan yazdım.
  if (e.keyCode ===116) {
    e.preventDefault();
    alert("Sayfa yenileme engellendi!");
  }
});

document.addEventListener("keyup", (e) => console.log("Keyup:", e.key));
document.addEventListener("keypress", (e) => console.log("Keypress:", e.key));

// --- Not ekleme işlemi ---
addBtn.addEventListener("click", function () {
  if (input.value.trim() === "") return;
  
  const li = document.createElement("li");
  li.textContent = input.value;
  todoList.appendChild(li);
  input.value = "";

  // Notlara çift tıklayınca “tamamlandı” efekti
  li.addEventListener("dblclick", () => {
    li.classList.toggle("done");
  });
});
