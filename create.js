import supabase from "./config.js";

let postform = document.getElementById("postform");

async function create(e) {
  e.preventDefault();

  // Form fields
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;
  let file = document.getElementById("uplodepic").files[0];

  // Logged-in user
  let { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    alert("Please before login");
    return;
  }

  // 🖼 Image Upload
  let fileName = Date.now() + "_" + file.name;

  let { error: uploadError } = await supabase
    .storage
    .from("Images")
    .upload(fileName, file);

  if (uploadError) {
    alert("Picture not uplode");
    return;
  }

  let imageUrl = supabase
    .storage
    .from("Images")
    .getPublicUrl(fileName)
    .data.publicUrl;

  // 🗃 Save post in table
  let { error } = await supabase
  .from("Posts")
  .insert([{
    Title: title,
    Content: content,
    Image: imageUrl,
    User_id: user.id
  }]);

  if (error) {
    alert("Post could not be saved");
  } else {
    alert("Post published successfully");
    // location.href = "post.html";
  }
}

postform && postform.addEventListener("submit", create);
