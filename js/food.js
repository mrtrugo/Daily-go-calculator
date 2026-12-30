// General food discovery catalogue. Nutrition numbers and weight-loss targets are intentionally excluded.
window.DAILY_GO_FOODS = [
"Idli","Plain dosa","Masala dosa","Rava dosa","Uttapam","Medu vada","Upma","Poha","Besan chilla","Moong dal chilla",
"Paratha","Aloo paratha","Gobhi paratha","Methi paratha","Puri","Chapati","Phulka","Naan","Kulcha","Thepla",
"Steamed rice","Jeera rice","Vegetable pulao","Lemon rice","Curd rice","Khichdi","Dal tadka","Dal makhani","Rajma","Chole",
"Kadhi pakora","Sambar","Rasam","Aloo sabzi","Bhindi masala","Baingan bharta","Palak paneer","Paneer bhurji","Matar paneer","Mix veg",
"Vegetable biryani","Chicken biryani","Egg curry","Chicken curry","Fish curry","Tandoori chicken","Paneer tikka","Chicken tikka","Roti roll","Veg sandwich",
"Paneer sandwich","Dhokla","Khandvi","Pav bhaji","Vada pav","Misal pav","Dabeli","Pani puri","Bhel puri","Sev puri",
"Ragda patties","Samosa","Kachori","Aloo tikki","Momos","Hakka noodles","Veg fried rice","Manchurian","Spring roll","Mango lassi",
"Chaas","Masala chai","Filter coffee","Nimbu pani","Coconut water","Fruit chaat","Sprouts chaat","Raita","Kheer","Gulab jamun"
].map((name, i) => ({id:`ind-${i+1}`, name, category: i < 20 ? "Breakfast & breads" : i < 50 ? "Meals & mains" : "Snacks & drinks"}));