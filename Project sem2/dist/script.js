async function ambilData() {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      const displayhtml = document.getElementById("data-product");
      data.forEach(product => {
        const Element = document.createElement("div");
        Element.className ="p-2 w-64 h-[480px] bg-white border-2 border-gray-200 rounded-xl transform transition-all hover:-translate-y-2 duration-300 shadow-lg hover:shadow-2xl mt-4 mb-4 lg:mt-0" 
        Element.innerHTML = `
        <a href="#" >
          <img src="${product.image}" class=" ">
        </a>
        <div class="p-2">
          <a href="#">
            <span class="text-xl font-bold">$. ${product.price.toLocaleString('id-ID')}</span>
            <p class="font-light text-sm mb-2">${product.title}</p>
          </a>
        </div>
        <div class="flex pl-25">
          <img src="/dist/img/rating (1).png" alt="" class="w-30 -mt-10">.
        </div>
        <div class="-mt-10">
          <a href="#" class="grid text-center">
            <p class="text-lg font-light rounded-md p-2" style="background-color: #FEE8E9;">Buy Now</p>
            <p class="text-lg font-light border-2 border-gray-200 rounded-md p-2">Add to Cart</p>
          </a>
        </div>
      `;


        displayhtml.appendChild(Element);
      });


    } catch (error) {
        console.error("Terjadi kesalahan saat mengambil data:", error);
    }
}

ambilData();




