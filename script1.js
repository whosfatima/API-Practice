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
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(res => {
            if (!res.ok) throw new Error('we dont have this user info')
            return res.json()
        })
}
// NOTE function get users posts
function GetUserPosts(userID) {
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userID}`)
        .then(res => {
            if (!res.ok) throw new Error('load Error')
            return res.json()
        })

}
