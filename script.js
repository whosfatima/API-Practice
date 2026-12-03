let container = document.querySelector('.container')
let section = document.querySelector('section')
let header = document.querySelector('header')

function wait(second) {
  return new Promise((Resolve) => {
    setTimeout(Resolve, second * 1000)
  })
}

function GetUser(id) {
  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then(res => {
      if (!res.ok) throw new Error('we dont have this user info')
      return res.json()
    })
    .then(res => {
      header.innerHTML = `
      
          <div class="left">
            <h3>User Info</h3>
      <p><span>name: </span>${res.name}</p>
      <p><span>username: </span>${res.username}</p>
          </div>
          <div class="right">
            <h3>Contact Info</h3>
      <p><span>email: </span>${res.email}</p>
      <p><span>phone: </span>${res.phone}</p>
          </div>
       
        `
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${res.id}`)
        .then(resCo => {
        //  if (!res.ok) throw new Error('we dont have this user info')
          return resCo.json()
        })
        .then(resDo => {
          console.log(resDo);
          resDo.forEach(element => {
            section.innerHTML += `
      <div class="part">
  <h3><span><i class="fa-regular fa-comments"></i></span>${element.title}</h3>
  <p>${element.body}</p>
</div>
      `
          });
        })
    })
    .catch(err => {
      container.innerHTML = `<p class='errorHandler'>${err}</p>
      
      `
    })

}
GetUser(10)

