import {ImageSourcePropType} from 'react-native';

export type Article = {
  id: string;
  title: string;
  category?: 'Dairy' | 'Beef';
  short: string;
  paragraphs: string[];
  image: ImageSourcePropType;
};
export type Question = {question: string; options: string[]; answer: number};

const breedImages: Record<string, ImageSourcePropType> = {
  Angus: require('./assets/breeds/angus.png'),
  Hereford: require('./assets/breeds/hereford.png'),
  'Holstein Friesian': require('./assets/breeds/holstein-friesian.png'),
  Jersey: require('./assets/breeds/jersey.png'),
  Limousin: require('./assets/breeds/limousin.png'),
  Charolais: require('./assets/breeds/charolais.png'),
  Simmental: require('./assets/breeds/simmental.png'),
  Brahman: require('./assets/breeds/brahman.png'),
  Highland: require('./assets/breeds/highland.png'),
  'Belgian Blue': require('./assets/breeds/belgian-blue.png'),
  'Texas Longhorn': require('./assets/breeds/texas-longhorn.png'),
  'Brown Swiss': require('./assets/breeds/brown-swiss.png'),
};

const breedText: [string, 'Dairy' | 'Beef', string, string, string][] = [
  [
    'Angus',
    'Beef',
    'Premium beef breed with excellent marbling quality.',
    'Angus cattle originated in Scotland and are one of the most popular beef breeds in the world. They are naturally hornless, making herd management safer and easier for farmers. The breed is famous for producing tender beef with exceptional marbling. Angus adapts well to different climates and farming systems.',
    'Farmers value Angus for its rapid growth, calm temperament, and efficient feed conversion. The cattle perform well on both pasture and feedlot operations. Their high-quality meat consistently meets premium market standards. Today, Angus remains a top choice for commercial beef production worldwide.',
  ],
  [
    'Hereford',
    'Beef',
    'Hardy grazing cattle producing flavorful premium beef.',
    'Hereford cattle originated in England and are easily recognized by their red bodies and white faces. They are extremely hardy and perform well in a wide range of climates. The breed is known for efficient grazing and low maintenance requirements. Herefords are widely used in pasture-based beef farming.',
    'These cattle have a calm temperament and excellent fertility, making them easy to manage. Calves are usually born without major complications. Herefords efficiently convert grass into muscle while producing flavorful beef. Their reliability has made them one of the world’s most successful beef breeds.',
  ],
  [
    'Holstein Friesian',
    'Dairy',
    'World’s highest-producing dairy cattle breed for milk.',
    'Holstein Friesian cattle are the world’s leading dairy breed, recognized by their distinctive black-and-white markings. They are capable of producing exceptionally large quantities of milk every year. Their productivity makes them the preferred choice for commercial dairy farms. Holsteins require balanced nutrition and careful herd management.',
    'Proper housing, veterinary care, and quality feed help maximize milk production throughout their lives. Farmers closely monitor their health because of their high production levels. The breed is intelligent, adaptable, and highly efficient. Holsteins continue to dominate the global dairy industry.',
  ],
  [
    'Jersey',
    'Dairy',
    'Rich milk production with exceptional butterfat content.',
    'Jersey cattle originated on the Island of Jersey and are famous for producing rich, creamy milk. Although smaller than many dairy breeds, they are highly efficient milk producers. Their milk contains excellent butterfat and protein levels. Jerseys are widely used for premium dairy products.',
    'The breed is gentle, adaptable, and consumes less feed than larger dairy cattle. Jerseys perform well in both warm and cool climates. Their high-quality milk is ideal for butter, cheese, and yogurt production. Many small and commercial dairy farms rely on Jersey cattle.',
  ],
  [
    'Limousin',
    'Beef',
    'Lean beef breed with excellent muscle development.',
    'Limousin cattle originated in France and are known for their impressive muscular build. They produce lean, high-quality beef with minimal excess fat. The breed grows efficiently and performs well in commercial beef systems. Limousins are valued for excellent carcass yield.',
    'These cattle are hardy and adapt to a variety of farming conditions. Farmers appreciate their efficient feed conversion and strong growth rates. Limousin genetics are often used in crossbreeding programs. Their meat quality makes them highly desirable in beef markets.',
  ],
  [
    'Charolais',
    'Beef',
    'Large French cattle known for rapid growth.',
    'Charolais is a large beef breed that originated in France and is recognized by its white coat. The breed grows rapidly and reaches impressive mature weights. Charolais cattle are widely used for beef production around the world. They produce large carcasses with excellent meat yield.',
    'Their strong muscles and fast growth make them profitable for commercial farmers. Charolais cattle perform well in crossbreeding programs to improve beef production. Proper nutrition supports their full growth potential. They remain one of the world’s leading beef breeds.',
  ],
  [
    'Simmental',
    'Dairy',
    'Versatile dual-purpose breed for milk and beef.',
    'Simmental cattle originated in Switzerland and are considered one of the oldest cattle breeds. They are valued for producing both quality milk and excellent beef. Their versatility makes them suitable for many farming systems. Simmentals are strong, productive, and adaptable.',
    'The breed has excellent fertility and strong maternal instincts. Calves grow quickly while cows produce reliable milk yields. Farmers appreciate their balanced performance across multiple production goals. Simmental cattle are raised successfully across many countries.',
  ],
  [
    'Brahman',
    'Beef',
    'Heat-tolerant cattle ideal for tropical farming regions.',
    'Brahman cattle were developed from Indian zebu breeds and are highly adapted to hot climates. Their loose skin, hump, and large ears help regulate body temperature. Brahmans are extremely resistant to heat, insects, and many common diseases. They thrive where other breeds may struggle.',
    'Farmers often use Brahman genetics in crossbreeding to improve climate tolerance. The breed performs well on pasture with limited resources. Their durability makes them valuable in tropical and subtropical regions. Brahman cattle continue to play an important role in global beef production.',
  ],
  [
    'Highland',
    'Beef',
    'Long-haired cattle thriving in harsh mountain climates.',
    'Highland cattle originated in the Scottish Highlands and are famous for their long shaggy coats. Their thick hair protects them from cold temperatures and harsh weather. Highlands require less body fat because their coat provides natural insulation. They are well suited for mountain grazing.',
    'The breed is calm, hardy, and capable of living on rough pasture. Highland cattle produce lean, flavorful beef that is highly valued by consumers. Their unique appearance also makes them popular on conservation farms. They are one of the oldest registered cattle breeds.',
  ],
  [
    'Belgian Blue',
    'Beef',
    'Double-muscled breed producing exceptionally lean beef.',
    'Belgian Blue cattle are known for their remarkable double-muscling trait, giving them an extremely muscular appearance. The breed produces very lean beef with high meat yields. Belgian Blues are commonly used in specialized beef production. Their genetics contribute to exceptional carcass quality.',
    'Farmers carefully manage breeding because calves often require assisted births. Despite their muscular build, the cattle remain calm and productive. Their efficient muscle growth attracts commercial producers worldwide. Belgian Blue is recognized as one of the most distinctive beef breeds.',
  ],
  [
    'Texas Longhorn',
    'Beef',
    'Historic breed famous for impressive long curved horns.',
    'Texas Longhorn cattle developed in North America and became symbols of the American West. Their enormous curved horns make them one of the most recognizable cattle breeds. Longhorns are hardy animals capable of surviving in difficult environments. They efficiently utilize rough grazing land.',
    'The breed has excellent disease resistance and strong maternal instincts. Longhorn cattle require relatively low maintenance compared to many modern breeds. They produce lean beef and adapt well to extensive ranching systems. Today they remain an iconic breed with historical significance.',
  ],
  [
    'Brown Swiss',
    'Dairy',
    'Reliable dairy breed producing rich, high-quality milk.',
    'Brown Swiss cattle originated in Switzerland and are among the oldest dairy breeds in the world. They produce high-quality milk with excellent protein content, making them ideal for cheese production. Brown Swiss cows are strong, long-lived, and highly productive. They perform well in various climates.',
    'The breed is known for its calm temperament and excellent overall health. Farmers value Brown Swiss for consistent milk production over many years. Their durable hooves and sturdy bodies contribute to long productive lives. They remain a dependable choice for modern dairy farms.',
  ],
];

export const breeds: Article[] = breedText.map(
  ([title, category, short, p1, p2]) => ({
    id: title,
    title,
    category,
    short,
    paragraphs: [p1, p2],
    image: breedImages[title],
  }),
);

const careText: [string, string, string, string, ImageSourcePropType][] = [
  [
    'Feeding Cattle',
    'Balanced nutrition supports healthy growth and productivity.',
    'Proper nutrition is one of the most important parts of successful cattle farming. Cattle require a balanced diet that includes forage, grains, minerals, and clean water. Nutritional needs change depending on age, breed, and production purpose. Consistent feeding schedules also improve digestion and animal health.',
    'High-quality feed supports growth, reproduction, and disease resistance throughout the year. Farmers should regularly evaluate feed quality and adjust rations when necessary. Fresh water must always be available to every animal. Good nutrition leads to healthier and more productive cattle.',
    require('./assets/care/feeding-cattle.png'),
  ],
  [
    'Housing and Shelter',
    'Comfortable housing protects cattle throughout every season.',
    'Proper housing keeps cattle safe from extreme weather and reduces stress. Shelters should provide adequate ventilation while protecting animals from wind, rain, and excessive heat. Dry bedding helps prevent hoof problems and improves overall comfort. Clean barns also reduce the spread of disease.',
    'Farm buildings should allow enough space for animals to move freely. Regular cleaning improves hygiene and supports healthier living conditions. Proper drainage prevents muddy areas around feeding and resting spaces. Comfortable cattle are generally healthier and more productive.',
    require('./assets/care/housing-and-shelter.png'),
  ],
  [
    'Herd Health Management',
    'Regular health checks prevent common cattle diseases.',
    'Routine health monitoring helps identify illnesses before they become serious problems. Farmers should observe cattle daily for changes in behavior, appetite, or movement. Vaccination programs protect herds from many infectious diseases. Veterinary checkups are an essential part of herd management.',
    'Clean facilities and proper nutrition strengthen the animals’ immune systems. Sick cattle should be separated from healthy animals whenever possible. Keeping accurate health records improves long-term herd management. Preventive care is often more effective than treatment.',
    require('./assets/care/herd-health-management.png'),
  ],
  [
    'Pasture Management',
    'Healthy pastures improve grazing and animal performance.',
    'Good pasture management provides cattle with nutritious forage throughout the grazing season. Rotational grazing helps grass recover while improving overall pasture quality. Farmers should regularly inspect fields for weeds and toxic plants. Healthy soil supports better forage production.',
    'Providing clean water in grazing areas encourages proper hydration. Fencing should be maintained to keep animals safe and protect pasture boundaries. Overgrazing should be avoided because it damages grass growth. Well-managed pastures benefit both livestock and the environment.',
    require('./assets/care/pasture-management.png'),
  ],
  [
    'Calf Care',
    'Strong calf care ensures a healthy future herd.',
    'The first weeks of a calf’s life are critical for healthy development. Newborn calves should receive colostrum soon after birth to strengthen their immune systems. Clean bedding and proper shelter help reduce health risks. Farmers should monitor calves closely for early signs of illness.',
    'Balanced nutrition supports steady growth and strong bones. Vaccinations and routine health checks protect young animals from disease. Gentle handling helps calves become calmer around people. Healthy calves become productive adult cattle.',
    require('./assets/care/calf-care.png'),
  ],
  [
    'Winter Cattle Care',
    'Cold weather requires additional protection and nutrition.',
    'Winter conditions increase the energy requirements of cattle. Animals need additional feed to maintain body temperature during cold weather. Shelters protect cattle from snow, freezing rain, and strong winds. Fresh water should remain available even during freezing temperatures.',
    'Farmers should regularly inspect animals for signs of cold stress. Dry bedding provides insulation and improves comfort. Ice should be removed from feeding and watering areas to prevent accidents. Proper winter management keeps cattle healthy until spring.',
    require('./assets/care/winter-cattle-care.png'),
  ],
  [
    'Breeding Management',
    'Careful breeding improves future herd quality consistently.',
    'Successful breeding programs focus on producing healthy, productive cattle. Farmers select breeding animals based on health, genetics, fertility, and performance. Proper nutrition before breeding supports better reproductive success. Accurate breeding records help improve future herd decisions.',
    'Pregnant cows require additional care throughout gestation. Calving areas should be clean, quiet, and well prepared. Monitoring births helps reduce complications for both cows and calves. Good breeding management strengthens herd quality over time.',
    require('./assets/care/breeding-management.png'),
  ],
  [
    'Water and Hydration',
    'Fresh water is essential for every cattle herd.',
    'Clean drinking water is one of the most important requirements for cattle health. Water supports digestion, temperature regulation, milk production, and overall body function. Animals consume different amounts depending on weather, age, and production level. Water sources should always remain clean and easily accessible.',
    'Farmers should inspect water systems every day for contamination or damage. During hot weather, cattle require significantly more water than usual. Regular cleaning of troughs helps maintain water quality. Proper hydration directly supports animal health and farm productivity.',
    require('./assets/care/water-and-hydration.png'),
  ],
];
export const care: Article[] = careText.map(
  ([title, short, p1, p2, image]) => ({
    id: title,
    title,
    short,
    paragraphs: [p1, p2],
    image,
  }),
);

export const questions: Question[] = [
  [
    'Which country did Angus cattle originate from?',
    ['England', 'Scotland', 'France'],
    1,
  ],
  [
    'What is Angus primarily raised for?',
    ['Milk production', 'Beef production', 'Wool production'],
    1,
  ],
  ['What color is a Hereford’s face?', ['Black', 'White', 'Brown'], 1],
  [
    'Hereford cattle are mainly used for?',
    ['Beef production', 'Milk production', 'Draft work'],
    0,
  ],
  [
    'Holstein Friesian is best known for producing?',
    ['Beef', 'Milk', 'Leather'],
    1,
  ],
  [
    'What coat pattern is common for Holsteins?',
    ['Black and white', 'Red and white', 'Solid brown'],
    0,
  ],
  ['Jersey cattle produce milk rich in?', ['Butterfat', 'Salt', 'Fiber'], 0],
  [
    'Jersey cattle are considered a?',
    ['Dairy breed', 'Beef breed', 'Draft breed'],
    0,
  ],
  ['Limousin cattle originated in?', ['France', 'Canada', 'Australia'], 0],
  [
    'Limousin cattle are famous for?',
    ['Lean beef', 'High milk yield', 'Long horns'],
    0,
  ],
  ['What color are Charolais cattle typically?', ['White', 'Black', 'Red'], 0],
  [
    'Charolais cattle are valued for?',
    ['Rapid growth', 'Milk fat', 'Wool quality'],
    0,
  ],
  [
    'Simmental is considered what type of breed?',
    ['Dual-purpose', 'Dairy only', 'Beef only'],
    0,
  ],
  ['Simmental cattle originated in?', ['Switzerland', 'Ireland', 'Brazil'], 0],
  [
    'Brahman cattle are especially adapted to?',
    ['Cold climates', 'Hot climates', 'Mountain regions'],
    1,
  ],
  [
    'Brahman cattle are known for their?',
    ['Heat tolerance', 'Long hair', 'Black coat'],
    0,
  ],
  [
    'Highland cattle have a distinctive?',
    ['Long shaggy coat', 'Spotted skin', 'Large hump'],
    0,
  ],
  [
    'Highland cattle perform best in?',
    ['Cold climates', 'Deserts', 'Tropical forests'],
    0,
  ],
  [
    'Belgian Blue cattle are famous for?',
    ['Double muscling', 'High milk yield', 'Long horns'],
    0,
  ],
  [
    'Belgian Blue is mainly raised for?',
    ['Beef production', 'Milk production', 'Draft work'],
    0,
  ],
  [
    'Texas Longhorn cattle are known for their?',
    ['Long curved horns', 'Black coat', 'Short legs'],
    0,
  ],
  ['Texas Longhorn originated in?', ['North America', 'Scotland', 'India'], 0],
  [
    'Brown Swiss cattle are primarily a?',
    ['Dairy breed', 'Beef breed', 'Draft breed'],
    0,
  ],
  [
    'Brown Swiss milk is especially valued for?',
    ['Cheese production', 'Low fat', 'Red color'],
    0,
  ],
  [
    'What is essential in every cattle diet?',
    ['Balanced nutrition', 'Only grain', 'Only hay'],
    0,
  ],
  [
    'Cattle should always have access to?',
    ['Fresh water', 'Fruit juice', 'Milk'],
    0,
  ],
  [
    'Good cattle housing should provide?',
    ['Ventilation', 'Darkness', 'Music'],
    0,
  ],
  [
    'Dry bedding helps prevent?',
    ['Hoof problems', 'Long horns', 'Weight loss'],
    0,
  ],
  [
    'Regular vaccinations help?',
    ['Prevent diseases', 'Increase horn size', 'Improve coat color'],
    0,
  ],
  [
    'Sick cattle should be?',
    ['Separated from the herd', 'Ignored', 'Moved outdoors only'],
    0,
  ],
  [
    'Rotational grazing helps?',
    ['Improve pasture quality', 'Reduce water', 'Increase mud'],
    0,
  ],
  ['Farmers should remove?', ['Toxic plants', 'Healthy grass', 'Trees'], 0],
  [
    'Newborn calves should receive?',
    ['Colostrum', 'Salt water', 'Grain immediately'],
    0,
  ],
  [
    'Clean bedding helps calves by?',
    ['Reducing disease risk', 'Growing horns', 'Changing coat color'],
    0,
  ],
  [
    'During winter cattle usually need?',
    ['More feed', 'Less water', 'No shelter'],
    0,
  ],
  [
    'Winter shelters protect cattle from?',
    ['Snow and wind', 'Sunlight', 'Grass'],
    0,
  ],
  [
    'Breeding animals should be selected for?',
    ['Health and genetics', 'Coat color only', 'Horn length'],
    0,
  ],
  [
    'Keeping breeding records helps?',
    ['Improve herd quality', 'Reduce rainfall', 'Change pasture'],
    0,
  ],
  [
    'Water is essential for?',
    ['Digestion and health', 'Horn growth only', 'Coat color'],
    0,
  ],
  [
    'Water troughs should be?',
    ['Cleaned regularly', 'Covered with hay', 'Painted weekly'],
    0,
  ],
].map(([question, options, answer]) => ({
  question: question as string,
  options: options as string[],
  answer: answer as number,
}));
