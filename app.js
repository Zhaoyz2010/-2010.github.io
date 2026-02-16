function login() {
    const username = document.getElementById("username").value; 
    const password1 = document.getElementById("password1").value;
    const password2 = document.getElementById("password2").value; 
    if (username.trim() === "") {
        alert("用户名不能为空！");
    } else if (password1.trim() === "" || password2.trim() === "") {
        alert("密码不能为空！");
    } else if (username.length < 3) {
        alert("用户名长度必须大于等于3！");
    } else if (password1 !== password2) {
        alert("密码不相等！");
    } else if (password1.length < 8 || password2.length < 8) {
        alert("密码长度必须大于等于8！")
    } else {
        alert(`欢迎${username}！`)
    }
}