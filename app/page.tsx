import "tailwindcss"
export default function Home() {
  return (
    <div className=" " >
      {/* Header*/}
      <header className="bg-white w-full h-22 flex justify-between px-50 sticky border border-gray-300 top-0 items-center gap-10">
        <img src="logo-ulangan.png" alt="" />
        <div className="flex gap-2">
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2 py-4">KATEGORI</a>
          </div>
          <div className="bg-white hover:bg-orange-500 flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">PENGHASILAN TAMBAHAN</a>
          </div>
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">PROMO</a>
          </div>
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">BUKU GRATIS</a>
          </div>
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">PEMBELIAN BUKU</a>
          </div>
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">BLOG</a>
          </div>
          <div className="bg-white hover:bg-orange-500   flex items-center justify-center">
            <a href="" className=" text-[12px] px-2">EBOOK RESELLER</a>
          </div>
        </div>
        <div className="flex gap-10">
          <a href=""><img src="shopping-bag.svg" alt="" className="w-7 scale-120 h-7" /></a>
          <a href=""><img src="search.svg" alt="" className="w-7 scale-80 h-7" /></a>
          <a href=""><img src="profile.svg" alt="" className="w-7 scale-120 h-7" /></a>
        </div>
      </header>
      {/* Sponsor*/}
      <div className="w-full h-100 bg-white px-50 py-10">
        <img src="sponsor.png" alt="" className="scale-103" />
      </div>
      <div className="w-full bg-white h-5 flex justify-center items-start gap-3">
        <img src="circle.svg" alt="" className="w-1.5 h-1.5" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
      </div>

      {/* Main*/}
      <main className="w-full bg-white px-45 h-full">
        <h1 className="text-red-700 text-[24px] font-bold">Buku Best Seller Juni</h1>
        <div className="flex flex-row mt-3 gap-1"><p>Diskon hingga 15% Pembelian via</p> <p><b>Website</b></p></div>

        <div className="grid grid-cols-6 py-7">
          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>


        </div>
      </main>

      <main className="w-full bg-white px-45 h-full">
        <h1 className="text-red-700 text-[24px] font-bold">Produk Terlaris</h1>

        <div className="grid grid-cols-6 ">
          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-8.jpg" alt="" className="rounded-lg" />
            <div className="flex gap-0.5">
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
              <img src="red-star.svg" alt="" className="w-5 h-5" />
            </div>
            <p>Buku Seri Kemahiran Hukum: Terampil Menangani Perkara Perdata</p>
            <div className="flex flex-col gap-1 font-bold text-red-600"> <p className="line-through">Rp 165.000 </p><p>Rp 140.250</p></div>

          </div>




        </div>
      </main>

      <main className="w-full bg-white px-45 h-full py-7">
        <h1 className="text-red-700 text-[24px] font-bold">Buku Teknologi Best Seller</h1>
        <div className="flex flex-row mt-3 gap-1"><p>Diskon hingga 15% Pembelian via</p> <p><b>Website</b></p></div>

        <div className="grid grid-cols-6 py-7">
          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>

          <div className="bg-white w-48 h-full rounded-xl border border-gray-100 p-2.5 hover:shadow-lg flex flex-col gap-2">
            <img src="shop-1.jpg" alt="" className="rounded-lg" />
            <p>Buku Aplikasi Internet of Things (IoT) dengan ARDUINO dan ANDROID “Membangun Smart Home dan Smart Robot berbasis Arduino dan Android”</p>
            <div className="flex gap-1 font-bold text-red-600"> <p className="line-through">Rp 72.000 </p><p>Rp 61.200</p></div>

          </div>




        </div>
        <h1 className="text-red-700 text-[20px] font-bold text-end">SEE MORE</h1>
      </main>
      {/* Bawah Main*/}
      <div className="bg-white w-full h-full px-45">
        <div className="grid grid-cols-5 px-5 place-items-center">
          <img src="press.jpg " alt="" className="size-40" />
          <img src="press.jpg " alt="" className="size-40" />
          <img src="press.jpg " alt="" className="size-40" />
          <img src="press.jpg " alt="" className="size-40" />
          <img src="press.jpg " alt="" className="size-40" />


        </div>
        <div className="w-full bg-white h-5 flex justify-center items-start gap-3">
          <img src="circle.svg" alt="" className="w-1.5 h-1.5" />
          <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
          <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
          <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
          <img src="circle.svg" alt="" className="w-1.5 h-1.5 opacity-40" />
        </div>
      </div>
      {/* Bawah Bawah Main*/}
      <div className="bg-white w-full h-full px-50 flex flex-col">
        <h1 className="text-red-700 text-[25px] font-bold">Event Deepublish Store</h1>
        <div className="grid grid-cols-3 py-3 mb-10">
          <div className="flex flex-col gap-4">
            <div className="w-85 h-50 ">
              <img src="event-1.webp" alt="" className="rounded-t-2xl object-cover w-full h-full" />
            </div>

            <div>
              <a href="" className="text-xl font-bold leading-6">Perkuat Budaya Literasi, Deepublish Store Goes To Campus Angkat Tema “Grow Before You Go”</a>
              <p className="text-gray-400 text-[12px]">Maret 6, 2026 /// Maret 6, 2026</p>
            </div>

            <p className="text-[13px] font-bold">Read More »</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="w-85 h-50 ">
              <img src="event-1.webp" alt="" className="rounded-t-2xl object-cover w-full h-full" />
            </div>

            <div>
              <a href="" className="text-xl font-bold leading-6">Perkuat Budaya Literasi, Deepublish Store Goes To Campus Angkat Tema “Grow Before You Go”</a>
              <p className="text-gray-400 text-[12px]">Maret 6, 2026 /// Maret 6, 2026</p>
            </div>

            <p className="text-[13px] font-bold">Read More »</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="w-85 h-50 ">
              <img src="event-1.webp" alt="" className="rounded-t-2xl object-cover w-full h-full" />
            </div>

            <div>
              <a href="" className="text-xl font-bold leading-6">Perkuat Budaya Literasi, Deepublish Store Goes To Campus Angkat Tema “Grow Before You Go”</a>
              <p className="text-gray-400 text-[12px]">Maret 6, 2026 /// Maret 6, 2026</p>
            </div>

            <p className="text-[13px] font-bold">Read More »</p>
          </div>


        </div>

        <div className="bg-red-500 w-100 h-0.5 rounded-full mb-10 self-center"></div>
      </div>

      <div className="w-full h-full bg-white flex flex-col px-45 text-center gap-3">
        <h1 className="text-[30px]  font-bold">Apakah Kamu Butuh Buku Referensi Kuliah?</h1>
        <p className="text-[17px]">Dapatkan buku kuliah terbaik dan terlengkap dengan harga paling pas di kantong mahasiswa hanya di Deepublish Store</p>

        <div className="w-160 h-full border shadow-xs text-left border-gray-200 font-bold self-center">
          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Deepublish Store Menjual Buku Apa Saja?</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Apakah Ada Promo?</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Apa Kelebihan Beli Buku di Deepublish?</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Deepublish Store, Toko Buku Online Terlangkap dan Pusatnya Buku Kuliah di Indonesia</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Buku yang Dijual di Deepublish Store</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Manfaat Membaca Buku</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

          <div className="flex justify-between gap-2 px-3 py-3 border border-gray-200">
            <p>Cara Merawat Buku</p>
            <img src="plus.svg" alt="" className="w-6 h-6" />
          </div>

        </div>

        <p className="text-[17px]">Yuk, beli buku kuliahmu supaya jadi mahasiswa berprestasi</p>
        <p className="font-bold text-[17px] italic">Deepublish Store, Pusatnya Buku Kuliah.</p>

        <div className="bg-red-700 w-55 rounded-full border flex items-center justify-center h-10 self-center">
          <p className="text-white text-[14px] ">LIHAT BUKU BEST SELLER</p>

        </div>

      </div>

      <div className="w-full h-full bg-white flex flex-col px-45 py-5 gap-5">
        <h1 className=" text-[25px] font-bold">Dimana Beli Buku Online? Di Deepublish Store</h1>
        <div className="flex flex-col gap-3">
          <p>Malas harus pergi ke toko buku? Hari serba canggih! Kamu tidak perlu pergi keluar rumah, ataupun tak perlu lagi menghabiskan bensin dan menghabiskan waktu. Cukup duduk manis di depan smartphone ataupun laptop kamu. Dan kamu bisa berbelanja apa saja di sana. Salah satunya adalah berbelanja buku-buku kuliah.</p>
          <p>Dimana beli buku online? Deepublish store jawabannya. Cukup scroll toko buku online, kamu akan menemukan banyak koleksi buku. Di sana kamu tidak hanya menemukan buku pendidikan saja loh. Tetapi juga menemukan banyak buku seperti self improvement, buku motivasi, buku biografi, buku pengayaan, buku ilmiah, hingga buku fiksi seperti novel.  </p>
          <p>Pokoknya deepublish store adalah toko buku online terlengkap, menarik karena selalu ada promo harga tiap bulannya. Tidak habis sampai disitu, di deepublish store juga selalu menyuguhkan buku-buku terbaru, terlengkap, eksklusif.</p>
          <p>Kenapa buku-buku deepublish store eksklusif? Karena setiap buku yang diterbitkan ditulis langsung oleh penulis yang berkompeten. Selain itu, buku terbitan deepublish hanya dijual oleh deepublish store dan anggota reseller saja. Sehingga tidak ditemukan di toko buku.</p>

        </div>
        <div className="flex gap-2 items-center">
          <img src="toggle-arrow.svg" alt="" className="w-5 -rotate-90 h-5" />
          <p>Tampilkan Lebih Banyak</p>
        </div>

      </div>

      <div className="bg-yellow-400 w-full h-1.5"></div>

      <div className="bg-white w-full h-full px-45 py-15 flex">
        <div className="w-65 h-full flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <img src="logo-ulangan.png" alt="" className="w-35" />
            <p className="text-[14px]">Deepublish Store adalah toko buku online dengan berbagai pilihan buku kuliah berkualitas dan terlengkap.</p>
          </div>
          <h1 className="font-bold text-[20px]">IKUTI KAMI</h1>
          <div className="flex gap-5 px-2">
            <div className="bg-gray-500 rounded-full w-5 h-5"><img src="/facebook.svg" alt="" className="w-full h-full scale-60 " /></div>
            <div className="bg-gray-500 rounded-full w-5 h-5"><img src="/youtube.svg" alt="" className="w-full h-full scale-60 " /></div>
            <div className="bg-gray-500 rounded-full w-5 h-5"><img src="/instagram.svg" alt="" className="w-full h-full scale-60 " /></div>
            <div className="bg-gray-500 rounded-full w-5 h-5"><img src="/facebook.svg" alt="" className="w-full h-full scale-60 " /></div>
          </div>
          <p className="text-[13px]">© 2026 All Right Reserved. Toko Buku Deepublish – CV. Budi Utama</p>

          <h1 className="font-bold text-[20px]">JAM PELAYANAN</h1>
          <div>
            <p className="text-[13px] font-bold">Senin - Jumat pukul 08.00 - 17.00 WIB</p>
            <p className="text-[12px]">(Pesan Sabtu/Mingu akan diproses Hari Senin)</p>
          </div>


        </div>
        <div className="flex flex-col gap-5 w-73">
          <h1 className="font-bold text-[20px]">LAYANAN</h1>
          <div className="text-[14px] flex flex-col gap-3">
            <p>· Menerbitkan Buku</p>
            <p>· Pengadaan Buku</p>
            <p>· Affiliasi BUku</p>
            <p>· Reseller Buku</p>
            <p>· Ebook Bisnis [Free]</p>
            <p>· Katalog Buku</p>
            <p>· Mitra Toko</p>

          </div>

          <h1 className="font-bold text-[20px]">Alamat</h1>
          <p className="text-[13px] font-bold">Jl.Rajawali G. Elang 6 No 3 RT/RW 005/033, Drono, Sardonoharjo, Ngaglik, Sleman, D.I Yogyakarta 55581</p>

         <h1 className="font-bold text-[20px]">Kontak Kami</h1>
         <div className="flex flex-col gap-2">
            <p className="text-[14px]">CS Pembelian Retail : 0815-1989-7193 (WA)</p>
            <p className="text-[14px]">CS Marketplace : 0811-2845-901 (WA)</p>
            <p className="text-[14px]">CS Reseller 1 : 0858-7818-8344 (WA)</p>
            <p className="text-[14px]">CS Pengadaan Buku 1: 0812-8630-4188 (WA)</p>
         </div>


        </div>

        <div className="flex flex-col gap-5 w-50">
          <h1 className="font-bold text-[20px]">Belanja</h1>

          <div className="text-[14px] flex flex-col gap-3">
            <p>· Testimoni</p>
            <p>· Informasi</p>
            <p>· Cara Belanja</p>
            <p>· Cara Bayar</p>
            <p>· Proses Pengiriman</p>
            <p>· Promo ⚡</p>

          </div >

          <h1 className="font-bold text-[20px]">Tentang Kami</h1>

          <div className="text-[14px] flex flex-col gap-2">
            <p>· FAQ</p>
            <p>· About US</p>
            <p>· EVENT PENTING 🚀</p>
            <p>· Testimoni</p>
            <p>· Buletin</p>
            <p>· Tentang Kami</p>
            <p>· Ajukan Partnership</p>

          </div >

        </div>

        <div className="flex flex-col gap-5 ">
          <h1 className="font-bold text-[20px]">MARKETPLACE</h1>
          <div className="flex ml-5 gap-3">
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            
          </div>
          <h1 className="font-bold text-[20px]">PEMBAYARAN</h1>

          <div className="flex ml-5 gap-3">
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            
          </div>
          <h1 className="font-bold text-[20px]">Pengiriman</h1>

          <div className="flex ml-5 gap-3">
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
            <div className="bg-gray-300 rounded-full size-14 overflow-hidden "> <img className="self-center" src="placeholder.svg" alt="" /></div>
          </div>

        </div>

      </div>

      <div className="bg-red-600 w-full h-12 py-2.5">
        <p className="text-center text-white text-[13px]">© 2026 Deepublish Store - Deepublish. All rights reserved.</p>

      </div>

      <div className="bg-white h-5 w-full"></div>
    </div>
  );
}
