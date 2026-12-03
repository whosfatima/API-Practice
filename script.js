let container = document.querySelector('.container')
let section = document.querySelector('section')
let header = document.querySelector('header')

// NOTE function for wait
function wait(second) {
    return new Promise((Resolve) => {
        setTimeout(Resolve, second * 1000)
    })
}
// NOTE function for getting users info
function GetUser(id) {
    return fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => {
            if (!res.ok) throw new Error('we dont have this user info')
            return res.json()
        })
}
// NOTE function get users posts
function GetUserPosts(userID) {
    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userID}`)
        .then(res => {
            if (!res.ok) throw new Error('load Error')
            return res.json()
        })

}

// NOTE function show users info
function showUsersInfo(id) {

    header.innerHTML = `
       <div class="left">
            <h3>User Info</h3>
      <p><span>name: </span>${id.name}</p>
      <p><span>username: </span>${id.username}</p>
          </div>
          <div class="right">
            <h3>Contact Info</h3>
      <p><span>email: </span>${id.email}</p>
      <p><span>phone: </span>${id.phone}</p>
          </div>
    `
}

// NOTE show Users Post
function showUsersPost(posts) {
    posts.forEach(element => {
        section.innerHTML += `
      <div class="part">
  <h3><span><i class="fa-regular fa-comments"></i></span>${element.title}</h3>
  <p>${element.body}</p>
</div>
      `
    });

}

// NOTE get all the info together
function all(idNumber) {
    GetUser(idNumber)
        .then(res => {
            showUsersInfo(res)
            return wait(2).then(() => res)
        })
        .then(user => GetUserPosts(user.id))
        .then(post => showUsersPost(post))
        .catch(err => container.innerHTML=`<p class='errorHandler'>${err}</p>`)
}
all(31)