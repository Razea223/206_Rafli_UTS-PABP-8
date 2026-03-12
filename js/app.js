
function getUsers(){
return JSON.parse(localStorage.getItem('users')||'[]')
}
function saveUsers(u){
localStorage.setItem('users',JSON.stringify(u))
}

function register(){
let u=document.getElementById('username').value
let p=document.getElementById('password').value
let users=getUsers()
if(users.find(x=>x.username===u)){
alert('Username sudah ada')
return
}
users.push({username:u,password:p})
saveUsers(users)
alert('Register berhasil')
window.location='index.html'
}

function login(){
let u=document.getElementById('username').value
let p=document.getElementById('password').value
let users=getUsers()
let user=users.find(x=>x.username===u && x.password===p)
if(user){
localStorage.setItem('login',u)
window.location='dashboard.html'
}else{
alert('Login gagal')
}
}

function logout(){
localStorage.removeItem('login')
window.location='index.html'
}

function getMhs(){
return JSON.parse(localStorage.getItem('mahasiswa')||'[]')
}
function saveMhs(d){
localStorage.setItem('mahasiswa',JSON.stringify(d))
}

function tambahMahasiswa(){
let nim=document.getElementById('nim').value
let nama=document.getElementById('nama').value
let jurusan=document.getElementById('jurusan').value
let email=document.getElementById('email').value
let data=getMhs()
data.push({id:Date.now(),nim,nama,jurusan,email})
saveMhs(data)
window.location='dashboard.html'
}

function loadTable(){
let data=getMhs()
let tb=document.getElementById('tbody')
if(!tb) return
tb.innerHTML=''
data.forEach(d=>{
tb.innerHTML+=`
<tr>
<td>${d.nim}</td>
<td>${d.nama}</td>
<td>${d.jurusan}</td>
<td>${d.email}</td>
<td>
<a class="btn-edit" href="edit.html?id=${d.id}">Edit</a>
<a class="btn-hapus" onclick="hapus(${d.id})">Hapus</a>
</td>
</tr>`
})
}

function hapus(id){
if(!confirm('Yakin hapus data?')) return
let data=getMhs().filter(x=>x.id!==id)
saveMhs(data)
loadTable()
}

function loadEdit(){
let params=new URLSearchParams(location.search)
let id=parseInt(params.get('id'))
let d=getMhs().find(x=>x.id===id)
if(!d) return
document.getElementById('id').value=d.id
document.getElementById('nim').value=d.nim
document.getElementById('nama').value=d.nama
document.getElementById('jurusan').value=d.jurusan
document.getElementById('email').value=d.email
}

function updateMahasiswa(){
let id=parseInt(document.getElementById('id').value)
let data=getMhs()
let i=data.findIndex(x=>x.id===id)
data[i]={
id,
nim:document.getElementById('nim').value,
nama:document.getElementById('nama').value,
jurusan:document.getElementById('jurusan').value,
email:document.getElementById('email').value
}
saveMhs(data)
window.location='dashboard.html'
}
