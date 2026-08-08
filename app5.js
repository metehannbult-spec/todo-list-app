const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const uyariKutusu = document.getElementById("uyariKutusu");
const todoList = document.getElementById("todoList");
const filterInput = document.getElementById("filter");
addBtn.addEventListener("click", function(){
    const görevMetni = todoInput.value;
    if (görevMetni === "") {
       uyariKutusu.innerHTML = '<div class="alert alert-danger">Lütfen bir görev giriniz</div>';
       setTimeout(function() {
        uyariKutusu.innerHTML = "";
        

       }, 3000);
       return;
    }
    
    const yeniGörev = document.createElement("li");
    yeniGörev.textContent = görevMetni;
    yeniGörev.className = "list-group-item";
    todoList.appendChild(yeniGörev);
    todoInput.value = "";
    // Onay (Tamamlandı) butonunu yarat
    const tamamButonu = document.createElement("button");
    tamamButonu.innerHTML = '<i class="fa-solid fa-check"></i>'; // FontAwesome Tik İşareti
    tamamButonu.className = "btn btn-success btn-sm float-end me-2"; // btn-success yeşil yapar, me-2 silme butonuyla arasına boşluk koyar

// Butonu görevin (li) içine ekle
    yeniGörev.appendChild(tamamButonu);
    tamamButonu.addEventListener("click", function() {
          yeniGörev.classList.toggle("yapildi");
           
        });
    const silButonu = document.createElement("button");
    silButonu.innerHTML = '<i class="fa-solid fa-x"></i>';
    silButonu.className = "btn btn-danger btn-sm float-end";
    yeniGörev.appendChild(silButonu);
    todoList.appendChild(yeniGörev);
    todoInput.value = "";
    addTodoToStorage(görevMetni);
    silButonu.addEventListener("click", function() {
        yeniGörev.remove();
        deleteTodoFromStorage(görevMetni);
    });
    });
    filterInput.addEventListener("keyup", function() {
        const filterValue = filterInput.value.toLowerCase();
        const todoItems = todoList.getElementsByTagName("li");
       
        for (let i = 0; i < todoItems.length; i++) {
            const itemText = todoItems[i].textContent.toLowerCase();
            if (itemText.includes(filterValue)) {
                todoItems[i].style.display = "block";
            } else {
                todoItems[i].style.display = "none";
            }
        }
        
    });
    // 1. Hafızadan görevleri okuma fonksiyonu
function getTodosFromStorage() {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = []; // Eğer hafızada "todos" adında bir kayıt yoksa, boş bir dizi oluştur.
    } else {
        todos = JSON.parse(localStorage.getItem("todos")); // Varsa, o metni al ve JavaScript dizisine çevir.
    }
    return todos;
}

// 2. Hafızaya yeni görev ekleme fonksiyonu
function addTodoToStorage(newTodo) {
    let todos = getTodosFromStorage(); // Yukarıdaki fonksiyonu çağırıp mevcut listeyi elimize alıyoruz.
    todos.push(newTodo); // Kullanıcının girdiği yeni görevi bu listenin sonuna ekliyoruz.
    localStorage.setItem("todos", JSON.stringify(todos)); // Güncel listeyi tekrar metne çevirip hafızaya kaydediyoruz.
}
// Sayfa yüklendiğinde tetiklenecek olay
document.addEventListener("DOMContentLoaded", function() {
    let todos = getTodosFromStorage(); // Hafızadaki listeyi elimize alıyoruz

    // Listede dönüp her bir görev için ekrana kutucukları (li) çiziyoruz
    todos.forEach(function(todo) {
        // Yeni bir li (görev) elemanı yarat
        const yeniGörev = document.createElement("li");
        yeniGörev.textContent = todo; 
        yeniGörev.className = "list-group-item";

        // Kırmızı silme butonunu yarat
        const silButonu = document.createElement("button");
        silButonu.innerHTML = '<i class="fa-solid fa-x"></i>';
        silButonu.className = "btn btn-danger btn-sm float-end";

        // Yeşil tamamlandı (onay) butonunu yarat
        const tamamButonu = document.createElement("button");
        tamamButonu.innerHTML = '<i class="fa-solid fa-check"></i>';
        tamamButonu.className = "btn btn-success btn-sm float-end me-2";

        // Butonları görevin (li) içine, görevi de listeye ekle
        yeniGörev.appendChild(silButonu);
        yeniGörev.appendChild(tamamButonu);
        todoList.appendChild(yeniGörev);

        // Kırmızı butona tıklayınca (Ekrandan ve hafızadan silme işlevi)
        silButonu.addEventListener("click", function() {
            yeniGörev.remove();
            deleteTodoFromStorage(todo);
        });

        // Yeşil butona tıklayınca (Üstünü çizme işlevi)
        tamamButonu.addEventListener("click", function() {
            yeniGörev.classList.toggle("yapildi");
        });
    });
});
// 3. Hafızadan görev silme fonksiyonu
function deleteTodoFromStorage(silinecekGörev) {
    let todos = getTodosFromStorage(); // Önce güncel listeyi al
    
    // Listede dön, sildiğimiz metni bulduğunda diziden (array) çıkar
    todos.forEach(function(todo, index) {
        if (todo === silinecekGörev) {
            todos.splice(index, 1); // splice: o indeksteki 1 elemanı siler
        }
    });
    
    localStorage.setItem("todos", JSON.stringify(todos)); // Temizlenmiş listeyi tekrar hafızaya kaydet
}