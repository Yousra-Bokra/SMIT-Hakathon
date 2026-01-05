
import supabase from "./config.js";


let name = document.getElementById("name")
let email = document.getElementById("email")
let password = document.getElementById("password")
let phone = document.getElementById("phone")

let formsubmit = document.getElementById("form-submit");


async function signup (e){
     e.preventDefault()
    try {
        if (!email.value) {
            alert("Please Enter your Email")
            return
        }
        if (!password.value) {
            alert("Please Enter your Password")
            return
        }
        const { data, error } = await supabase.auth.signUp(
            {
                email: email.value,
                password: password.value,
                options: {
                    data: {
                        name: name.value,
                        phone: phone.value,
                        
                    }
                }
            }
        )

         if (data) {
            // console.log(data, "send to Table ");
            console.log(data);
            let userinfo = data.user.user_metadata
            console.log(userinfo);
            
            const { error } = await supabase
                .from('Users')
                .insert({ Name: userinfo.name, Email: userinfo.email, Phone: userinfo.phone })
        }



        if (error) {
            console.log(error)
        } else {

            alert('signup succesfully')
            location.href = "./login.html";
        }

    } catch (err) {
        console.log(err);
    }
}




formsubmit && formsubmit.addEventListener("submit" , signup);



//////////////////////////////////////


let useremail = document.getElementById("email")
let userpassword = document.getElementById("password")

let loginpage = document.getElementById("login-page")

async function login(e) {
     e.preventDefault()
    try {
        if (!useremail.value) {
            alert("Please Enter your Email")
            return
        }
        if (!userpassword.value) {
            alert("Please Enter your Password")
            return
        }
        const { data, error } = await supabase.auth.signInWithPassword(
            {
                email: useremail.value,
                password: userpassword.value,
                
            }
        )

        if (error) {
            console.log(error)
        } else {
            location.href = "./create.html";
        }

    

    } catch (err) {
        console.log(err);
    }   
}


loginpage && loginpage.addEventListener("submit", login)



const postContainer = document.getElementById("postContainer");

//  Load Posts
async function loadPosts() {
  const { data, error } = await supabase
    .from("Posts")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.log(error);
    return;
  }

  postContainer.innerHTML = "";

  data.forEach(post => {
    postContainer.innerHTML += `
      <div class="col-md-4">
        <div class="card shadow rounded-4 overflow-hidden h-100">

          <img src="${post.Image}" class="card-img-top" style="height:200px; object-fit:cover">

          <div class="card-body">
            <h5 class="card-title">${post.Title}</h5>
            <p class="card-text">${post.Content}</p>

            <button class="btn btn-primary w-100 mb-2">Read More</button>

            <button class="btn btn-danger w-100"
              onclick="deletePost(${post.id})">
              🗑 Delete
            </button>
          </div>

        </div>
      </div>
    `;
  });
}

//  Delete Post
window.deletePost = async function(id) {

  const confirmDelete = confirm("Are you sure you want to delete this post?");
  if (!confirmDelete) return;

  const { error } = await supabase
    .from("Posts")
    .delete()
    .eq("id", id);

    if(error){
        alert("Delete failed ");
        console.log(error);
    }else {
        alert("Post deleted successfully ");
        loadPosts();
    }

  }




// 🧪 Initial load
loadPosts();
