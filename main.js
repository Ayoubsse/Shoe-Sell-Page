let bigImgM = document.querySelector("main .big img");
let bigImgS = document.querySelector("section .big img");
let sec = document.querySelector("section");
let closeSec = document.querySelector("button.x");
let imgsM = document.querySelectorAll("main .photos ul li");
let imgsS = document.querySelectorAll("section .photos ul li");
let pre = document.querySelector(".pre");
let next = document.querySelector(".next");
let min = document.querySelector(".min");
let plus = document.querySelector(".plus");
let quant = document.querySelector(".num");
let amount;
let add = document.querySelector(".buy .add");
let spanAmount = document.querySelector(".price-one");
let spanQuant = document.querySelector(".amount-span");
let all = document.querySelector(".all");
let empty = document.querySelector(".empty");
let product = document.querySelector(".product");
let price = 125.0;
let not = document.querySelector(".amount");
let delet = document.querySelector(".delete");

bigImgM.onclick = function () {
  sec.style.display = "grid";
};

closeSec.onclick = function () {
  sec.style.display = "none";
};

imgsM.forEach(function (el) {
  el.onclick = function () {
    imgsM.forEach(function (el) {
      el.classList.remove("active");
    });
    el.classList.add("active");
    bigImgM.src = el.children[0].src;
  };
});

imgsS.forEach(function (el) {
  el.onclick = function () {
    imgsS.forEach(function (el) {
      el.classList.remove("active");
    });
    el.classList.add("active");
    bigImgS.src = el.children[0].src;
  };
});

pre.onclick = function () {
  for (let i = 0; i < imgsS.length; i++) {
    if (imgsS[i].classList.contains("active")) {
      imgsS[i].classList.remove("active");
      if (i === 0) {
        imgsS[3].classList.add("active");
        bigImgS.src = imgsS[3].children[0].src;
        break;
      } else {
        imgsS[i - 1].classList.add("active");
        bigImgS.src = imgsS[i - 1].children[0].src;
      }
    }
  }
};
next.onclick = function () {
  for (let i = 0; i < imgsS.length; i++) {
    if (imgsS[i].classList.contains("active")) {
      imgsS[i].classList.remove("active");
      if (i === 3) {
        imgsS[0].classList.add("active");
        bigImgS.src = imgsS[0].children[0].src;
        break;
      } else {
        imgsS[i + 1].classList.add("active");
        bigImgS.src = imgsS[i + 1].children[0].src;
        break;
      }
    }
  }
};

min.onclick = function () {
  if (quant.textContent === "0") {
    quant.textContent = "1";
  }
  quant.textContent = +quant.textContent - 1;
};
plus.onclick = function () {
  quant.textContent = +quant.textContent + 1;
};

add.onclick = function () {
  amount = quant.textContent;
  if (+amount !== 0) {
    spanQuant.textContent = amount;
    spanAmount.textContent = `$${price}.00`;
    all.textContent = `$${price * amount}.00`;
    empty.style.display = "none";
    product.style.display = "flex";
    not.textContent = amount;
    not.style.display = "flex";
  }
};

delet.onclick = function () {
  amount = 0;
  empty.style.display = "flex";
  product.style.display = "none";
  not.textContent = amount;
  not.style.display = "none";
};
