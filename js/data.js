/** بيانات المنتجات والفيديوهات — أضف price و specs لاحقاً عند توفرها */
const EAGLE_BIKE = {
  brand: {
    nameAr: "إيجل بايك",
    nameEn: "Eagle Bike",
    tagline: "شحن لجميع محافظات مصر",
    facebook: "https://www.facebook.com/eaglebike0",
    location: "أبو حمص، البحيرة، مصر",
    hours: "يومياً من 11 صباحاً حتى 11 مساءً — مغلق يوم الجمعة",
    offer: {
      text: "احجز بمقدم 100,000 جنيه واحصل على خوذة هدية",
      depositEgp: 100000,
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0CgDsNwhckzPEjEevgyVcxUJz1X3XTMwLqMUzUGh7LBFEWhk1taHcgYVUit1zZNXvl",
      image: "20_gold_naked_bike_booking_offer_100k_helmet_pfbid0cgdsn",
    },
  },
  phones: {
    sales: ["01127010000", "01113222200", "01119994559"],
    spareParts: ["01050211383", "01050211387", "01050211389"],
    whatsappPrimary: "201127010000",
  },
  categories: [
    { id: "all", labelAr: "الكل" },
    { id: "motorcycles", labelAr: "موتوسيكلات" },
    { id: "scooters", labelAr: "سكوترات" },
    { id: "electric", labelAr: "كهرباء" },
    { id: "tricycle", labelAr: "تروسيكل وعربيات" },
  ],
  reels: [
    {
      id: "2041338056542727",
      titleAr: "الفيجوري ٨٠٠ واط",
      subtitleAr: "سكوتر كهربائي — عرض شحن مجاني لفترة محدودة",
      url: "https://www.facebook.com/reel/2041338056542727",
      image: "26_reel_fiori_800w_electric_bike_2041338056542727",
    },
    {
      id: "1169660795997382",
      titleAr: "Keeway T2 — 650 واط",
      subtitleAr: "سكوتر كهربائي",
      url: "https://www.facebook.com/reel/1169660795997382",
      image: "24_reel_keeway_t2-650w_red_electric_scooter_1169660795997382",
    },
    {
      id: "1020904900504217",
      titleAr: "EDV MAX 3000",
      subtitleAr: "سكوتر كهربائي ماكسي",
      url: "https://www.facebook.com/reel/1020904900504217",
      image: "25_reel_edv_max_3000_blue_maxi_scooter_1020904900504217",
    },
    {
      id: "1445118544000462",
      titleAr: "الجديد شديد",
      subtitleAr: "وصل حديثاً — شاهد على فيسبوك",
      url: "https://www.facebook.com/reel/1445118544000462",
      image: "reel_1445118544000462_placeholder",
    },
  ],
  products: [
    {
      id: "keeway-rk200cbf",
      nameAr: "Keeway RK200CBF",
      category: "motorcycles",
      image: "04_keeway_rk200cbf_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02vKQLdimLDc7kCqnSqACL6gnHLZnE2r2bNBSW161uGXbgekyNj2A7jUVuXBuafwXml",
      price: null,
      specs: null,
    },
    {
      id: "grey-maxi-yohe",
      nameAr: "سكوتر ماكسي رمادي",
      category: "scooters",
      image: "02_grey_maxi_scooter_yohe_dec7_2001pm_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0c35nTEwe7MmkQ3iBMMad4nDxw8tmZTU5uPDQPqMnfaskKS2HZaKrPacToCniYB8Hl",
      price: null,
      specs: null,
    },
    {
      id: "mbp-nz250-blue",
      nameAr: "MBP NZ250",
      category: "motorcycles",
      image: "14_mbp_nz250_blue_white_post_pfbid02accyc",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02AcCYCzM93kznMRhe8BEpcSFvo6RPf1rcXnk39Mqa38zxAjmU9gemcP43En7vduTKl",
      price: null,
      specs: null,
    },
    {
      id: "mbp-nz250-orange",
      nameAr: "MBP NZ250",
      category: "motorcycles",
      image: "11_mbp_nz250_orange_white_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02fFwWxnPs7r23PNACTLW7GettGghWfrEBm6gnBztk1okVxHBbmjVFp6LKGeSSY8W2l",
      price: null,
      specs: null,
    },
    {
      id: "naked-blue-150",
      nameAr: "موتوسيكل نيكد أزرق وفضي",
      category: "motorcycles",
      image: "05_blue_naked_bike_dec7_1906pm_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid028jeMhY9AFSKaCEsfeD6oUc8nWSS7wFz1C5bvAFB1UcLHycVTVEzBzXLuGR5gh4Gwl",
      price: null,
      specs: null,
    },
    {
      id: "adventure-maxi-blue",
      nameAr: "سكوتر أدفنتشر أزرق مع صندوق علوي",
      category: "scooters",
      image: "06_blue_adventure_maxi_scooter_dec7_1659pm_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02YGSgcH4g5nDerYKnQUB5ETeUCg81P9the3jngz9bWJLAAz9gVVdfCDfMmXVAajKAl",
      price: null,
      specs: null,
    },
    {
      id: "keeway-vieste-200",
      nameAr: "Keeway Vieste 200",
      category: "scooters",
      image: "07_red_scooter_keeway_viete200_white_guard_dec7_1659",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid08w7WN3HfAEW238bxWdeCAqh2DpzZh6WVypyVb7YTfzJQhDfNrMSVMhndnD7ShiKvl",
      price: null,
      specs: null,
    },
    {
      id: "white-maxi",
      nameAr: "سكوتر ماكسي أبيض",
      category: "scooters",
      image: "09_white_maxi_scooter_dec7_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0B8tXgPy5C5XckWAW2ArgrSQkjPNcRYttgAcCxX4uBwRV5PRpfG12wKGAN3dbxWxcl",
      price: null,
      specs: null,
    },
    {
      id: "vigo-3wheel",
      nameAr: "سكوتر ثلاث عجلات أزرق",
      category: "scooters",
      image: "10_blue_3wheel_scooter_vigo_post_partial",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid035R78M1eL6rReAoiJ6UoAsRn1wsGNdzg7H4trfeKx85DbjWqvmo52tsYzbGQBn2gwl",
      price: null,
      specs: null,
    },
    {
      id: "fiori-cargo-800",
      nameAr: "دراجة كهربائية فيجوري — مقعدين وحمولة",
      category: "electric",
      image: "08_electric_2seat_cargo_bike_gore_battery",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0233q7dUqna8dDjHxaz6GxJYi9ChBhexv2ZV4AEwHxYqNhDSK6UZvb3kwtc8AmG9mSl",
      price: null,
      specs: null,
    },
    {
      id: "dayun-scooters-pair",
      nameAr: "سكوترات كهربائية (دايون)",
      category: "electric",
      image: "12_two_electric_scooters_grey_red_dayun_post",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0KubAnRXHYBoaPX7tXeQdaEZWeCcLY7spmXe8ipmaJEGfTWtjnY6VVxTRBqAgPN9Nl",
      price: null,
      specs: null,
    },
    {
      id: "vigorey-white-orange",
      nameAr: "Vigorey — سكوتر كهربائي أبيض وبرتقالي",
      category: "electric",
      image: "15_vigorey_electric_scooter_white_orange_arrived_pfbid02eravf",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02EraVFSfoHfPzEHxMzgM6EWxrMPmnhJbuecmQHuM8Le7ZP4a7UQtvJ8Dv1JFTGhhml",
      price: null,
      specs: null,
    },
    {
      id: "vigorey-3wheel-black",
      nameAr: "Vigorey — سكوتر كهربائي ثلاث عجلات",
      category: "electric",
      image: "21_vigorey_3wheel_electric_scooter_customer_pfbid02ftxjw",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02fTxJWK4B5hXihNSAnoU8UG9gsQk8VpmdnC8H3ZTrSkXf5KQVAhhgS4XJWrix4UAMl",
      price: null,
      specs: null,
    },
    {
      id: "keeway-explore-1500",
      nameAr: "Keeway Explore 1500W — العربية الشقية",
      category: "electric",
      image: "19_keeway_explore_1500w_red_buggy_pfbid0kkwq5",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0kkWQ5Brcc9VQB2PBbqx8rQjqzGgFPDKTJ3JYNB1pBQoMpy4dJAKHhjcHVTYnRjuYl",
      price: null,
      specs: null,
    },
    {
      id: "vintage-sidecar-electric",
      nameAr: "سكوتر كهربائي كلاسيك مع جانبية",
      category: "electric",
      image: "17_vintage_sidecar_electric_scooter_yohe_delivery_pfbid02vbm8x",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02vbM8XJxRm3TLtgvmksBUmaB4H4hjjZqsSPZqUyJzZ9qKKhwdzfacNUzFtTAfZW5al",
      price: null,
      specs: null,
    },
    {
      id: "black-orange-naked",
      nameAr: "موتوسيكل نيكد أسود وبرتقالي",
      category: "motorcycles",
      image: "13_black_orange_naked_bike_post_pfbid0215gz4t8",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0215GZ4t8CiLQSbdfU2QRGfCEDnaoL4Dw2eWuxcuUAZiHNbXbEBZRkX3KzcTyjKmidl",
      price: null,
      specs: null,
    },
    {
      id: "silver-keeway-cruiser",
      nameAr: "Keeway — كروزر فضي",
      category: "motorcycles",
      image: "16_silver_keeway_cruiser_delivery_group_pfbid02xqmbx",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid02XqmBXi8i7LKWhNv4QLyGRNV78zEmHQRaoXt3Peg7g8ys15MUXdHovRzRnbju416Wl",
      price: null,
      specs: null,
    },
    {
      id: "vigorey-red-naked",
      nameAr: "موتوسيكل Vigorey أحمر",
      category: "motorcycles",
      image: "22_red_naked_bike_vigorey_ready_pfbid0oqad7",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0oQAd7aQcfGWjSf3N5dNvf2qYkQdtuMVwxrvyFm4HFKcAWpxMMVubnmdS5gPLpuHgl",
      price: null,
      specs: null,
    },
    {
      id: "gold-booking-bike",
      nameAr: "موتوسيكل ذهبي/كاكي — عرض الحجز",
      category: "motorcycles",
      image: "20_gold_naked_bike_booking_offer_100k_helmet_pfbid0cgdsn",
      facebookPost:
        "https://www.facebook.com/eaglebike0/posts/pfbid0CgDsNwhckzPEjEevgyVcxUJz1X3XTMwLqMUzUGh7LBFEWhk1taHcgYVUit1zZNXvl",
      price: null,
      specs: null,
    },
  ],
};