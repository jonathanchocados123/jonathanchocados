export interface Car {
  id: number
  marca: string
  modelo: string
  año: number
  precio: string
  kilometraje: string
  transmision?: string
  estado: string
  airbag?: string
  descripcion?: string
  imagenes: string[]
  nuevo?: boolean
}

export const cars: Car[] = [
   {
    id: 1,
    marca: "Honda",
    modelo: "Ridgeline RTL",
    año: 2020,
    precio: "$14.990.000",
    kilometraje: "63 mil kilómetros",
    estado: "Se va andando",
    airbag: "Recuperada de robo",
    descripcion: "Seguro pagó 32 millones.",
    nuevo: true,
    imagenes: ["/63.jpg", "/64.jpg", "/65.jpg", "/68.jpg", "/69.jpg"]
  },
   {
    id: 2,
    marca: "Toyota",
    modelo: "Hilux",
    año: 2022,
    precio: "$13.990.000",
    kilometraje: "117 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag ",
    descripcion: "Seguro pagó 26 millones.",
    nuevo: true,
    imagenes: ["/50.jpg", "/51.jpg", "/52.jpg", "/60.jpg"]
  },
   {
    id: 3,
    marca: "Chevrolet",
    modelo: "Groove",
    año: 2023,
    precio: "$6.990.000",
    kilometraje: "37 mil kilómetros",
    estado: "Se va andando",
    airbag: "Recuperado de robo",
    descripcion: "Seguro pagó 11 millones.",
    nuevo: true,
    imagenes: ["/4.jpg", "/5.jpg", "/37.jpg", "/38.jpg", "/45.jpg"]
  },
  {
    id: 4,
    marca: "Nissan",
    modelo: "Kick",
    año: 2022,
    precio: "$7.990.000",
    kilometraje: "55 mil kilómetros",
    estado: "Se va andando",
    airbag: "Recuperado de robo",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/80.jpg", "/18.jpg", "/128.jpg", "/127.jpg", "/126.jpg"]
  },
{
    id: 5,
    marca: "Mg",
    modelo: "Zs",
    año: 2021,
    precio: "$5.990.000",
    kilometraje: "103 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 10 millones.",
    nuevo: true,
    imagenes: ["/138.jpg", "/139.jpg", "/86.jpg"]
  },
 {
    id: 6,
    marca: "Peugeot ",
    modelo: "5008 Gt MHEV",
    año: 2026,
    precio: "$14.990.000",
    kilometraje: "7 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 34 millones.",
    nuevo: true,
    imagenes: ["/56.jpg", "/57.jpg", "/36.jpg", "/111.jpg", "/104.jpg"]
  },
   {
    id: 7,
    marca: "Suzuki ",
    modelo: "Swift Hybrid",
    año: 2026,
    precio: "$7.990.000",
    kilometraje: "4 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 15 millones.",
    nuevo: true,
    imagenes: ["/98.jpg", "/99.jpg", "/102.jpg", "/79.jpg"]
  },
 {
    id: 8,
    marca: "Ford ",
    modelo: "Territory Titanium ",
    año: 2021,
    precio: "$9.490.000",
    kilometraje: "56 mil kilómetros",
    estado: "Se va andando",
    airbag: "Recuperada de robo",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/91.jpg", "/53.jpg", "/55.jpg", "/140.jpg", "/141.jpg"]
  },
 {
    id: 9,
    marca: "Kia ",
    modelo: "Sonet",
    año: 2021,
    precio: "$8.990.000",
    kilometraje: "83 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 15 millones.",
    nuevo: true,
    imagenes: ["/46.jpg", "/142.jpg", "/23.jpg", "/12.jpg", "/47.jpg"]
  },
 {
    id: 10,
    marca: "Volkswagen ",
    modelo: "Gol",
    año: 2022,
    precio: "$5.990.000",
    kilometraje: "60 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 8 millones.",
    nuevo: true,
    imagenes: ["/6.jpg", "/28.jpg", "/39.jpg", "/24.jpg", "/25.jpg"]
  },
 {
    id: 11,
    marca: "Toyota ",
    modelo: "Rav 4",
    año: 2012,
    precio: "$4.990.000",
    kilometraje: "90 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 8 millones.",
    nuevo: true,
    imagenes: ["/31.jpg", "/32.jpg", "/19.jpg", "/137.jpg"]
  },
  {
    id: 12,
    marca: "Mini ",
    modelo: "Cooper Countryman S",
    año: 2019,
    precio: "$10.990.000",
    kilometraje: "116 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 22 millones.",
    nuevo: true,
    imagenes: ["/30.jpg", "/132.jpg", "/67.jpg", "/66.jpg", "/59.jpg"]
  },
 {
    id: 13,
    marca: "Chevrolet ",
    modelo: "Captiva Premier",
    año: 2023,
    precio: "$7.990.000",
    kilometraje: "60 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/7.jpg", "/100.jpg", "/61.jpg", "/110.jpg"]
  },
  {
    id: 14,
    marca: "Nissan ",
    modelo: "Xtrail ",
    año: 2019,
    precio: "$8.990.000",
    kilometraje: "70 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 16 millones.",
    nuevo: true,
    imagenes: ["/77.jpg", "/78.jpg", "/29.jpg", "/10.jpg", "/112.jpg"]
  },
 {
    id: 15,
    marca: "Mitsubishi ",
    modelo: "Outlander ",
    año: 2023,
    precio: "$7.990.000",
    kilometraje: "67 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/88.jpg", "/40.jpg", "/41.jpg", "/42.jpg", "/15.jpg"]
  },
 {
    id: 16,
    marca: "Volvo ",
    modelo: "Xc60 T4",
    año: 2014,
    precio: "$5.490.000",
    kilometraje: "100 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 13 millones.",
    nuevo: true,
    imagenes: ["/81.jpg", "/82.jpg", "/27.jpg", "/84.jpg", "/120.jpg"]
  },
   {
    id: 17,
    marca: "Jetour ",
    modelo: "x70",
    año: 2024,
    precio: "$7.590.000",
    kilometraje: "16 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 16 millones.",
    nuevo: true,
    imagenes: ["/101.jpg", "/85.jpg", "/96.jpg", "/97.jpg", "/13.jpg"]
  },
  {
    id: 18,
    marca: "Volvo ",
    modelo: "Ex40 P8",
    año: 2026,
    precio: "$21.490.000",
    kilometraje: "3 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 52 millones.",
    nuevo: true,
    imagenes: ["/54.jpg", "/Buggy5.jpg", "/93.jpg", "/22.jpg", "/35.jpg"]
  },
 {
    id: 19,
    marca: "Mazda ",
    modelo: "3 Sport ",
    año: 2015,
    precio: "$4.990.000",
    kilometraje: "130 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 12 millones.",
    nuevo: true,
    imagenes: ["/62.jpg", "/43.jpg", "/44.jpg", "/16.jpg"]
  },
   {
    id: 20,
    marca: "Volkswagen ",
    modelo: "Polo 1.0Turbo",
    año: 2024,
    precio: "$5.990.000",
    kilometraje: "32 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 15 millones.",
    nuevo: true,
    imagenes: ["/73.jpg", "/48.jpg", "/14.jpg", "/34.jpg"]
  },
  {
    id: 21,
    marca: "Volvo ",
    modelo: "V40 T4 RDesign ",
    año: 2017,
    precio: "$5.990.000",
    kilometraje: "100 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/Buggy4.jpg", "/Buggy3.jpg", "/Buggy2.jpg", "/Buggy1.jpg"]
  },
  {
    id: 22,
    marca: "Nissan ",
    modelo: "Kicks  ",
    año: 2019,
    precio: "$4.990.000",
    kilometraje: "110 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 13 millones.",
    nuevo: true,
    imagenes: ["/146.jpg", "/147.jpg", "/72.jpg", "/20.jpg"]
  },
  {
    id: 23,
    marca: "Volkswagen ",
    modelo: "Gol HighLine ",
    año: 2021,
    precio: "$4.690.000",
    kilometraje: "55 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 8.5 millones.",
    nuevo: true,
    imagenes: ["/87.jpg", "/89.jpg", "/90.jpg", "/94.jpg"]
  },
    {
    id: 24,
    marca: "Suzuki",
    modelo: "Grand Vitara Glx Sport",
    año: 2015,
    precio: "$4.490.000",
    kilometraje: "140 mil kilómetros",
    estado: "Se va andando",
    airbag: "No activo airbag",
    descripcion: "Seguro pagó 8.5 millones.",
    nuevo: true,
    imagenes: ["/8.jpg", "/9.jpg", "/33.jpg", "/49.jpg"]
  },
  {
    id: 25,
     marca: "Mazda",
    modelo: "Cx3",
    año: 2019,
    precio: "$7.490.000",
    kilometraje: "90 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 14 millones.",
    nuevo: true,
    imagenes: ["/58.jpg", "/107.jpg", "/92.jpg", "/76.jpg"]
  },
   {
    id: 26,
    marca: "Chevrolet",
    modelo: "Ónix",
    año: 2018,
    precio: "$4.490.000",
    kilometraje: "60 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 9 millones.",
    nuevo: true,
    imagenes: ["/21.jpg",  "/1.jpg", "/108.jpg", "/109.jpg"]
  },
  {
    id: 27,
    marca: "Volvo",
    modelo: "Xc60 ll T5 (4x4)",
    año: 2019,
    precio: "$9.990.000",
    kilometraje: "87 mil kilómetros",
    estado: "Se va andando",
    airbag: "Activo airbag",
    descripcion: "Seguro pagó 26 millones.",
    nuevo: true,
    imagenes: ["/17.jpg", "/2.jpg", "/3.jpg", "/124.jpg"]
  },


  

  
]
