// EmailJS Initialize
emailjs.init("XdqGFvk4uQ1jc4Wdp");


// Select Elements

let addButtons = document.querySelectorAll(".add-btn");
let removeButtons = document.querySelectorAll(".remove-btn");

let cartItems = document.getElementById("cartItems");
let total = document.getElementById("total");

let bookBtn = document.getElementById("bookNow");
let message = document.getElementById("message");

let heroButton = document.getElementById("bookServiceBtn");
let bookingSection = document.getElementById("services");


// Cart Data

let items = JSON.parse(localStorage.getItem("items")) || [];

let totalAmount = Number(localStorage.getItem("total")) || 0;



// Hero Button Scroll

heroButton.addEventListener("click", function(){

    bookingSection.scrollIntoView({
        behavior:"smooth"
    });

});





// Add Items

addButtons.forEach(function(button){


    button.addEventListener("click",function(){


        let name = button.getAttribute("data-name");

        let price = Number(
            button.getAttribute("data-price")
        );


        items.push({
            name:name,
            price:price
        });


        totalAmount += price;


        saveCart();

        updateCart();


    });


});






// Remove Items

removeButtons.forEach(function(button){


    button.addEventListener("click",function(){


        let name = button.getAttribute("data-name");


        let index = items.findIndex(function(item){

            return item.name == name;

        });



        if(index != -1){


            totalAmount -= items[index].price;


            items.splice(index,1);


            saveCart();

            updateCart();


        }


    });


});







// Save Cart

function saveCart(){


    localStorage.setItem(
        "items",
        JSON.stringify(items)
    );


    localStorage.setItem(
        "total",
        totalAmount
    );


}






// Update Cart

function updateCart(){


    cartItems.innerHTML="";


    if(items.length == 0){


        cartItems.innerHTML=
        "<li>No items added.</li>";


    }


    else{


        items.forEach(function(item){


            let li=document.createElement("li");


            li.innerText =
            item.name + " - ₹" + item.price;


            cartItems.appendChild(li);



        });


    }



    total.innerText = totalAmount;


}




// Load Cart When Page Opens

updateCart();







// Book Service


bookBtn.addEventListener("click",function(){



let fullname =
document.getElementById("fullname").value;


let email =
document.getElementById("email").value;


let phone =
document.getElementById("phone").value;





// Empty Check

if(fullname=="" || email=="" || phone==""){


    alert("Please fill all details");

    return;

}






// Cart Check


if(items.length==0){


    alert("Please add service first");

    return;

}






// Email Validation


let emailPattern =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;



if(!emailPattern.test(email)){


    alert("Enter valid email");

    return;

}





// Phone Validation


let phonePattern =
/^[0-9]{10}$/;



if(!phonePattern.test(phone)){


    alert("Enter valid 10 digit phone number");

    return;

}







// EmailJS Data


let templateParams = {


    fullname:fullname,

    email:email,

    phone:phone,

    services:
    items.map(item=>item.name).join(", "),


    total:totalAmount


};






emailjs.send(
    "service_6gtxaka",
    "template_95p52n3",
    templateParams
)



.then(function(){


    message.innerText =
    "Thank you for booking! We will contact you soon.";


    localStorage.clear();


    items=[];

    totalAmount=0;


    updateCart();



})



.catch(function(error){


    console.log(error);


    alert("Email sending failed");


});



});









// Newsletter

let subscribeBtn = document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", function () {

    let name = document.getElementById("newsName").value;
    let email = document.getElementById("newsEmail").value;

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name == "" || email == "") {
        alert("Please fill all details");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Enter valid email");
        return;
    }

    let templateParams = {
        fullname: name,
        email: email
    };

    emailjs.send(
        "service_6gtxaka",
        "template_95p52n3",
        templateParams
    )

    .then(function () {
        alert("Subscribed Successfully!");
        document.getElementById("newsName").value = "";
        document.getElementById("newsEmail").value = "";
    })

    .catch(function (error) {
        console.log(error);
        alert("Email sending failed");
    });

});