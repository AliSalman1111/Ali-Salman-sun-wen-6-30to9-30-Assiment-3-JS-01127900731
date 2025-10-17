var inputName =document.getElementById("sitename");
var inputURL =document.getElementById("urlname");

var sites=[]



if(localStorage.getItem("sites")){
sites=JSON.parse(localStorage.getItem("sites"))
display(sites)
}

function add (){


  var siteName = inputName.value.trim();
  var siteURL = inputURL.value.trim();

 
  if (siteName === "" || siteURL === "") {
    alert("⚠️ Please enter both the site name and URL.");
    return;
  }

   if (siteName.length < 3) {
    alert("⚠️ Site name must be at least 3 characters long.");
    return;
  }
  var urlPattern = /^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

  if (!urlPattern.test(siteURL)) {
    alert("❌ Please enter a valid URL that starts with http:// or https://");
    return;
  }

 
  var site = {
    name: siteName,
    URl: siteURL
  };

  sites.push(site);
  localStorage.setItem("sites", JSON.stringify(sites));

  display();
  ResetAllInput();

}




function ResetAllInput() {
    inputURL.value="";

      inputName.value="";

}



function display(){

var cartona=""

for(var i=0;i<sites.length;i++){

    cartona+=`
    
    
         <tr>
      <th scope="row">${i+1}</th>
      <td>${sites[i].name}</td>
      <td><a href="${sites[i].URl}" class="btn btn-success"> <i class="fa-solid fa-eye pe-2"></i>
Visit
</a></td>
<td>    <button onclick="deleteprodect(${i})" class="btn btn-danger"> Delete</button>

</td>
    </tr> 
    
    
    `
}

 document.getElementById("item").innerHTML=cartona;


}


function deleteprodect(index) {

    sites.splice(index,1);

    localStorage.setItem("sites",JSON.stringify(sites));
    display(sites);
}