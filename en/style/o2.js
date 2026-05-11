document.addEventListener("DOMContentLoaded", () => {
  var page_app = document.querySelector('#page_app');
  var page_id = document.querySelector('#page_id');
  if (page_app) {
    var xhttp = new XMLHttpRequest();
    xhttp.open("GET", "/v/" + page_app.value + '/' + page_id.value + "?t=" + (new Date().getTime()), true);
    xhttp.send();
  }
  const form = document.querySelector('#subscribeForm')
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      axios({
        method: 'post',
        url: form.getAttribute('action'),
        data: Array.from(form.querySelectorAll("input,textarea")).reduce((acc, input) => ({
          ...acc, [input.name]: input.value
        }), {})
      }).then(function (response) {
        alert(response.data.msg);
        form.reset()
      })
        .catch(function (error) {
          for (r in error.response.data.errors) {
            alert(error.response.data.errors[r][0])
          }
        });
      ;
    });
  }
  const current_menu_link = document.querySelector('.main-header ul.menu li a[href="' + decodeURI(window.location.href.replace(/\/$/, "")) + '"]');
  if (current_menu_link)
    current_menu_link.classList.add('is-active')

});
var $breaking_container = document.querySelector('#breakings'),
  $breaking_news_array = [],
  $current_breaking_index = 0;
document.addEventListener("DOMContentLoaded", () => {
  /*breaking news*/
  if ($breaking_container) {
    $breaking_container.style.display = 'block';
    update_breaking(1);
    show_breaking();
    setInterval(function () {
      update_breaking();
    }, 10000);
    setInterval(function () {
      show_breaking();
    }, 5000);
  }
});

function update_breaking(show) {
  var xhttp = new XMLHttpRequest();
  xhttp.responseType = 'json';
  xhttp.onload = () => {
    if (xhttp.response) {
      $breaking_news_array = xhttp.response;
      if (show !== undefined)
        show_breaking();
    } else {
      $breaking_news_array = [];
    }
  };
  xhttp.open("GET", "/breaking.json?t=" + (new Date().getTime()), true);
  xhttp.send();
}

function show_breaking() {
  if ($breaking_news_array.length > 0) {
    var $record = $breaking_news_array[($current_breaking_index++) % $breaking_news_array.length]
    $breaking_container.querySelector('.breaking-title').textContent = $record.title;
    $breaking_container.querySelector('.breaking-title').setAttribute('href', ($record.link ? $record.link : 'javascript:;'));
  } else {
  }
}

function dd($var) {
  console.log($var);
}