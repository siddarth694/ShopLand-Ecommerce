


let Reg=document.querySelector("#reg")
let rbox=document.querySelector(".register-box")//form
let log=document.querySelector("#login")
// let productcard=document.querySelector(".product-card")
let lbox=document.querySelector(".login-box")//form
let pro=document.querySelector(".products")
let home=document.querySelector("#home")
let cartb=document.querySelector("#cartb")
let btn=document.querySelector(".btn")
let rsubmit=document.querySelector("#rsubmit")
let lsubmit=document.querySelector("#lsubmit")
let invalid=document.querySelector("#invalid")
let cartli=document.querySelector("#cartli")
let cartbox=document.querySelector(".cart-bar")
// let nav=document.querySelector(".navbar")
let cartx=document.querySelector("#cartx")
let aside=document.querySelector("aside")
// let cartpro1=document.querySelector("#cartpro1")
let cartprice=document.querySelector("#cartprice")
let btn1=document.querySelector(".btn1")
let btn2=document.querySelector(".btn2")
let btn3=document.querySelector(".btn3")
let btn4=document.querySelector(".btn4")
let btn5=document.querySelector(".btn5")
let btn6=document.querySelector(".btn6")
let btn7=document.querySelector(".btn7")
let btn8=document.querySelector(".btn8")
let re1=document.getElementById("re1")
let box1=document.querySelector(".product-box1")
let box2=document.querySelector(".product-box2")
let box3=document.querySelector(".product-box3")
let box4=document.querySelector(".product-box4")
let box5=document.querySelector(".product-box5")
let box6=document.querySelector(".product-box6")
let box7=document.querySelector(".product-box7")
let box8=document.querySelector(".product-box8")
let total=document.querySelector("#total")
let f1=document.getElementById("f1")
let f2=document.getElementById("f2")
let f3=document.getElementById("f3")

let logoutBtn=document.getElementById("logout")
let b=document.body

let cartItems = new Set();










window.addEventListener("load", () => {
    if (localStorage.getItem("isLoggedIn") === "true") {
        lbox.style.display = "none";  
        rbox.style.display = "none";  
        pro.style.display = "block";  
    }
});











Reg.addEventListener("click",()=>{
    // console.log("hi");
    let d=rbox.classList.toggle("none")
    if(d){
        
        rbox.style.display="block"
        // productcard.style.display="none"
        pro.style.display="none"
        lbox.style.display="none"

    
    }

    else{
        rbox.style.display="block"
        // productcard.style.display="block"
        // pro.style.display="block"
        lbox.style.display="none"
        
        
    }
    
    
})
f3.addEventListener("click",()=>{
    // console.log("hi");
    let d=rbox.classList.toggle("none")
    if(d){
        
        rbox.style.display="block"
        // productcard.style.display="none"
        pro.style.display="none"
        lbox.style.display="none"

    
    }

    else{
        rbox.style.display="block"
        // productcard.style.display="block"
        // pro.style.display="block"
        lbox.style.display="none"
        
        
    }
    
    
})

//nav login

login.addEventListener("click",()=>{
    // console.log("hi");
 if (localStorage.getItem("isLoggedIn")=="true") {
      window.alert("already logged in")
    
 }
 else{
       let e=lbox.classList.toggle("none")
    if(e){
        
        
        lbox.style.display="block"
        pro.style.display="none"
        rbox.style.display="none"

    
    }

    else{
        lbox.style.display="block"
        // pro.style.display="block"
         rbox.style.display="none"
        
    }
 }
    

    
    
})
// footer login

f2.addEventListener("click",()=>{
 if (localStorage.getItem("isLoggedIn")=="true") {
      window.alert("already logged in")
    
 }
 else{
       let e=lbox.classList.toggle("none")
    if(e){
        
        
        lbox.style.display="block"
        pro.style.display="none"
        rbox.style.display="none"

    
    }

    else{
        lbox.style.display="block"
        // pro.style.display="block"
         rbox.style.display="none"
        
    }
 }
    
    
})
logoutBtn.addEventListener("click", () => {
      alert("Are you sure you want to logOut")
    localStorage.removeItem("isLoggedIn");
    alert("successfully logged out")
  
    location.reload(); 
});

//nav home
home.addEventListener("click",()=>{

    pro.style.display="block"
    rbox.style.display="none"
    lbox.style.display="none"
    
})

// footer home
f1.addEventListener("click",()=>{

    pro.style.display="block"
    rbox.style.display="none"
    lbox.style.display="none"
    
})

 
//cart add1'
let price1=document.getElementById("price1")
let pimg1=document.getElementById("pimg1")
let m1=document.getElementById("m1")






btn1.addEventListener("click",()=>{
    
    let productName = m1.innerText;
if (cartItems.has(productName)) {
    alert("Already added");  
    //  const quantity = parseInt(font1.innerText);
    const unitPrice = parseFloat(price1.innerText);

       updateTotal(-(unitPrice));  

    return; 
}
cartItems.add(productName);


    
    cartb.innerText++
    // box1.innerHTML=` <div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=1" alt="Product 1">
    //     <h3>Smart Watch</h3>
    //     <p>$59.99</p>
    //     <button>Remove</button><br>
    //    <button id="minus">-</button> <font id="f1">1</font> <button id="plus">+</button> `


       
     
    let d1=document.createElement("div")
    d1.id="pd1"
box1.append(d1)
let img1=document.createElement("img")
img1.src=pimg1.src
img1.alt="product1"
d1.append(img1)
let h31=document.createElement("h3")
d1.append(h31)
h31.innerText=m1.innerText
let p11=document.createElement("p")
p11.id="p11"
d1.append(p11)
p11=p11
p11.innerText=price1.innerText
let rb1=document.createElement("button")
rb1.id="rb1"
d1.append(rb1)
rb1.innerText="Remove "
let span1=document.createElement("div")
span1.id=span1
d1.append(span1)
let minbtn1=document.createElement("button")
minbtn1.id="minbtn1"
minbtn1.innerText="-"
span1.append(minbtn1)
let font1=document.createElement("font")
font1.id="font1"
font1.innerText="1"
span1.append(font1)

let plusbtn1=document.createElement("button")
plusbtn1.id="plusbtn1"
plusbtn1.innerText="+"
span1.append(plusbtn1)
let buy1=document.createElement("button")
buy1.id="buy1"
buy1.innerText="Buy Now"
d1.append(buy1)

// total.innerText+=p11.innerText
        
minbtn1.addEventListener("click",()=>{
    if(font1.innerText>1){
        font1.innerText--
        // p11.innerText=p11.innerText-price1.innerText
          updateTotal(-parseFloat(price1.innerText));
       
        
        
    }

    
})    
plusbtn1.addEventListener("click",()=>{
    font1.innerText++
    // p11.innerText=(price1.innerText*font1.innerText)
      updateTotal(parseFloat(price1.innerText));
   
    
})
rb1.addEventListener("click",()=>{
      cartb.innerText--
      cartItems.delete(m1.innerText); 

        const quantity = parseInt(font1.innerText);
    const unitPrice = parseFloat(price1.innerText);
    updateTotal(-(unitPrice * quantity));
  box1.innerHTML=" "
    
  
    
})
// d1.innerHTML+=`<button id="buy1">Buy Now</button>`
 buy1.addEventListener("click",()=>{
   
    
    
           cartItems.delete(m1.innerText);
           
           

        if( localStorage.getItem("isLoggedIn", "true")){
                box1.innerText=" "
                window.alert("order placed succesfully")

          
                  const quantity = parseInt(font1.innerText);
    const unitPrice = parseFloat(price1.innerText);
    updateTotal(-(unitPrice * quantity));
                cartb.innerText--     
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }



      


    

})
})

// cartadd2

btn2.addEventListener("click",()=>{

  let productName = m2.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price2.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);

    cartb.innerText++

    // cartpro2.innerHTML=`  <div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=2
    //     " alt="Product 2">
    //     <h3>Headphones</h3>
    //     <p>$39.99</p>
    //      <button>Remove</button>`
    let d1=document.createElement("div")
    d1.id="pd1"
box2.append(d1)
let img2=document.createElement("img")
img2.src=pimg2.src
img2.alt="product2"
d1.append(img2)
let h32=document.createElement("h3")
d1.append(h32)
h32.innerText=m2.innerText
let p12=document.createElement("p")
p12.id="p12"
d1.append(p12)
p12=p12
p12.innerText=price2.innerText
let rb2=document.createElement("button")
rb2.id="rb2"
d1.append(rb2)
rb2.innerText="Remove "
let span2=document.createElement("div")
span2.id=span2
d1.append(span2)
let minbtn2=document.createElement("button")
minbtn2.id="minbtn2"
minbtn2.innerText="-"
span2.append(minbtn2)
let font2=document.createElement("font")
font2.id="font2"
font2.innerText="1"
span2.append(font2)

let plusbtn2=document.createElement("button")
plusbtn2.id="plusbtn2"
plusbtn2.innerText="+"
span2.append(plusbtn2)
let buy2=document.createElement("button")
buy2.id="buy2"
buy2.innerText="Buy Now"
d1.append(buy2)


        
minbtn2.addEventListener("click",()=>{
    if(font2.innerText>1){
        font2.innerText--
        // p12.innerText=p12.innerText-price2.innerText
         updateTotal(-parseFloat(price2.innerText));
         console.log(updateTotal(-parseFloat(price2.innerText)));
         
         
        
    }

    
})    
plusbtn2.addEventListener("click",()=>{
    font2.innerText++
    // p12.innerText=Number(price2.innerText*font2.innerText)
     updateTotal(parseFloat(price2.innerText));
   
    
})
rb2.addEventListener("click",()=>{
      cartb.innerText--
      cartItems.delete(m2.innerText); 

        const quantity = parseInt(font2.innerText);
    const unitPrice = parseFloat(price2.innerText);
    updateTotal(-(unitPrice * quantity));
    box2.innerHTML=" "
      
  
})

  buy2.addEventListener("click",()=>{
      cartItems.delete(m2.innerText);
  
     if( localStorage.getItem("isLoggedIn", "true")){
                box2.innerText=" "
                cartb.innerText--
                   window.alert("order placed succesfully")
                   
                     const quantity = parseInt(font2.innerText);
    const unitPrice = parseFloat(price2.innerText);
    updateTotal(-(unitPrice * quantity));



              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})       

    
})


//   cartadd3  

btn3.addEventListener("click",()=>{
  
    let productName = m3.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price3.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);
 




    cartb.innerText++
    
    // cartpro3.innerHTML=`<div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=3" alt="Product 3">
    //     <h3>Sports Shoes</h3>
    //     <p>$89.99</p>
    //     <button>Remove</button>`
     let d1=document.createElement("div")
    d1.id="pd1"
box3.append(d1)
let img3=document.createElement("img")
img3.src=pimg3.src
img3.alt="product3"
d1.append(img3)
let h33=document.createElement("h3")
d1.append(h33)
h33.innerText=m3.innerText
let p13=document.createElement("p")
p13.id="p13"
d1.append(p13)
p13.innerText=price3.innerText
let rb3=document.createElement("button")
rb3.id="rb3"
d1.append(rb3)
rb3.innerText="Remove "
let span3=document.createElement("div")
span3.id="snap3"
d1.append(span3)
let minbtn3=document.createElement("button")
minbtn3.id="minbtn3"
minbtn3.innerText="-"
span3.append(minbtn3)
let font3=document.createElement("font")
font3.id="font3"
font3.innerText="1"
span3.append(font3)

let plusbtn3=document.createElement("button")
plusbtn3.id="plusbtn3"
plusbtn3.innerText="+"
span3.append(plusbtn3)
let buy3=document.createElement("button")
buy3.id="buy3"
buy3.innerText="Buy Now"
d1.append(buy3)
        
minbtn3.addEventListener("click",()=>{
    if(font3.innerText>1){
        font3.innerText--
        // p13.innerText=p13.innerText-price3.innerText
         updateTotal(-parseFloat(price3.innerText));
     
    }

    
})    
plusbtn3.addEventListener("click",()=>{
    font3.innerText++
    // p13.innerText=price3.innerText*font3.innerText
     updateTotal(parseFloat(price3.innerText));
      
})
rb3.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m3.innerText);
    box3.innerHTML=" "
        const quantity = parseInt(font3.innerText);
    const unitPrice = parseFloat(price3.innerText);
    updateTotal(-(unitPrice * quantity));
    btn3.style.dispaly="block"
})
 buy3.addEventListener("click",()=>{
      cartItems.delete(m3.innerText);
   
     if( localStorage.getItem("isLoggedIn", "true")){
                box3.innerText=" "
                   window.alert("order placed succesfully")
                          const quantity = parseInt(font3.innerText);
    const unitPrice = parseFloat(price3.innerText);
    updateTotal(-(unitPrice * quantity));
                   cartb.innerText--

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})
    
})


//  cart add4
btn4.addEventListener("click",()=>{

     let productName = m4.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price4.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);


    cartb.innerText++
      btn4.style.dispaly="none"
    // cartpro4.innerHTML=` <div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=4" alt="Product 4">
    //     <h3>Backpack</h3>
    //     <p>$45.99</p>
    //     <button>Remove</button>`
        
 let d1=document.createElement("div")
    d1.id="pd1"
box4.append(d1)
let img4=document.createElement("img")
img4.src=pimg4.src
img4.alt="product4"
d1.append(img4)
let h34=document.createElement("h3")
d1.append(h34)
h34.innerText=m4.innerText
let p14=document.createElement("p")
p14.id="p14"
d1.append(p14)
p14.innerText=price4.innerText
let rb4=document.createElement("button")
rb4.id="rb4"
d1.append(rb4)
rb4.innerText="Remove "
let span4=document.createElement("div")
span4.id="span4"
d1.append(span4)
let minbtn4=document.createElement("button")
minbtn4.id="minbtn4"
minbtn4.innerText="-"
span4.append(minbtn4)
let font4=document.createElement("font")
font4.id="font4"
font4.innerText="1"
span4.append(font4)

let plusbtn4=document.createElement("button")
plusbtn4.id="plusbtn2"
plusbtn4.innerText="+"
span4.append(plusbtn4)
let buy4=document.createElement("button")
buy4.id="buy4"
buy4.innerText="Buy Now"
d1.append(buy4)
        
minbtn4.addEventListener("click",()=>{
    if(font4.innerText>1){
        font4.innerText--
        // p14.innerText=p14.innerText-price4.innerText
         updateTotal(-parseFloat(price4.innerText));
         
    }

    
})    
plusbtn4.addEventListener("click",()=>{
    font4.innerText++
    // p14.innerText=price4.innerText*font4.innerText
     updateTotal(parseFloat(price4.innerText));
      
})
rb4.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m4.innerText);
    box4.innerHTML=" "
        const quantity = parseInt(font4.innerText);
    const unitPrice = parseFloat(price4.innerText);
    updateTotal(-(unitPrice * quantity))
      btn4.style.dispaly="block"
})

  buy4.addEventListener("click",()=>{
       cartItems.delete(m4.innerText);
     if( localStorage.getItem("isLoggedIn", "true")){
                box4.innerText=" "
                   window.alert("order placed succesfully")
                          const quantity = parseInt(font4.innerText);
    const unitPrice = parseFloat(price4.innerText);
    updateTotal(-(unitPrice * quantity));
                   cartb.innerText--

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})       

    

    
})


// cartadd5

btn5.addEventListener("click",()=>{

     let productName = m5.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price5.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);




    cartb.innerText++
      btn5.style.dispaly="none"
    // cartpro5.innerHTML=`<div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=5" alt="Product 5">
    //     <h3>Camera</h3>
    //     <p>$120.00</p> 
    //     <button>Remove</button>`

     let d1=document.createElement("div")
    d1.id="pd1"
box5.append(d1)
let img5=document.createElement("img")
img5.src=pimg5.src
img5.alt="product5"
d1.append(img5)
let h35=document.createElement("h3")
d1.append(h35)
h35.innerText=m5.innerText
let p15=document.createElement("p")
p15.id="p15"
d1.append(p15)
p15.innerText=price5.innerText
let rb5=document.createElement("button")
rb5.id="rb5"
d1.append(rb5)
rb5.innerText="Remove "
let span5=document.createElement("div")
span5.id="span5"
d1.append(span5)
let minbtn5=document.createElement("button")
minbtn5.id="minbtn5"
minbtn5.innerText="-"
span5.append(minbtn5)
let font5=document.createElement("font")
font5.id="font5"
font5.innerText="1"
span5.append(font5)

let plusbtn5=document.createElement("button")
plusbtn5.id="plusbtn5"
plusbtn5.innerText="+"
span5.append(plusbtn5)
let buy5=document.createElement("button")
buy5.id="buy5"
buy5.innerText="Buy Now"
d1.append(buy5)
        
minbtn5.addEventListener("click",()=>{
    if(font5.innerText>1){
        font5.innerText--
        // p15.innerText=p15.innerText-price5.innerText
         updateTotal(-parseFloat(price5.innerText));
          
    }

    
})    
plusbtn5.addEventListener("click",()=>{
    font5.innerText++
    // p15.innerText=price5.innerText*font5.innerText
     updateTotal(parseFloat(price5.innerText));
     
})
rb5.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m5.innerText);
    box5.innerHTML=" "
        const quantity = parseInt(font5.innerText);
    const unitPrice = parseFloat(price5.innerText);
    updateTotal(-(unitPrice * quantity))
      btn3.style.dispaly="block"
})
 buy5.addEventListener("click",()=>{
      cartItems.delete(m5.innerText);
   
     if( localStorage.getItem("isLoggedIn", "true")){
                box5.innerText=" "
                 window.alert("order placed succesfully")
                        const quantity = parseInt(font5.innerText);
    const unitPrice = parseFloat(price5.innerText);
    updateTotal(-(unitPrice * quantity));
                 cartb.innerText--

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})

    
    
})

// cart add 6
btn6.addEventListener("click",()=>{
    
      let productName = m6.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price6.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);



    cartb.innerText++
      btn3.style.dispaly="none"
    // cartpro6.innerHTML=`  <div class="product-card">
    //     <img src="https://picsum.photos/300/200?random=6" alt="Product 6">
    //     <h3>Sunglasses</h3>
    //     <p>$25.99</p> 
    //     <button>Remove</button>`
    
let d1=document.createElement("div")
    d1.id="pd1"
box6.append(d1)
let img6=document.createElement("img")
img6.src=pimg6.src
img6.alt="product6"
d1.append(img6)
let h36=document.createElement("h3")
d1.append(h36)
h36.innerText=m6.innerText
let p16=document.createElement("p")
p16.id="p16"
d1.append(p16)
p16.innerText=price6.innerText
let rb6=document.createElement("button")
rb6.id="rb6"
d1.append(rb6)
rb6.innerText="Remove "
let span6=document.createElement("div")
span6.id="span6"
d1.append(span6)
let minbtn6=document.createElement("button")
minbtn6.id="minbtn6"
minbtn6.innerText="-"
span6.append(minbtn6)
let font6=document.createElement("font")
font6.id="font6"
font6.innerText="1"
span6.append(font6)

let plusbtn6=document.createElement("button")
plusbtn6.id="plusbtn6"
plusbtn6.innerText="+"
span6.append(plusbtn6)
let buy6=document.createElement("button")
buy6.id="buy6"
buy6.innerText="Buy Now"
d1.append(buy6)
        
minbtn6.addEventListener("click",()=>{
    if(font6.innerText>1){
        font6.innerText--
        // p16.innerText=p16.innerText-price6.innerText
         updateTotal(-parseFloat(price6.innerText));
     
    }

    
})    
plusbtn6.addEventListener("click",()=>{
    font6.innerText++
    // p16.innerText=price6.innerText*font6.innerText
     updateTotal(parseFloat(price6.innerText));
     
})
rb6.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m6.innerText);
    box6.innerHTML=" "
        const quantity = parseInt(font6.innerText);
    const unitPrice = parseFloat(price6.innerText);
    updateTotal(-(unitPrice * quantity));
      btn6.style.dispaly="block"
})
 buy6.addEventListener("click",()=>{
      cartItems.delete(m6.innerText);
  if( localStorage.getItem("isLoggedIn", "true")){
                box6.innerText=" "
                   window.alert("order placed succesfully")
                          const quantity = parseInt(font6.innerText);
    const unitPrice = parseFloat(price6.innerText);
    updateTotal(-(unitPrice * quantity));
                   cartb.innerText--

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})

    
})


//  cart add7

btn7.addEventListener("click",()=>{

       let productName = m7.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price7.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);






    cartb.innerText++
      btn7.style.dispaly="none"
    // cartpro7.innerHTML=` <div class="product-card">
    //     <img src="https://picsum.photos/300/201?random=6" alt="Product 6">
    //     <h3>Sunglasses</h3>
    //     <p>$25.99</p> 
    //     <button>Remove</button>`
    let d1=document.createElement("div")
    d1.id="pd1"
box7.append(d1)
let img7=document.createElement("img")
img7.src=pimg7.src
img7.alt="product7"
d1.append(img7)
let h37=document.createElement("h3")
d1.append(h37)
h37.innerText=m7.innerText
let p17=document.createElement("p")
p17.id="p17"
d1.append(p17)
p17.innerText=price7.innerText
let rb7=document.createElement("button")
rb7.id="rb7"
d1.append(rb7)
rb7.innerText="Remove "
let span7=document.createElement("div")
span7.id="span7"
d1.append(span7)
let minbtn7=document.createElement("button")
minbtn7.id="minbtn7"
minbtn7.innerText="-"
span7.append(minbtn7)
let font7=document.createElement("font")
font7.id="font7"
font7.innerText="1"
span7.append(font7)

let plusbtn7=document.createElement("button")
plusbtn7.id="plusbtn7"
plusbtn7.innerText="+"
span7.append(plusbtn7)
let buy7=document.createElement("button")
buy7.id="buy7"
buy7.innerText="Buy Now"
d1.append(buy7)
        
minbtn7.addEventListener("click",()=>{
    if(font7.innerText>1){
        font7.innerText--
        // p17.innerText=p17.innerText-price7.innerText
         updateTotal(-parseFloat(price7.innerText));
        
    }

    
})    
plusbtn7.addEventListener("click",()=>{
    font7.innerText++
    // p17.innerText=price7.innerText*font7.innerText
     updateTotal(parseFloat(price7.innerText));
    
})
rb7.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m7.innerText);
    box7.innerHTML=" "
        const quantity = parseInt(font7.innerText);
    const unitPrice = parseFloat(price7.innerText);
    updateTotal(-(unitPrice * quantity));
      btn7.style.dispaly="block"
})
 buy7.addEventListener("click",()=>{
      cartItems.delete(m7.innerText);
    
     if( localStorage.getItem("isLoggedIn", "true")){
                box7.innerText=" "
                   window.alert("order placed succesfully")
                          const quantity = parseInt(font7.innerText);
    const unitPrice = parseFloat(price7.innerText);
    updateTotal(-(unitPrice * quantity));
                   cartb.innerText--

                

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})

    
})


//  cart add8

btn8.addEventListener("click",()=>{

  let productName = m8.innerText;
 
  
if (cartItems.has(productName)) {
    alert("Already added");
     const unitPrice = parseFloat(price8.innerText);

       updateTotal(-(unitPrice));
    return; 
}
cartItems.add(productName);



    cartb.innerText++
      btn8.style.dispaly="none"
    // cartpro8.innerHTML=`  <div class="product-card">
    //     <img src="https://picsum.photos/300/202?random=6" alt="Product 6">
    //     <h3>Sunglasses</h3>
    //     <p>$25.99</p>
    //     <button>Remove</button>`
let d1=document.createElement("div")
    d1.id="pd1"
box8.append(d1)
let img8=document.createElement("img")
img8.src=pimg8.src
img8.alt="product8"
d1.append(img8)
let h38=document.createElement("h3")
d1.append(h38)
h38.innerText=m8.innerText
let p18=document.createElement("p")
p18.id="p18"
d1.append(p18)
p18.innerText=price8.innerText
let rb8=document.createElement("button")
rb8.id="rb8"
d1.append(rb8)
rb8.innerText="Remove "
let span8=document.createElement("div")
span8.id="span8"
d1.append(span8)
let minbtn8=document.createElement("button")
minbtn8.id="minbtn8"
minbtn8.innerText="-"
span8.append(minbtn8)
let font8=document.createElement("font")
font8.id="font8"
font8.innerText="1"
span8.append(font8)

let plusbtn8=document.createElement("button")
plusbtn8.id="plusbtn8"
plusbtn8.innerText="+"
span8.append(plusbtn8)
let buy8=document.createElement("button")
buy8.id="buy8"
buy8.innerText="Buy Now"
d1.append(buy8)
        
minbtn8.addEventListener("click",()=>{
    if(font8.innerText>1){
        font8.innerText--
        // p18.innerText=p18.innerText-price8.innerText
         updateTotal(-parseFloat(price8.innerText));
      
    }

    
})    
plusbtn8.addEventListener("click",()=>{
    font8.innerText++
    // p18.innerText=price8.innerText*font8.innerText
     updateTotal(parseFloat(price8.innerText));
    
})
rb8.addEventListener("click",()=>{
     cartb.innerText--
       cartItems.delete(m8.innerText);
    box8.innerHTML=" "
        const quantity = parseInt(font8.innerText);
    const unitPrice = parseFloat(price8.innerText);
    updateTotal(-(unitPrice * quantity));
      btn8.style.dispaly="block"
})
 buy8.addEventListener("click",()=>{
      cartItems.delete(m8.innerText);
   if( localStorage.getItem("isLoggedIn", "true")){
                box8.innerText=" "
                 window.alert("order placed succesfully")
                        const quantity = parseInt(font8.innerText);
    const unitPrice = parseFloat(price8.innerText);
    updateTotal(-(unitPrice * quantity));
                 cartb.innerText--

              
        }
       else{
           window.alert("please login to continue ")
      lbox.style.display="block"
      pro.style.display="none"

       }




})

    
})
//cart remove8
 cartpro8.addEventListener("click",(e)=>{
  e.target.innerText=="Remove"
//   console.log("hi");
 cartpro8.innerHTML=" "
  
 })





rsubmit.addEventListener("click",()=>{

     
    window.localStorage.setItem("FullName",rinp1.value)
    window.localStorage.setItem("Email Adres",rinp2.value)
    window.localStorage.setItem("passowrd",rinp3.value)
    window.localStorage.setItem("confrim password",rinp4.value)

    alert("Registered Successfully")
    rbox.style.display="none"
    pro.style.display="block"


})

lsubmit.addEventListener("click",()=>{
    if(linp1.value==window.localStorage.getItem("Email Adres") && linp2.value==window.localStorage.getItem("passowrd")){
       
         localStorage.setItem("isLoggedIn", "true");

        pro.style.display="block"
        window.alert("I Am not A Robot")
        alert("successfully LoggedIn")
        linp1.value=""
        linp2.value=""
        lbox.style.display="none"
        
    }
     else if(linp1.value!=window.localStorage.getItem("Email Adres") || linp2.value!==window.localStorage.getItem("passowrd")){
       invalid.innerText="Incorrect Email or Password"
       linp1.value=""
        linp2.value=""
     }
    
})
cartli.addEventListener("click",()=>{
      aside.style.transform="translateY(615px)"
       aside.style.transitionDuration="2s"
       aside.style.transitionTimingFunction="ease"
})
cartx.addEventListener("click",()=>{
        aside.style.transform="translateY(-615px)"
       aside.style.transitionDuration="2s"
           aside.style.transitionTimingFunction="ease_in"

})
let totalAmount = 0;

function updateTotal(change) {
    totalAmount += change;
    total.innerText = totalAmount.toFixed(2);
}

btn1.onclick = () => updateTotal(parseFloat(price1.innerText));
btn2.onclick = () => updateTotal(parseFloat(price2.innerText));
btn3.onclick = () => updateTotal(parseFloat(price3.innerText));
btn4.onclick = () => updateTotal(parseFloat(price4.innerText));
btn5.onclick = () => updateTotal(parseFloat(price5.innerText));
btn6.onclick = () => updateTotal(parseFloat(price6.innerText));
btn7.onclick = () => updateTotal(parseFloat(price7.innerText));
btn8.onclick = () => updateTotal(parseFloat(price8.innerText));

let shop=document.getElementById("shopbutton")
let hdiv=document.getElementById("hdiv")
shop.addEventListener("click",()=>{

    hdiv.style.display="none"
    pro.style.dispaly="block"

})











    
    


