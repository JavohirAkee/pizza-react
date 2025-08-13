import React from 'react'
import pizza from '../assets/image/pizza.png'

const pizzaData = [
  {
    id: 22,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 600 ₽',
    image: pizza
  },
  {
    id: 23,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 605 ₽',
    image: pizza
  },
  {
    id: 24,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 620 ₽',
    image: pizza
  },
  {
    id: 25,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 630 ₽',
    image: pizza
  },
    {
    id: 26,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 635 ₽',
    image: pizza
  },
  {
    id: 27,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 650 ₽',
    image: pizza
  },
  {
    id: 28,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 645 ₽',
    image: pizza
  },
  {
    id: 29,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 620 ₽',
    image: pizza
  },
    {
    id: 30,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 630 ₽',
    image: pizza
  },
  {
    id: 31,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 660 ₽',
    image: pizza
  },
  {
    id: 32,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 630 ₽',
    image: pizza
  },
  {
    id: 33,
    name: 'С креветками и трюфелями',
    description: 'Домашнаяя паста феттуччине, сливочный соус, креветки, трюфельное масло, черный перец, пармезан.350 г',
    price: 'от 665 ₽',
    image: pizza
  },
    
  
]

const Pizza = () => {
  return (
    <section>
      <div className="container">
        <div className="mt-14">
          <h1 className="font-extrabold text-3xl leading-[100%] text-yellow-300 mb-7">Pizza</h1>
          <div className="flex justify-between flex-wrap gap-5 ">
            {pizzaData.map((item) => (
              <div key={item.id} className="w-[262px] h-[468px] transform transition-transform duration-300 hover:scale-105 hover:-translate-y-1 rounded-xl shadow-lg">
                <img src={item.image} alt="pizza" />
                <h3 className="text-gray-500 font-extrabold text-2xl leading-7 ml-2">{item.name}</h3>
                <p className="text-gray-400 font-medium text-[13px] leading-[19px] mt-4 ml-2">
                  {item.description}
                </p>
                <div className="flex items-center gap-7 mt-4">
                  <h3 className="font-bold text-2xl leading-[19px] ml-2">{item.price}</h3>
                  <button className="w-32 h-9 bg-yellow-400 text-white rounded-[8px] font-bold text-[13px]">
                    В корзину
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pizza
// rounded-lg shadow-lg p-2  shadow-0 transform transition-transform duration-700 hover:scale-105 hover:-translate-y-2