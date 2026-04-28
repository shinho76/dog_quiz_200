const BREEDS = [
  {
    korean: '래브라도 리트리버', english: 'Labrador Retriever',
    apiPath: 'retriever/labrador', wikiTitle: 'Labrador Retriever',
    description: '다정하고 활발한 성격의 인기 최고 견종이에요! 지능이 높아 안내견·구조견으로 활약하고, 물을 정말 좋아한답니다. 아이들과 잘 놀아주는 든든한 친구예요. 🌊',
  },
  {
    korean: '골든 리트리버', english: 'Golden Retriever',
    apiPath: 'retriever/golden', wikiTitle: 'Golden Retriever',
    description: '온순하고 친근한 성격으로 온 가족의 사랑을 받아요! 인내심이 강하고 공 가져오기를 정말 좋아한답니다. 황금빛 털이 정말 아름다운 견종이에요. 🎾',
  },
  {
    korean: '저먼 셰퍼드', english: 'German Shepherd',
    apiPath: 'germanshepherd', wikiTitle: 'German Shepherd',
    description: '용감하고 충성스러운 경찰견의 대표! 지능이 높아 훈련이 잘 되고, 주인을 위해서라면 무엇이든 하는 헌신적인 성격이에요. 🛡️',
  },
  {
    korean: '프렌치 불독', english: 'French Bulldog',
    apiPath: 'bulldog/french', wikiTitle: 'French Bulldog',
    description: '명랑하고 애교 넘치는 아파트 인기 1위! 운동을 많이 안 해도 되고, 귀여운 박쥐 귀가 특징이에요. 코골이를 하는 걸로도 유명해요. 😴',
  },
  {
    korean: '잉글리시 불독', english: 'English Bulldog',
    apiPath: 'bulldog/english', wikiTitle: 'Bulldog',
    description: '느긋하고 온순한 영국의 대표 견종이에요! 용감하지만 공격적이지 않아 아이들과 잘 어울려요. 주름진 얼굴이 매력 포인트랍니다. 😎',
  },
  {
    korean: '푸들', english: 'Poodle',
    apiPath: 'poodle', wikiTitle: 'Poodle',
    description: '지능이 매우 높은 멋쟁이 견종! 곱슬거리는 털은 알레르기가 적어서 좋아요. 소형·중형·대형 세 가지 크기로 있답니다. 💇',
  },
  {
    korean: '비글', english: 'Beagle',
    apiPath: 'beagle', wikiTitle: 'Beagle',
    description: '호기심 많고 활발한 사냥개 출신이에요! 후각이 아주 뛰어나서 냄새를 잘 맡아요. 커다란 눈과 긴 귀가 정말 귀엽죠? 👃',
  },
  {
    korean: '로트와일러', english: 'Rottweiler',
    apiPath: 'rottweiler', wikiTitle: 'Rottweiler',
    description: '자신감 있고 용감한 수호견이에요! 충성스럽고 보호 본능이 강하지만, 잘 훈련되면 아이들을 지키는 든든한 친구예요. 💪',
  },
  {
    korean: '닥스훈트', english: 'Dachshund',
    apiPath: 'dachshund', wikiTitle: 'Dachshund',
    description: '긴 몸통과 짧은 다리가 트레이드마크! 땅굴 속 오소리를 잡는 사냥개였어요. 호기심 많고 용감한 소시지 강아지예요. 🌭',
  },
  {
    korean: '웰시 코기', english: 'Welsh Corgi',
    apiPath: 'corgi/pembroke', wikiTitle: 'Pembroke Welsh Corgi',
    description: '영국 여왕님이 가장 사랑한 견종! 짧은 다리이지만 목장에서 소를 몰던 용감한 개예요. 복슬복슬한 엉덩이가 인기 포인트예요. 👑',
  },
  {
    korean: '요크셔 테리어', english: 'Yorkshire Terrier',
    apiPath: 'terrier/yorkshire', wikiTitle: 'Yorkshire Terrier',
    description: '작은 몸이지만 용감한 성격의 소형견! 실크처럼 부드러운 긴 털이 특징이에요. 에너지가 넘치고 호기심이 아주 많아요. ✨',
  },
  {
    korean: '복서', english: 'Boxer',
    apiPath: 'boxer', wikiTitle: 'Boxer (dog)',
    description: '장난기 많고 아이들을 사랑하는 견종! 충성스럽고 놀이를 정말 좋아해요. 근육질 몸매이지만 성격은 아주 다정하답니다. 🥊',
  },
  {
    korean: '시베리안 허스키', english: 'Siberian Husky',
    apiPath: 'husky', wikiTitle: 'Siberian Husky',
    description: '썰매를 끄는 강인한 북방의 개! 두꺼운 이중 털로 혹독한 추위를 견뎌요. 늑대처럼 하울링 소리를 내는 것으로 유명해요. 🐺',
  },
  {
    korean: '그레이트 데인', english: 'Great Dane',
    apiPath: 'dane/great', wikiTitle: 'Great Dane',
    description: '세계에서 가장 키가 큰 견종 중 하나! 큰 덩치와 달리 성격은 매우 온순하고 다정해요. 거대한 몸으로 소파를 독차지하기도 해요. 🦕',
  },
  {
    korean: '도베르만', english: 'Doberman',
    apiPath: 'doberman', wikiTitle: 'Dobermann',
    description: '날렵하고 지능이 높은 경비견! 충성스럽고 보호 본능이 강해요. 잘 훈련되면 아주 다정한 가족견이 된답니다. 🔒',
  },
  {
    korean: '시추', english: 'Shih Tzu',
    apiPath: 'shihtzu', wikiTitle: 'Shih Tzu',
    description: '중국 황실에서 사랑받은 귀족 강아지! 온순하고 사교적인 성격이에요. 복슬복슬한 털과 납작한 얼굴이 사랑스러워요. 🏯',
  },
  {
    korean: '보스턴 테리어', english: 'Boston Terrier',
    apiPath: 'terrier/boston', wikiTitle: 'Boston Terrier',
    description: '턱시도를 입은 것처럼 보이는 미국 대표 소형견! 명랑하고 친근한 성격으로 도시 생활에 잘 맞아요. 키우기 쉬운 편이에요. 🎩',
  },
  {
    korean: '포메라니안', english: 'Pomeranian',
    apiPath: 'pomeranian', wikiTitle: 'Pomeranian (dog)',
    description: '폭신폭신한 털뭉치 같은 소형견! 작은 몸이지만 개성이 강하고 용감해요. 활발하고 호기심이 가득하답니다. 🧁',
  },
  {
    korean: '하바네세', english: 'Havanese',
    apiPath: 'havanese', wikiTitle: 'Havanese dog',
    description: '쿠바의 국견으로 쾌활하고 애교쟁이! 사람을 매우 좋아해서 혼자 있는 걸 싫어해요. 실키한 긴 털이 우아하게 흘러내린답니다. 🌺',
  },
  {
    korean: '셔틀랜드 십독', english: 'Shetland Sheepdog',
    apiPath: 'sheepdog/shetland', wikiTitle: 'Shetland Sheepdog',
    description: '스코틀랜드에서 양을 몰던 영리한 목양견! 훈련 능력이 뛰어나 대회에서 자주 우승해요. 유명한 목양견의 소형 버전처럼 귀엽게 생겼어요. 🏅',
  },
  {
    korean: '보더 콜리', english: 'Border Collie',
    apiPath: 'collie/border', wikiTitle: 'Border Collie',
    description: '세계에서 지능이 가장 높은 개로 알려진 견종! 양몰이 본능이 강하고 에너지가 넘쳐요. 프리스비·어질리티 대회의 단골 챔피언이에요. 🧠',
  },
  {
    korean: '말티즈', english: 'Maltese',
    apiPath: 'maltese', wikiTitle: 'Maltese dog',
    description: '순백색 긴 털의 우아한 귀족 강아지! 수천 년의 역사를 가진 오래된 견종이에요. 온순하고 사랑스러운 성격으로 인기가 많아요. 👸',
  },
  {
    korean: '사모예드', english: 'Samoyed',
    apiPath: 'samoyed', wikiTitle: 'Samoyed (dog)',
    description: '항상 웃는 것처럼 보이는 하얀 솜사탕! 시베리아에서 썰매를 끌고 사냥을 돕던 견종이에요. 친근하고 장난기가 많아 인기 최고예요. ☁️',
  },
  {
    korean: '코커 스패니얼', english: 'Cocker Spaniel',
    apiPath: 'spaniel/cocker', wikiTitle: 'Cocker Spaniel',
    description: '아름다운 물결 털과 긴 귀가 매력적인 견종! 명랑하고 온순한 성격이에요. 사냥도 잘하고 가족과 잘 어울리는 만능견이랍니다. 🌊',
  },
  {
    korean: '치와와', english: 'Chihuahua',
    apiPath: 'chihuahua', wikiTitle: 'Chihuahua (dog)',
    description: '세계에서 가장 작은 견종! 작지만 용감하고 자신감이 넘쳐요. 주인에 대한 충성심이 매우 강하고 애교가 많답니다. 💖',
  },
  {
    korean: '달마시안', english: 'Dalmatian',
    apiPath: 'dalmatian', wikiTitle: 'Dalmatian (dog)',
    description: '흰 바탕에 검은 점박이 무늬가 트레이드마크! 영화 101마리 달마시안으로 유명해졌어요. 활발하고 에너지가 넘쳐서 운동을 좋아한답니다. 🐾',
  },
  {
    korean: '퍼그', english: 'Pug',
    apiPath: 'pug', wikiTitle: 'Pug',
    description: '주름진 얼굴과 동그란 눈이 매력적인 소형견! 중국 황실에서 사랑받은 역사가 있어요. 유쾌하고 장난기 많아 웃음을 주는 개예요. 😂',
  },
  {
    korean: '시바 이누', english: 'Shiba Inu',
    apiPath: 'shiba', wikiTitle: 'Shiba Inu',
    description: '일본의 국견으로 자존심 강하고 독립적인 성격! 여우처럼 생긴 얼굴과 도도한 표정이 매력이에요. 인터넷 밈으로도 세계적으로 유명해졌어요. 🦊',
  },
  {
    korean: '아키타', english: 'Akita',
    apiPath: 'akita', wikiTitle: 'Akita (dog)',
    description: '일본의 충견 하치코로 세계에 알려진 견종! 충성심이 강하고 위엄 있는 대형견이에요. 주인을 끝까지 기다리는 헌신적인 성격이랍니다. 🗾',
  },
  {
    korean: '차우차우', english: 'Chow Chow',
    apiPath: 'chow', wikiTitle: 'Chow Chow',
    description: '사자처럼 풍성한 갈기 털과 보라빛 혀가 특징! 중국 고대 왕조부터 함께한 견종이에요. 고양이처럼 독립적이고 고고한 성격이랍니다. 🦁',
  },
  {
    korean: '알래스칸 말라뮤트', english: 'Alaskan Malamute',
    apiPath: 'malamute', wikiTitle: 'Alaskan Malamute',
    description: '썰매를 끄는 강인한 북극 대형견! 허스키보다 더 크고 힘이 세요. 늑대처럼 생겼지만 사람을 잘 따르고 친근하답니다. 🏔️',
  },
  {
    korean: '버니즈 마운틴 독', english: 'Bernese Mountain Dog',
    apiPath: 'mountain/bernese', wikiTitle: 'Bernese Mountain Dog',
    description: '스위스 알프스 출신의 3색 털 대형견! 온순하고 다정한 성격이에요. 아이들과 잘 어울리고 충성심이 강한 가족견이랍니다. ⛰️',
  },
  {
    korean: '세인트 버나드', english: 'Saint Bernard',
    apiPath: 'stbernard', wikiTitle: 'Saint Bernard (dog)',
    description: '눈 속에서 조난자를 구하는 구조견의 전설! 목에 작은 통을 달고 알프스를 누볐어요. 거대한 몸이지만 성격은 온화하고 아이들을 좋아해요. 🏔️',
  },
  {
    korean: '뉴펀들랜드', english: 'Newfoundland',
    apiPath: 'newfoundland', wikiTitle: 'Newfoundland (dog)',
    description: '물속에서 사람을 구하는 수영 실력자! 캐나다 출신의 거대한 검은 개예요. 성격이 온화하고 아이들과 잘 지내는 천사 같은 견종이에요. 🌊',
  },
  {
    korean: '그레이트 피레니즈', english: 'Great Pyrenees',
    apiPath: 'pyrenees', wikiTitle: 'Great Pyrenees',
    description: '눈처럼 새하얀 털의 피레네 산맥 출신 양치기 견종! 양 떼를 늑대로부터 지키던 수호신이에요. 위엄 있고 차분하지만 가족은 끝까지 지킨답니다. 🐑',
  },
  {
    korean: '로디지안 리지백', english: 'Rhodesian Ridgeback',
    apiPath: 'ridgeback/rhodesian', wikiTitle: 'Rhodesian Ridgeback',
    description: '등 중앙에 털이 반대 방향으로 자라는 특이한 견종! 아프리카에서 사자 사냥을 도왔던 용맹한 개예요. 충성스럽고 독립적인 성격이랍니다. 🦁',
  },
  {
    korean: '아이리시 울프하운드', english: 'Irish Wolfhound',
    apiPath: 'wolfhound/irish', wikiTitle: 'Irish Wolfhound',
    description: '세계에서 키가 가장 큰 견종 중 하나! 아일랜드에서 늑대와 사냥하던 고대 견종이에요. 거대한 몸과 달리 온순하고 사람을 매우 좋아한답니다. 🐺',
  },
  {
    korean: '와이마라너', english: 'Weimaraner',
    apiPath: 'weimaraner', wikiTitle: 'Weimaraner',
    description: '은빛 회색 털과 창백한 눈이 신비로운 독일 사냥개! 귀족이 즐기던 사냥에서 활약했어요. 에너지가 넘치고 주인과 함께하기를 좋아한답니다. 🌫️',
  },
  {
    korean: '비즐라', english: 'Vizsla',
    apiPath: 'vizsla', wikiTitle: 'Vizsla',
    description: '황금빛 붉은 털의 헝가리 포인터! 사냥과 가족 사랑을 동시에 잘하는 만능견이에요. 애정이 넘치고 항상 주인 곁에 붙어 있는 달라붙는 견종이랍니다. 🥇',
  },
  {
    korean: '살루키', english: 'Saluki',
    apiPath: 'saluki', wikiTitle: 'Saluki',
    description: '세계에서 가장 오래된 견종 중 하나로 이집트 파라오의 사냥개! 우아하고 날렵한 몸매로 빠르게 달려요. 조용하고 독립적인 고귀한 성격이랍니다. 👑',
  },
  {
    korean: '아프간 하운드', english: 'Afghan Hound',
    apiPath: 'hound/afghan', wikiTitle: 'Afghan Hound',
    description: '길고 우아한 실크 같은 털의 귀족 견종! 아프가니스탄 산악 지대 출신으로 빠르고 민첩해요. 도도한 성격이지만 주인에게는 충성스럽답니다. 💫',
  },
  {
    korean: '벨지안 말리노이즈', english: 'Belgian Malinois',
    apiPath: 'malinois', wikiTitle: 'Belgian Malinois',
    description: '군견·경찰견으로 가장 많이 활약하는 최고의 작업견! 지능과 체력이 뛰어나 어떤 훈련도 빠르게 익혀요. 미 특수부대와 함께 임무를 수행하기도 해요. 🪖',
  },
  {
    korean: '라사 압소', english: 'Lhasa Apso',
    apiPath: 'lhasa', wikiTitle: 'Lhasa Apso',
    description: '티베트 사원을 지키던 신성한 견종! 긴 풍성한 털로 온몸이 덮여 있어요. 작지만 자존심 강하고 경계심이 높아 훌륭한 집 지킴이랍니다. 🏯',
  },
  {
    korean: '비숑 프리제', english: 'Bichon Frise',
    apiPath: 'frise/bichon', wikiTitle: 'Bichon Frise',
    description: '솜사탕처럼 하얗고 폭신한 작은 견종! 명랑하고 애교가 넘쳐서 항상 주인을 웃게 해요. 털이 잘 빠지지 않아 알레르기가 있는 분들에게도 인기예요. 🍬',
  },
  {
    korean: '미니어처 슈나우저', english: 'Miniature Schnauzer',
    apiPath: 'schnauzer/miniature', wikiTitle: 'Miniature Schnauzer',
    description: '수염과 눈썹이 특징적인 독일 소형 테리어! 용감하고 에너지가 넘쳐요. 털이 잘 빠지지 않고 지능이 높아 훈련이 잘 되는 견종이랍니다. 🧔',
  },
  {
    korean: '잭 러셀 테리어', english: 'Jack Russell Terrier',
    apiPath: 'terrier/russell', wikiTitle: 'Jack Russell Terrier',
    description: '작은 몸에 폭발적인 에너지가 담긴 영국 테리어! 호기심이 많고 겁이 없어요. TV 드라마에도 자주 등장하는 사랑스럽고 장난꾸러기 견종이에요. ⚡',
  },
  {
    korean: '스코티시 테리어', english: 'Scottish Terrier',
    apiPath: 'terrier/scottish', wikiTitle: 'Scottish Terrier',
    description: '스코틀랜드 출신의 강인한 소형 테리어! 독립적이고 자존심 강한 개성 있는 성격이에요. 모노폴리 게임 말로도 유명한 사랑스러운 견종이랍니다. 🎩',
  },
  {
    korean: '케언 테리어', english: 'Cairn Terrier',
    apiPath: 'terrier/cairn', wikiTitle: 'Cairn Terrier',
    description: '영화 오즈의 마법사의 토토로 유명한 견종! 스코틀랜드 돌무덤에서 작은 동물을 사냥하던 개예요. 용감하고 호기심 많은 활발한 성격이랍니다. 🌈',
  },
  {
    korean: '오스트레일리안 캐틀 독', english: 'Australian Cattle Dog',
    apiPath: 'cattledog/australian', wikiTitle: 'Australian Cattle Dog',
    description: '오스트레일리아 목장에서 소를 몰던 영리한 견종! 파란빛 털 때문에 블루 힐러라고도 불려요. 에너지가 넘치고 지능이 높아 훈련을 즐긴답니다. 🐄',
  },
  {
    korean: '파피용', english: 'Papillon',
    apiPath: 'papillon', wikiTitle: 'Papillon (dog)',
    description: '나비처럼 생긴 귀여운 귀가 특징인 프랑스 소형견! 파피용은 프랑스어로 나비라는 뜻이에요. 지능이 매우 높고 민첩해 어질리티 대회에서 활약해요. 🦋',
  },
  {
    korean: '브리타니 스패니얼', english: 'Brittany Spaniel',
    apiPath: 'spaniel/brittany', wikiTitle: 'Brittany (dog)',
    description: '프랑스 브르타뉴 지방 출신의 활발한 사냥개! 에너지가 넘치고 운동을 좋아해요. 친근하고 훈련이 잘 되는 중형견이랍니다. 🎯',
  },
  {
    korean: '잉글리시 세터', english: 'English Setter',
    apiPath: 'setter/english', wikiTitle: 'English Setter',
    description: '우아한 깃털 같은 털이 아름다운 영국 사냥개! 온순하고 친근한 성격이에요. 사냥에도 능하고 가족견으로도 훌륭하답니다. 🪶',
  },
  {
    korean: '아이리시 세터', english: 'Irish Setter',
    apiPath: 'setter/irish', wikiTitle: 'Irish Setter',
    description: '광택 나는 적갈색 긴 털이 매력적인 아일랜드 사냥개! 활발하고 장난기 많은 성격이에요. 에너지가 넘쳐 운동을 많이 필요로 해요. 🔥',
  },
  {
    korean: '고든 세터', english: 'Gordon Setter',
    apiPath: 'setter/gordon', wikiTitle: 'Gordon Setter',
    description: '스코틀랜드 출신의 검은색과 갈색 털 사냥개! 충성스럽고 지능이 높아요. 세터 중 가장 크고 강인한 견종이랍니다. 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    korean: '잉글리시 스프링어 스패니얼', english: 'English Springer Spaniel',
    apiPath: 'spaniel/springer', wikiTitle: 'English Springer Spaniel',
    description: '쾌활하고 친근한 영국 스패니얼! 사냥감을 튀어오르게(spring) 만든다고 이름 붙여졌어요. 에너지가 넘치고 가족을 사랑하는 견종이에요. 🌱',
  },
  {
    korean: '웰시 스프링어 스패니얼', english: 'Welsh Springer Spaniel',
    apiPath: 'spaniel/welsh', wikiTitle: 'Welsh Springer Spaniel',
    description: '웨일스 출신의 붉은색과 흰색 스패니얼! 잉글리시보다 약간 작고 독립적이에요. 충성스럽고 가족 친화적인 사냥개랍니다. 🏴󠁧󠁢󠁷󠁬󠁳󠁿',
  },
  {
    korean: '클럼버 스패니얼', english: 'Clumber Spaniel',
    apiPath: 'spaniel/clumber', wikiTitle: 'Clumber Spaniel',
    description: '스패니얼 중 가장 크고 무거운 견종! 영국 귀족의 사냥개로 활약했어요. 느긋하고 온순한 성격의 덩치 큰 애교쟁이랍니다. 👑',
  },
  {
    korean: '필드 스패니얼', english: 'Field Spaniel',
    apiPath: 'spaniel/field', wikiTitle: 'Field Spaniel',
    description: '영국 들판에서 활약하는 검은색 스패니얼! 코커보다 크고 차분한 성격이에요. 조용하고 온순한 가족 친화적 사냥개랍니다. 🌾',
  },
  {
    korean: '서섹스 스패니얼', english: 'Sussex Spaniel',
    apiPath: 'spaniel/sussex', wikiTitle: 'Sussex Spaniel',
    description: '황금빛 갈색 털의 영국 스패니얼! 느리지만 끈기 있게 사냥해요. 조용하고 차분한 성격의 희귀한 견종이랍니다. 🍂',
  },
  {
    korean: '잉글리시 포인터', english: 'English Pointer',
    apiPath: 'pointer', wikiTitle: 'Pointer (dog)',
    description: '사냥감을 발견하면 한 발을 들고 가리키는 사냥개! 우아하고 날렵한 몸매예요. 활발하고 에너지 넘치는 야외 활동가랍니다. 👉',
  },
  {
    korean: '저먼 쇼트헤어드 포인터', english: 'German Shorthaired Pointer',
    apiPath: 'pointer/german', wikiTitle: 'German Shorthaired Pointer',
    description: '독일 출신의 만능 사냥개! 물과 육지 모두에서 뛰어나요. 지능이 높고 활동적인 운동선수 같은 견종이에요. 🏃',
  },
  {
    korean: '저먼 와이어헤어드 포인터', english: 'German Wirehaired Pointer',
    apiPath: 'pointer/germanwire', wikiTitle: 'German Wirehaired Pointer',
    description: '거친 털로 덮인 독일 포인터! 악천후에도 강한 사냥개예요. 충성스럽고 보호 본능이 강한 다목적 견종이랍니다. 🌧️',
  },
  {
    korean: '체서피크 베이 리트리버', english: 'Chesapeake Bay Retriever',
    apiPath: 'retriever/chesapeake', wikiTitle: 'Chesapeake Bay Retriever',
    description: '미국 메릴랜드주 출신의 강인한 리트리버! 차가운 물에서도 사냥감을 회수해요. 독립적이고 보호 본능이 강한 견종이에요. 🌊',
  },
  {
    korean: '플랫코티드 리트리버', english: 'Flat-Coated Retriever',
    apiPath: 'retriever/flatcoated', wikiTitle: 'Flat-Coated Retriever',
    description: '검은색 또는 갈색의 윤기 나는 털 리트리버! 영원한 강아지처럼 장난기 넘쳐요. 명랑하고 사교적인 가족견이랍니다. 🎾',
  },
  {
    korean: '컬리코티드 리트리버', english: 'Curly-Coated Retriever',
    apiPath: 'retriever/curly', wikiTitle: 'Curly-Coated Retriever',
    description: '곱슬거리는 털로 덮인 독특한 리트리버! 가장 오래된 리트리버 견종이에요. 독립적이고 자신감 넘치는 사냥개랍니다. 〰️',
  },
  {
    korean: '노바스코샤 덕 톨링 리트리버', english: 'Nova Scotia Duck Tolling Retriever',
    apiPath: 'retriever/toller', wikiTitle: 'Nova Scotia Duck Tolling Retriever',
    description: '캐나다 출신의 붉은색 소형 리트리버! 오리를 유인하는 특별한 사냥 기술이 있어요. 영리하고 에너지 넘치는 견종이랍니다. 🦆',
  },
  {
    korean: '블러드하운드', english: 'Bloodhound',
    apiPath: 'hound/blood', wikiTitle: 'Bloodhound',
    description: '세계 최고의 후각을 가진 추적견! 주름진 얼굴과 긴 귀가 특징이에요. 온순하지만 냄새 추적에는 집요한 견종이랍니다. 👃',
  },
  {
    korean: '바셋 하운드', english: 'Basset Hound',
    apiPath: 'hound/basset', wikiTitle: 'Basset Hound',
    description: '짧은 다리와 긴 귀의 프랑스 사냥개! 느긋하고 온순한 성격이에요. 슬픈 표정처럼 보이지만 사실 명랑한 견종이랍니다. 😔',
  },
  {
    korean: '위펫', english: 'Whippet',
    apiPath: 'whippet', wikiTitle: 'Whippet',
    description: '작은 그레이하운드처럼 생긴 빠른 사냥개! 시속 56km로 달릴 수 있어요. 집에서는 조용하고 온순한 소파 감자랍니다. 🏃‍♂️',
  },
  {
    korean: '그레이하운드', english: 'Greyhound',
    apiPath: 'greyhound/italian', wikiTitle: 'Greyhound',
    description: '세계에서 가장 빠른 개 중 하나! 시속 72km로 달려요. 경주견으로 유명하지만 집에서는 조용하고 온화한 견종이에요. 💨',
  },
  {
    korean: '이탈리안 그레이하운드', english: 'Italian Greyhound',
    apiPath: 'greyhound/italian', wikiTitle: 'Italian Greyhound',
    description: '그레이하운드의 소형 버전! 우아하고 섬세한 몸매예요. 귀족이 사랑한 무릎 강아지로 애정이 넘치는 견종이랍니다. 👸',
  },
  {
    korean: '아메리칸 폭스하운드', english: 'American Foxhound',
    apiPath: 'hound/walker', wikiTitle: 'American Foxhound',
    description: '미국에서 여우 사냥에 쓰인 사냥개! 독립적이고 지칠 줄 모르는 에너지예요. 무리 지어 사는 것을 좋아하는 견종이랍니다. 🦊',
  },
  {
    korean: '잉글리시 폭스하운드', english: 'English Foxhound',
    apiPath: 'hound/english', wikiTitle: 'English Foxhound',
    description: '영국 전통 여우 사냥의 주역! 사교적이고 무리 생활에 익숙해요. 강인하고 끈기 있는 사냥 본능을 가진 견종이에요. 🏇',
  },
  {
    korean: '오터하운드', english: 'Otterhound',
    apiPath: 'otterhound', wikiTitle: 'Otterhound',
    description: '수달 사냥을 위해 만들어진 희귀한 영국 견종! 거친 털과 물갈퀴가 있어요. 명랑하고 에너지 넘치는 수영 전문가랍니다. 🦦',
  },
  {
    korean: '플롯 하운드', english: 'Plott Hound',
    apiPath: 'plott', wikiTitle: 'Plott Hound',
    description: '노스캐롤라이나주 공식 견종! 멧돼지와 곰 사냥에 쓰였어요. 용감하고 충성스러운 미국 산악 사냥개랍니다. 🐗',
  },
  {
    korean: '레드본 쿤하운드', english: 'Redbone Coonhound',
    apiPath: 'coonhound', wikiTitle: 'Redbone Coonhound',
    description: '선명한 붉은색 털의 미국 사냥개! 너구리를 나무 위로 쫓아올려요. 온순하고 사교적인 성격의 하운드랍니다. 🌲',
  },
  {
    korean: '블랙 앤 탄 쿤하운드', english: 'Black and Tan Coonhound',
    apiPath: 'coonhound', wikiTitle: 'Black and Tan Coonhound',
    description: '검은색과 황갈색의 미국 추적견! 뛰어난 후각으로 너구리를 추적해요. 느긋하고 온화한 가족 친화적 사냥개예요. 🌙',
  },
  {
    korean: '블루틱 쿤하운드', english: 'Bluetick Coonhound',
    apiPath: 'coonhound', wikiTitle: 'Bluetick Coonhound',
    description: '파란빛 점박이 무늬의 미국 사냥개! 끈기 있게 사냥감을 추적해요. 충성스럽고 일하기 좋아하는 견종이랍니다. 🔵',
  },
  {
    korean: '트리잉 워커 쿤하운드', english: 'Treeing Walker Coonhound',
    apiPath: 'hound/walker', wikiTitle: 'Treeing Walker Coonhound',
    description: '미국에서 가장 인기 있는 쿤하운드! 빠르고 민첩한 사냥개예요. 명랑하고 에너지 넘치는 야외 활동가랍니다. 🌳',
  },
  {
    korean: '에어데일 테리어', english: 'Airedale Terrier',
    apiPath: 'airedale', wikiTitle: 'Airedale Terrier',
    description: '테리어 중 가장 큰 견종! 영국 요크셔 출신의 만능견이에요. 용감하고 지능이 높아 경찰견·군견으로 활약해요. 👮',
  },
  {
    korean: '불 테리어', english: 'Bull Terrier',
    apiPath: 'terrier/staffordshire', wikiTitle: 'Bull Terrier',
    description: '계란형 머리가 독특한 영국 테리어! 장난기 많고 활발한 성격이에요. 충성스럽고 가족을 사랑하는 근육질 견종이랍니다. 🥚',
  },
  {
    korean: '스태퍼드셔 불 테리어', english: 'Staffordshire Bull Terrier',
    apiPath: 'terrier/staffordshire', wikiTitle: 'Staffordshire Bull Terrier',
    description: '근육질 몸매의 영국 테리어! 아이들을 특히 사랑하는 난니 독이에요. 용감하고 신뢰할 수 있는 가족견이랍니다. 💪',
  },
  {
    korean: '아메리칸 스태퍼드셔 테리어', english: 'American Staffordshire Terrier',
    apiPath: 'terrier/american', wikiTitle: 'American Staffordshire Terrier',
    description: '미국에서 개량된 강인한 테리어! 충성스럽고 보호 본능이 강해요. 자신감 넘치고 사람을 사랑하는 견종이에요. 🇺🇸',
  },
  {
    korean: '웨스트 하이랜드 화이트 테리어', english: 'West Highland White Terrier',
    apiPath: 'terrier/westhighland', wikiTitle: 'West Highland White Terrier',
    description: '새하얀 털의 귀여운 스코틀랜드 테리어! 자신감 넘치고 활발해요. 작지만 용감한 사냥 본능을 가진 견종이랍니다. ⚪',
  },
  {
    korean: '실리햄 테리어', english: 'Sealyham Terrier',
    apiPath: 'terrier/sealyham', wikiTitle: 'Sealyham Terrier',
    description: '웨일스 출신의 흰색 소형 테리어! 차분하고 독립적인 성격이에요. 귀여운 턱수염이 있는 희귀한 견종이랍니다. 🏴󠁧󠁢󠁷󠁬󠁳󠁿',
  },
  {
    korean: '노퍽 테리어', english: 'Norfolk Terrier',
    apiPath: 'terrier/norfolk', wikiTitle: 'Norfolk Terrier',
    description: '접힌 귀의 영국 소형 테리어! 명랑하고 사교적인 성격이에요. 작지만 활발하고 용감한 쥐 사냥꾼이랍니다. 🐭',
  },
  {
    korean: '노르위치 테리어', english: 'Norwich Terrier',
    apiPath: 'terrier/norwich', wikiTitle: 'Norwich Terrier',
    description: '선 귀의 영국 소형 테리어! 노퍽과 쌍둥이처럼 닮았어요. 애정 넘치고 겁없는 작은 탐험가랍니다. 🔺',
  },
  {
    korean: '레이클랜드 테리어', english: 'Lakeland Terrier',
    apiPath: 'terrier/lakeland', wikiTitle: 'Lakeland Terrier',
    description: '잉글랜드 호수 지방 출신 테리어! 여우와 오소리 사냥에 쓰였어요. 자신감 넘치고 장난기 많은 견종이에요. 🏞️',
  },
  {
    korean: '맨체스터 테리어', english: 'Manchester Terrier',
    apiPath: 'terrier/manchester', wikiTitle: 'Manchester Terrier',
    description: '날렵한 검은색 영국 테리어! 쥐 잡기 대회의 챔피언이었어요. 깨끗하고 우아한 도시형 테리어랍니다. 🐀',
  },
  {
    korean: '와이어 폭스 테리어', english: 'Wire Fox Terrier',
    apiPath: 'terrier/fox', wikiTitle: 'Wire Fox Terrier',
    description: '거친 털의 영국 여우 사냥 테리어! 도그쇼에서 많은 상을 받았어요. 활발하고 장난기 넘치는 모험가예요. 🦊',
  },
  {
    korean: '스무스 폭스 테리어', english: 'Smooth Fox Terrier',
    apiPath: 'terrier/fox', wikiTitle: 'Smooth Fox Terrier',
    description: '매끈한 털의 영국 테리어! 와이어와 형제 견종이에요. 명랑하고 에너지 넘치는 사냥개랍니다. 🎯',
  },
  {
    korean: '벨지안 쉽독', english: 'Belgian Sheepdog',
    apiPath: 'sheepdog/belgian', wikiTitle: 'Belgian Sheepdog',
    description: '검은색 긴 털의 벨기에 목양견! 지능이 높고 훈련이 잘 돼요. 우아하고 보호 본능이 강한 작업견이랍니다. 🖤',
  },
  {
    korean: '벨지안 터뷰런', english: 'Belgian Tervuren',
    apiPath: 'tervuren', wikiTitle: 'Belgian Tervuren',
    description: '갈색과 검은색 털의 벨기에 목양견! 우아하고 지능이 높아요. 에너지 넘치고 민첩한 작업견이에요. 🟤',
  },
  {
    korean: '올드 잉글리시 쉽독', english: 'Old English Sheepdog',
    apiPath: 'sheepdog/english', wikiTitle: 'Old English Sheepdog',
    description: '풍성한 회색빛 털로 눈을 가린 영국 목양견! 온순하고 장난기 많아요. 크고 귀여운 털북숭이 곰돌이랍니다. 🐻',
  },
  {
    korean: '비어디드 콜리', english: 'Bearded Collie',
    apiPath: 'collie/bearded', wikiTitle: 'Bearded Collie',
    description: '긴 턱수염이 특징인 스코틀랜드 목양견! 명랑하고 에너지 넘쳐요. 활발하고 사교적인 일꾼이랍니다. 🧔',
  },
  {
    korean: '카디건 웰시 코기', english: 'Cardigan Welsh Corgi',
    apiPath: 'corgi/cardigan', wikiTitle: 'Cardigan Welsh Corgi',
    description: '긴 꼬리를 가진 웨일스 목양견! 펨브룩보다 역사가 오래됐어요. 충성스럽고 지능이 높은 짧은 다리 견종이에요. 🦊',
  },
  {
    korean: '오스트레일리안 셰퍼드', english: 'Australian Shepherd',
    apiPath: 'australianshepherd', wikiTitle: 'Australian Shepherd',
    description: '미국에서 개량된 목양견! 다채로운 털색과 파란 눈이 매력적이에요. 지능이 높고 에너지 넘치는 일꾼이랍니다. 🌈',
  },
  {
    korean: '케인 코르소', english: 'Cane Corso',
    apiPath: 'cane/corso', wikiTitle: 'Cane Corso',
    description: '이탈리아 출신의 강력한 마스티프! 충성스럽고 보호 본능이 강해요. 위엄 있지만 가족에게는 다정한 수호견이랍니다. 🇮🇹',
  },
  {
    korean: '잉글리시 마스티프', english: 'English Mastiff',
    apiPath: 'mastiff/english', wikiTitle: 'English Mastiff',
    description: '세계에서 가장 무거운 견종 중 하나! 거대한 몸이지만 온순하고 다정해요. 침착하고 용감한 가족 수호견이에요. 🦁',
  },
  {
    korean: '불마스티프', english: 'Bullmastiff',
    apiPath: 'mastiff/bull', wikiTitle: 'Bullmastiff',
    description: '불독과 마스티프를 교배한 영국 경비견! 용감하고 충성스러워요. 침착하지만 필요시 가족을 보호하는 든든한 견종이랍니다. 🛡️',
  },
  {
    korean: '나폴리탄 마스티프', english: 'Neapolitan Mastiff',
    apiPath: 'mastiff/neapolitan', wikiTitle: 'Neapolitan Mastiff',
    description: '주름진 얼굴의 이탈리아 고대 견종! 로마 시대 전투견의 후손이에요. 위협적으로 보이지만 가족에게는 온순하답니다. 🏛️',
  },
  {
    korean: '티베탄 마스티프', english: 'Tibetan Mastiff',
    apiPath: 'mastiff/tibetan', wikiTitle: 'Tibetan Mastiff',
    description: '티베트 고산 지대의 양치기 견종! 사자같은 갈기와 위엄 있는 외모예요. 독립적이고 영토 본능이 강한 수호견이랍니다. 🏔️',
  },
  {
    korean: '아나톨리안 셰퍼드', english: 'Anatolian Shepherd',
    apiPath: 'shepherd/anatolian', wikiTitle: 'Anatolian Shepherd Dog',
    description: '터키 출신의 거대한 목양견! 늑대로부터 양 떼를 지켰어요. 독립적이고 용감한 수호 본능의 소유자랍니다. 🇹🇷',
  },
  {
    korean: '코카시안 셰퍼드', english: 'Caucasian Shepherd',
    apiPath: 'caucasian', wikiTitle: 'Caucasian Shepherd Dog',
    description: '러시아 코카서스 산맥 출신의 초대형견! 곰과 맞서 싸울 정도로 용감해요. 가족에게는 다정하지만 낯선 이에게는 경계심이 강하답니다. 🐻',
  },
  {
    korean: '쿠바츠', english: 'Kuvasz',
    apiPath: 'kuvasz', wikiTitle: 'Kuvasz',
    description: '헝가리 출신의 순백색 대형 목양견! 왕실에서 사랑받았어요. 충성스럽고 보호 본능이 강한 우아한 견종이랍니다. 👑',
  },
  {
    korean: '코몬도르', english: 'Komondor',
    apiPath: 'komondor', wikiTitle: 'Komondor',
    description: '걸레 모양의 독특한 털을 가진 헝가리 목양견! 양처럼 보여 늑대를 기만했어요. 충성스럽고 용감한 수호견이랍니다. 🧹',
  },
  {
    korean: '풀리', english: 'Puli',
    apiPath: 'puli', wikiTitle: 'Puli',
    description: '드레드락 같은 털의 헝가리 목양견! 코몬도르의 소형 버전이에요. 민첩하고 지능이 높은 양치기 개랍니다. 🐑',
  },
  {
    korean: '슬루기', english: 'Sloughi',
    apiPath: 'sloughi', wikiTitle: 'Sloughi',
    description: '북아프리카 출신의 우아한 사이트하운드! 사막에서 가젤을 사냥했어요. 조용하고 품위 있는 고대 견종이랍니다. 🏜️',
  },
  {
    korean: '아이비잔 하운드', english: 'Ibizan Hound',
    apiPath: 'hound/ibizan', wikiTitle: 'Ibizan Hound',
    description: '스페인 이비자섬 출신의 우아한 사냥개! 이집트 파라오의 개와 닮았어요. 민첩하고 독립적인 사이트하운드랍니다. 🐰',
  },
  {
    korean: '파라오 하운드', english: 'Pharaoh Hound',
    apiPath: 'hound/pharaoh', wikiTitle: 'Pharaoh Hound',
    description: '몰타의 국견으로 고대 이집트풍 외모! 흥분하면 코와 귀가 붉어져요. 명랑하고 장난기 많은 사냥개예요. 🏺',
  },
  {
    korean: '바센지', english: 'Basenji',
    apiPath: 'basenji', wikiTitle: 'Basenji',
    description: '짖지 않는 아프리카 개! 요들송 같은 독특한 소리를 내요. 깨끗하고 고양이처럼 그루밍하는 독립적인 견종이랍니다. 🤫',
  },
  {
    korean: '핀란드 스피츠', english: 'Finnish Spitz',
    apiPath: 'spitz/finnish', wikiTitle: 'Finnish Spitz',
    description: '핀란드 국견으로 여우 같은 외모! 새 사냥에 쓰였어요. 짖음으로 사냥감 위치를 알리는 수다쟁이 견종이랍니다. 🦊',
  },
  {
    korean: '노르웨이 엘크하운드', english: 'Norwegian Elkhound',
    apiPath: 'elkhound', wikiTitle: 'Norwegian Elkhound',
    description: '노르웨이에서 무스를 사냥한 고대 견종! 바이킹의 동반자였어요. 용감하고 충성스러운 북유럽 사냥개랍니다. 🦌',
  },
  {
    korean: '스웨디시 발훈트', english: 'Swedish Vallhund',
    apiPath: 'vallhund', wikiTitle: 'Swedish Vallhund',
    description: '바이킹 시대부터 있던 스웨덴 목양견! 코기와 비슷하게 생겼어요. 활발하고 다정한 작은 일꾼이랍니다. ⚔️',
  },
  {
    korean: '아이슬란딕 쉽독', english: 'Icelandic Sheepdog',
    apiPath: 'sheepdog/icelandic', wikiTitle: 'Icelandic Sheepdog',
    description: '아이슬란드 유일의 토종견! 바이킹이 데려온 견종이에요. 명랑하고 친근한 북유럽 목양견이랍니다. 🇮🇸',
  },
  {
    korean: '카렐리안 베어 독', english: 'Karelian Bear Dog',
    apiPath: 'karelian', wikiTitle: 'Karelian Bear Dog',
    description: '핀란드 출신의 곰 사냥개! 용감하고 독립적이에요. 검은색과 흰색 털의 강인한 사냥견이랍니다. 🐻',
  },
  {
    korean: '잉글리시 토이 스패니얼', english: 'English Toy Spaniel',
    apiPath: 'spaniel/toy', wikiTitle: 'English Toy Spaniel',
    description: '영국 왕실이 사랑한 작은 무릎 강아지! 온순하고 애교가 넘쳐요. 납작한 얼굴이 매력적인 귀족 견종이랍니다. 👑',
  },
  {
    korean: '캐벌리어 킹 찰스 스패니얼', english: 'Cavalier King Charles Spaniel',
    apiPath: 'spaniel/cavalier', wikiTitle: 'Cavalier King Charles Spaniel',
    description: '영국 왕실이 사랑한 우아한 소형견! 다정하고 사교적이에요. 긴 귀와 큰 눈이 사랑스러운 견종이랍니다. 💕',
  },
  {
    korean: '킹 찰스 스패니얼', english: 'King Charles Spaniel',
    apiPath: 'spaniel/charles', wikiTitle: 'King Charles Spaniel',
    description: '캐벌리어보다 더 납작한 얼굴의 영국 견종! 조용하고 온순해요. 역사 깊은 왕실 애완견이랍니다. 🎩',
  },
  {
    korean: '티베탄 스패니얼', english: 'Tibetan Spaniel',
    apiPath: 'spaniel/tibetan', wikiTitle: 'Tibetan Spaniel',
    description: '티베트 사원의 파수견! 스패니얼이지만 사냥개가 아니에요. 독립적이고 관찰력이 뛰어난 작은 견종이랍니다. 🏯',
  },
  {
    korean: '티베탄 테리어', english: 'Tibetan Terrier',
    apiPath: 'terrier/tibetan', wikiTitle: 'Tibetan Terrier',
    description: '티베트 행운의 개! 테리어가 아니라 목양견이에요. 긴 털과 발바닥 털로 눈길을 잘 걸어요. 명랑하고 애정 넘치는 견종이랍니다. ☘️',
  },
  {
    korean: '스키퍼키', english: 'Schipperke',
    apiPath: 'schipperke', wikiTitle: 'Schipperke',
    description: '벨기에 운하의 뱃개! 작은 검은 여우처럼 생겼어요. 호기심 많고 활발한 작은 수호견이랍니다. 🚢',
  },
  {
    korean: '아펜핀셔', english: 'Affenpinscher',
    apiPath: 'affenpinscher', wikiTitle: 'Affenpinscher',
    description: '원숭이 같은 얼굴의 독일 소형견! 용감하고 장난기 많아요. 쥐 잡기 전문가였던 귀여운 견종이랍니다. 🐵',
  },
  {
    korean: '브뤼셀 그리펀', english: 'Brussels Griffon',
    apiPath: 'griffon/brussels', wikiTitle: 'Brussels Griffon',
    description: '벨기에 출신의 표정 풍부한 소형견! 사람 같은 얼굴이에요. 애교 많고 사교적인 귀족 애완견이랍니다. 😮',
  },
  {
    korean: '로첸', english: 'Lowchen',
    apiPath: 'lowchen', wikiTitle: 'Lowchen',
    description: '작은 사자개라는 뜻의 유럽 견종! 사자처럼 털을 깎아줘요. 명랑하고 애정 넘치는 희귀한 견종이랍니다. 🦁',
  },
  {
    korean: '차이니즈 크레스티드', english: 'Chinese Crested',
    apiPath: 'crested/chinese', wikiTitle: 'Chinese Crested',
    description: '털이 거의 없는 독특한 중국 견종! 머리와 발끝에만 털이 있어요. 다정하고 활발한 무모견이랍니다. 🎨',
  },
  {
    korean: '페루비안 잉카 오키드', english: 'Peruvian Inca Orchid',
    apiPath: 'peruvian', wikiTitle: 'Peruvian Inca Orchid',
    description: '페루 출신의 무모견! 잉카 시대부터 존재했어요. 우아하고 조용한 고대 견종이랍니다. 🌸',
  },
  {
    korean: '멕시칸 헤어리스', english: 'Mexican Hairless',
    apiPath: 'xoloitzcuintli', wikiTitle: 'Xoloitzcuintli',
    description: '멕시코 고대 문명의 신성한 개! 3000년 역사를 가진 무모견이에요. 조용하고 차분한 성격이랍니다. 🗿',
  },
  {
    korean: '아메리칸 에스키모', english: 'American Eskimo',
    apiPath: 'eskimo', wikiTitle: 'American Eskimo Dog',
    description: '순백색 폭신한 스피츠! 서커스 공연에 자주 나왔어요. 총명하고 사교적인 흰 구름 같은 견종이랍니다. ☁️',
  },
  {
    korean: '저먼 스피츠', english: 'German Spitz',
    apiPath: 'spitz/german', wikiTitle: 'German Spitz',
    description: '독일 전통 스피츠! 여러 크기로 있어요. 활발하고 경계심 강한 가족견이랍니다. 🇩🇪',
  },
  {
    korean: '재패니즈 스피츠', english: 'Japanese Spitz',
    apiPath: 'spitz/japanese', wikiTitle: 'Japanese Spitz',
    description: '순백색 폭신한 일본 소형견! 명랑하고 사교적이에요. 가족을 사랑하는 쾌활한 동반자랍니다. 🗾',
  },
  {
    korean: '볼로네즈', english: 'Bolognese',
    apiPath: 'bolognese', wikiTitle: 'Bolognese (dog)',
    description: '이탈리아 볼로냐 출신의 흰 소형견! 귀족의 애완견이었어요. 온순하고 헌신적인 무릎 강아지랍니다. 🇮🇹',
  },
  {
    korean: '코튼 드 툴레아', english: 'Coton de Tulear',
    apiPath: 'coton', wikiTitle: 'Coton de Tulear',
    description: '마다가스카르 출신의 솜 같은 견종! 왕실이 사랑했어요. 명랑하고 애교 넘치는 희귀 견종이랍니다. 🏝️',
  },
  {
    korean: '아메리칸 워터 스패니얼', english: 'American Water Spaniel',
    apiPath: 'spaniel/water', wikiTitle: 'American Water Spaniel',
    description: '미국 위스콘신주 출신의 수렵견! 물과 육지 모두 능숙해요. 다재다능한 스패니얼이랍니다. 🦆',
  },
  {
    korean: '보이킨 스패니얼', english: 'Boykin Spaniel',
    apiPath: 'spaniel/boykin', wikiTitle: 'Boykin Spaniel',
    description: '사우스캐롤라이나주 출신의 갈색 스패니얼! 칠면조와 오리 사냥에 뛰어나요. 다정하고 열정적인 사냥개랍니다. 🦃',
  },
  {
    korean: '아일랜드 워터 스패니얼', english: 'Irish Water Spaniel',
    apiPath: 'spaniel/irish', wikiTitle: 'Irish Water Spaniel',
    description: '스패니얼 중 가장 큰 견종! 곱슬털과 쥐꼬리가 특징이에요. 물에서 뛰어난 아일랜드 사냥개랍니다. 💦',
  },
  {
    korean: '아메리칸 코커 스패니얼', english: 'American Cocker Spaniel',
    apiPath: 'spaniel/cocker', wikiTitle: 'American Cocker Spaniel',
    description: '미국에서 개량된 코커 스패니얼! 잉글리시보다 작고 둥글어요. 명랑하고 사랑스러운 가족견이랍니다. 🎀',
  },
  {
    korean: '스탠다드 슈나우저', english: 'Standard Schnauzer',
    apiPath: 'schnauzer/standard', wikiTitle: 'Standard Schnauzer',
    description: '독일 출신의 중형 슈나우저! 용감하고 지능이 높아요. 수염과 눈썹이 특징인 다목적 견종이랍니다. 🧔',
  },
  {
    korean: '자이언트 슈나우저', english: 'Giant Schnauzer',
    apiPath: 'schnauzer/giant', wikiTitle: 'Giant Schnauzer',
    description: '슈나우저 중 가장 큰 견종! 경찰견·군견으로 활약해요. 강인하고 충성스러운 작업견이랍니다. 💪',
  },
  {
    korean: '에어데일 테리어', english: 'Airedale Terrier',
    apiPath: 'airedale', wikiTitle: 'Airedale Terrier',
    description: '테리어의 왕이라 불리는 대형 테리어! 용감하고 다재다능해요. 제1차 세계대전 군견으로 활약했답니다. 👑',
  },
  {
    korean: '베들링턴 테리어', english: 'Bedlington Terrier',
    apiPath: 'terrier/bedlington', wikiTitle: 'Bedlington Terrier',
    description: '양처럼 생긴 영국 테리어! 우아한 외모와 용감한 성격이에요. 광산 지역 쥐 사냥꾼이었던 견종이랍니다. 🐑',
  },
  {
    korean: '소프트코티드 휘튼 테리어', english: 'Soft-Coated Wheaten Terrier',
    apiPath: 'terrier/wheaten', wikiTitle: 'Soft-Coated Wheaten Terrier',
    description: '아일랜드 출신의 밀색 부드러운 털 테리어! 명랑하고 사교적이에요. 점프로 인사하는 습성이 있는 견종이랍니다. 🌾',
  },
  {
    korean: '케리 블루 테리어', english: 'Kerry Blue Terrier',
    apiPath: 'terrier/kerry', wikiTitle: 'Kerry Blue Terrier',
    description: '아일랜드 국견으로 파란빛 회색 털! 다재다능한 농장견이었어요. 용감하고 충성스러운 테리어랍니다. 💙',
  },
  {
    korean: '포르투기즈 워터 독', english: 'Portuguese Water Dog',
    apiPath: 'waterdog/portuguese', wikiTitle: 'Portuguese Water Dog',
    description: '포르투갈 어부의 조수! 물고기를 몰고 그물을 회수했어요. 곱슬털과 물갈퀴를 가진 수영 전문가랍니다. 🌊',
  },
  {
    korean: '스패니시 워터 독', english: 'Spanish Water Dog',
    apiPath: 'waterdog/spanish', wikiTitle: 'Spanish Water Dog',
    description: '스페인 출신의 곱슬털 목양견! 양치기와 어부 모두 도왔어요. 다재다능한 작업견이랍니다. 🇪🇸',
  },
  {
    korean: '라고토 로마뇰로', english: 'Lagotto Romagnolo',
    apiPath: 'lagotto', wikiTitle: 'Lagotto Romagnolo',
    description: '이탈리아 출신의 트러플 사냥개! 세계 유일의 트러플 탐지견이에요. 곱슬털과 뛰어난 후각을 가진 견종이랍니다. 🍄',
  },
  {
    korean: '바르베', english: 'Barbet',
    apiPath: 'barbet', wikiTitle: 'Barbet (dog)',
    description: '프랑스 출신의 곱슬털 워터독! 물새 사냥에 뛰어나요. 온순하고 사교적인 수영 전문가랍니다. 🦆',
  },
  {
    korean: '프레사 카나리오', english: 'Presa Canario',
    apiPath: 'presa', wikiTitle: 'Presa Canario',
    description: '카나리아 제도 출신의 강력한 마스티프! 가축을 지키는 수호견이었어요. 충성스럽고 보호 본능이 강한 견종이랍니다. 🏝️',
  },
  {
    korean: '도고 아르헨티노', english: 'Dogo Argentino',
    apiPath: 'dogo', wikiTitle: 'Dogo Argentino',
    description: '아르헨티나 출신의 순백색 사냥개! 멧돼지와 퓨마 사냥에 쓰였어요. 용감하고 충성스러운 대형견이랍니다. 🇦🇷',
  },
  {
    korean: '필라 브라질레이로', english: 'Fila Brasileiro',
    apiPath: 'fila', wikiTitle: 'Fila Brasileiro',
    description: '브라질 출신의 거대한 마스티프! 농장 수호견이었어요. 가족에게는 다정하지만 낯선 이에게는 경계심이 강한 견종이랍니다. 🇧🇷',
  },
  {
    korean: '토사 이누', english: 'Tosa Inu',
    apiPath: 'tosa', wikiTitle: 'Tosa (dog)',
    description: '일본 출신의 거대한 마스티프! 투견으로 개량되었어요. 차분하고 용감한 일본 견종이랍니다. 🗾',
  },
  {
    korean: '불 아랍', english: 'Bully Kutta',
    apiPath: 'bully', wikiTitle: 'Bully Kutta',
    description: '파키스탄 출신의 거대한 마스티프! 사냥과 경비에 쓰였어요. 충성스럽고 보호 본능이 강한 견종이랍니다. 🐘',
  },
  {
    korean: '중앙아시아 셰퍼드', english: 'Central Asian Shepherd',
    apiPath: 'shepherd/centralasian', wikiTitle: 'Central Asian Shepherd Dog',
    description: '중앙아시아 출신의 고대 목양견! 양 떼를 늑대로부터 지켰어요. 독립적이고 용감한 수호견이랍니다. 🐺',
  },
  {
    korean: '카이 켄', english: 'Kai Ken',
    apiPath: 'kai', wikiTitle: 'Kai Ken',
    description: '일본 산악 지대 출신의 희귀한 견종! 호랑이 무늬 털이 특징이에요. 충성스럽고 사냥 본능이 강한 일본 견종이랍니다. 🐯',
  },
  {
    korean: '시코쿠', english: 'Shikoku',
    apiPath: 'shikoku', wikiTitle: 'Shikoku (dog)',
    description: '일본 시코쿠섬 출신의 중형 스피츠! 멧돼지 사냥에 쓰였어요. 활발하고 충성스러운 일본 견종이랍니다. 🏔️',
  },
  {
    korean: '호카이도', english: 'Hokkaido',
    apiPath: 'hokkaido', wikiTitle: 'Hokkaido (dog)',
    description: '일본 홋카이도 출신의 강인한 견종! 곰 사냥에도 쓰였어요. 용감하고 충성스러운 일본 견종이랍니다. 🐻',
  },
  {
    korean: '키슈', english: 'Kishu',
    apiPath: 'kishu', wikiTitle: 'Kishu',
    description: '일본 출신의 순백색 사냥개! 사슴과 멧돼지 사냥에 뛰어나요. 조용하고 충성스러운 일본 견종이랍니다. 🦌',
  },
  {
    korean: '진도견', english: 'Jindo',
    apiPath: 'jindo', wikiTitle: 'Korea Jindo Dog',
    description: '한국 진도 출신의 토종견! 충성심과 귀소 본능이 뛰어나요. 용맹하고 독립적인 한국 천연기념물이랍니다. 🇰🇷',
  },
  {
    korean: '삽살개', english: 'Sapsali',
    apiPath: 'sapsali', wikiTitle: 'Sapsali',
    description: '한국 토종견으로 긴 털이 눈을 덮어요! 귀신을 쫓는다고 믿었어요. 온순하고 충성스러운 한국 견종이랍니다. 👻',
  },
  {
    korean: '풍산개', english: 'Pungsan',
    apiPath: 'pungsan', wikiTitle: 'Pungsan (dog)',
    description: '북한 출신의 백색 사냥개! 호랑이 사냥에도 쓰였다고 해요. 용감하고 충성스러운 한국 견종이랍니다. 🏔️',
  },
  {
    korean: '댕기', english: 'Donggyeongi',
    apiPath: 'donggyeongi', wikiTitle: 'Donggyeongi',
    description: '한국 토종견으로 짧은 꼬리가 특징! 귀한 견종으로 여겨졌어요. 활발하고 사교적인 한국 견종이랍니다. 🎀',
  },
  {
    korean: '태국 리지백', english: 'Thai Ridgeback',
    apiPath: 'ridgeback/thai', wikiTitle: 'Thai Ridgeback',
    description: '태국 출신으로 등에 털이 거꾸로 자라요! 사냥과 경비에 쓰였어요. 독립적이고 충성스러운 희귀 견종이랍니다. 🇹🇭',
  },
  {
    korean: '카탈란 쉽독', english: 'Catalan Sheepdog',
    apiPath: 'sheepdog/catalan', wikiTitle: 'Catalan Sheepdog',
    description: '스페인 카탈루냐 출신의 목양견! 긴 털로 덮여 있어요. 지능이 높고 다정한 목양견이랍니다. 🐑',
  },
  {
    korean: '폴리시 로랜드 쉽독', english: 'Polish Lowland Sheepdog',
    apiPath: 'sheepdog/polish', wikiTitle: 'Polish Lowland Sheepdog',
    description: '폴란드 출신의 덥수룩한 목양견! 긴 털이 눈을 덮어요. 명랑하고 지능이 높은 견종이랍니다. 🇵🇱',
  },
  {
    korean: '브리아드', english: 'Briard',
    apiPath: 'briard', wikiTitle: 'Briard',
    description: '프랑스 출신의 긴 털 목양견! 군견으로도 활약했어요. 충성스럽고 보호 본능이 강한 견종이랍니다. 🇫🇷',
  },
  {
    korean: '보스롱', english: 'Beauceron',
    apiPath: 'beauceron', wikiTitle: 'Beauceron',
    description: '프랑스 출신의 짧은 털 목양견! 양치기와 경비견으로 활약해요. 지능이 높고 다목적 작업견이랍니다. 🐾',
  },
  {
    korean: '피카디 셰퍼드', english: 'Picardy Shepherd',
    apiPath: 'shepherd/picardy', wikiTitle: 'Picardy Shepherd',
    description: '프랑스 피카르디 출신의 거친 털 목양견! 희귀한 견종이에요. 활발하고 충성스러운 작업견이랍니다. 🌾',
  },
  {
    korean: '버거 피카드', english: 'Berger Picard',
    apiPath: 'picard', wikiTitle: 'Berger Picard',
    description: '프랑스 최고 오래된 목양견! 거친 털과 큰 귀가 특징이에요. 명랑하고 에너지 넘치는 견종이랍니다. 🐑',
  },
  {
    korean: '포르투기즈 쉽독', english: 'Portuguese Sheepdog',
    apiPath: 'sheepdog/portuguese', wikiTitle: 'Portuguese Sheepdog',
    description: '포르투갈 출신의 긴 털 목양견! 양과 염소를 지켰어요. 지능이 높고 활발한 견종이랍니다. 🐐',
  },
  {
    korean: '포르투기즈 포덴고', english: 'Portuguese Podengo',
    apiPath: 'podengo', wikiTitle: 'Portuguese Podengo',
    description: '포르투갈 출신의 토끼 사냥개! 소형·중형·대형이 있어요. 활발하고 사교적인 견종이랍니다. 🐰',
  },
  {
    korean: '파라오 하운드', english: 'Pharaoh Hound',
    apiPath: 'hound/pharaoh', wikiTitle: 'Pharaoh Hound',
    description: '몰타 국견으로 고대 이집트풍 외모! 흥분하면 코와 귀가 붉어져요. 명랑하고 장난기 많은 사냥개예요. 🏺',
  },
  {
    korean: '시시 타우', english: 'Shar Pei',
    apiPath: 'sharpei', wikiTitle: 'Shar Pei',
    description: '중국 출신의 주름진 피부 견종! 투견이자 농장 수호견이었어요. 독립적이고 충성스러운 견종이랍니다. 🥟',
  },
  {
    korean: '차이니즈 추추', english: 'Chinese Chongqing Dog',
    apiPath: 'chongqing', wikiTitle: 'Chongqing dog',
    description: '중국 충칭 출신의 고대 견종! 사냥과 경비에 쓰였어요. 충성스럽고 용감한 희귀 견종이랍니다. 🐉',
  },
  {
    korean: '쿤밍 울프독', english: 'Kunming Wolfdog',
    apiPath: 'kunming', wikiTitle: 'Kunming wolfdog',
    description: '중국 군견으로 개량된 견종! 저먼 셰퍼드와 비슷해요. 지능이 높고 훈련이 잘 되는 작업견이랍니다. 🐺',
  },
  {
    korean: '타이완 독', english: 'Taiwan Dog',
    apiPath: 'taiwan', wikiTitle: 'Taiwan Dog',
    description: '대만 토종견으로 사냥개 출신! 삼각형 얼굴이 특징이에요. 충성스럽고 경계심이 강한 견종이랍니다. 🇹🇼',
  },
  {
    korean: '방콕 독', english: 'Thai Bangkaew Dog',
    apiPath: 'bangkaew', wikiTitle: 'Thai Bangkaew Dog',
    description: '태국 출신의 스피츠형 견종! 마을 수호견이었어요. 독립적이고 경계심이 강한 견종이랍니다. 🏯',
  },
  {
    korean: '인도네시안 스트리트 독', english: 'Kintamani',
    apiPath: 'kintamani', wikiTitle: 'Kintamani (dog)',
    description: '인도네시아 발리섬 출신의 스피츠! 사원 수호견이었어요. 독립적이고 활발한 견종이랍니다. 🌴',
  },
  {
    korean: '뉴기니 싱잉 독', english: 'New Guinea Singing Dog',
    apiPath: 'singing', wikiTitle: 'New Guinea singing dog',
    description: '뉴기니 고산 지대의 야생 개! 독특한 하울링 소리를 내요. 야생적이고 독립적인 희귀 견종이랍니다. 🎵',
  },
  {
    korean: '딩고', english: 'Dingo',
    apiPath: 'dingo', wikiTitle: 'Dingo',
    description: '호주의 야생 개! 수천 년 전 아시아에서 왔어요. 독립적이고 야생적인 호주 상징 동물이랍니다. 🦘',
  },
  {
    korean: '카롤리나 독', english: 'Carolina Dog',
    apiPath: 'carolina', wikiTitle: 'Carolina Dog',
    description: '미국 남부 출신의 야생 개! 고대부터 존재했어요. 독립적이고 원시적인 특성을 가진 견종이랍니다. 🌲',
  },
  {
    korean: '캐넌 독', english: 'Canaan Dog',
    apiPath: 'canaan', wikiTitle: 'Canaan Dog',
    description: '이스라엘 국견으로 중동 고대 견종! 사막에서 살아남았어요. 독립적이고 경계심 강한 견종이랍니다. 🏜️',
  },
  {
    korean: '벨지안 라켄와', english: 'Belgian Laekenois',
    apiPath: 'laekenois', wikiTitle: 'Belgian Laekenois',
    description: '벨기에 목양견 중 희귀한 견종! 거친 털이 특징이에요. 지능이 높고 충성스러운 작업견이랍니다. 🇧🇪',
  },
  {
    korean: '네덜란드 셰퍼드', english: 'Dutch Shepherd',
    apiPath: 'shepherd/dutch', wikiTitle: 'Dutch Shepherd',
    description: '네덜란드 출신의 다재다능한 목양견! 경찰견으로도 활약해요. 지능이 높고 훈련이 잘 되는 견종이랍니다. 🇳🇱',
  },
  {
    korean: '스키페르케', english: 'Schipperke',
    apiPath: 'schipperke', wikiTitle: 'Schipperke',
    description: '벨기에 운하의 뱃개! 작은 검은 여우처럼 생겼어요. 호기심 많고 활발한 작은 수호견이랍니다. 🚢',
  },
  {
    korean: '슬로바키안 추바크', english: 'Slovakian Chuvach',
    apiPath: 'chuvach', wikiTitle: 'Slovak Cuvac',
    description: '슬로바키아 출신의 순백색 목양견! 양 떼를 늑대로부터 지켰어요. 충성스럽고 보호 본능이 강한 견종이랍니다. 🐑',
  },
  {
    korean: '폴란드 타트라 쉽독', english: 'Polish Tatra Sheepdog',
    apiPath: 'tatra', wikiTitle: 'Polish Tatra Sheepdog',
    description: '폴란드 산악 지대 출신의 백색 목양견! 양 떼를 보호했어요. 차분하고 충성스러운 수호견이랍니다. ⛰️',
  },
  {
    korean: '마렘마 쉽독', english: 'Maremma Sheepdog',
    apiPath: 'maremma', wikiTitle: 'Maremma Sheepdog',
    description: '이탈리아 출신의 순백색 목양견! 늑대로부터 양을 지켰어요. 독립적이고 보호 본능이 강한 견종이랍니다. 🐺',
  },
  {
    korean: '크라스키 오브차르', english: 'Kraski Ovcar',
    apiPath: 'kraski', wikiTitle: 'Karst Shepherd',
    description: '슬로베니아 출신의 회색 목양견! 곰과 늑대로부터 가축을 지켰어요. 용감하고 충성스러운 견종이랍니다. 🐻',
  },
  {
    korean: '샤르플라니낙', english: 'Sarplaninac',
    apiPath: 'sarplaninac', wikiTitle: 'Sarplaninac',
    description: '발칸반도 출신의 대형 목양견! 늑대와 맞서 싸웠어요. 독립적이고 보호 본능이 강한 견종이랍니다. 🏔️',
  },
  {
    korean: '토르냐크', english: 'Tornjak',
    apiPath: 'tornjak', wikiTitle: 'Tornjak',
    description: '보스니아 출신의 대형 목양견! 고대부터 양을 지켰어요. 차분하고 충성스러운 수호견이랍니다. 🐑',
  },
  {
    korean: '카스트로 라보레이루', english: 'Castro Laboreiro Dog',
    apiPath: 'castro', wikiTitle: 'Castro Laboreiro Dog',
    description: '포르투갈 출신의 산악 목양견! 늑대로부터 가축을 지켰어요. 충성스럽고 보호 본능이 강한 견종이랍니다. 🐺',
  },
  {
    korean: '에스트렐라 마운틴 독', english: 'Estrela Mountain Dog',
    apiPath: 'estrela', wikiTitle: 'Estrela Mountain Dog',
    description: '포르투갈 최대 견종! 산악 지대에서 양을 지켰어요. 충성스럽고 용감한 수호견이랍니다. ⛰️',
  },
  {
    korean: '스패니시 마스티프', english: 'Spanish Mastiff',
    apiPath: 'mastiff/spanish', wikiTitle: 'Spanish Mastiff',
    description: '스페인 출신의 거대한 목양견! 늑대로부터 양 떼를 지켰어요. 온순하지만 보호 본능이 강한 견종이랍니다. 🐑',
  },
  {
    korean: '피레니안 마스티프', english: 'Pyrenean Mastiff',
    apiPath: 'mastiff/pyrenean', wikiTitle: 'Pyrenean Mastiff',
    description: '스페인 피레네 출신의 거대한 견종! 곰과 늑대로부터 가축을 지켰어요. 온순하고 차분한 수호견이랍니다. 🐻',
  },
  {
    korean: '아이리시 울프하운드', english: 'Irish Wolfhound',
    apiPath: 'wolfhound/irish', wikiTitle: 'Irish Wolfhound',
    description: '세계에서 가장 큰 견종! 늑대 사냥에 쓰였어요. 온순하고 다정한 거인 견종이랍니다. 🐺',
  },
  {
    korean: '스코티시 디어하운드', english: 'Scottish Deerhound',
    apiPath: 'deerhound', wikiTitle: 'Scottish Deerhound',
    description: '스코틀랜드 귀족의 사슴 사냥개! 우아하고 빠른 사이트하운드예요. 온순하고 위엄 있는 견종이랍니다. 🦌',
  },
  {
    korean: '살루키', english: 'Saluki',
    apiPath: 'saluki', wikiTitle: 'Saluki',
    description: '중동의 고대 사냥개! 가장 오래된 견종 중 하나예요. 우아하고 독립적인 사이트하운드랍니다. 🏜️',
  },
  {
    korean: '아프간 하운드', english: 'Afghan Hound',
    apiPath: 'hound/afghan', wikiTitle: 'Afghan Hound',
    description: '실크처럼 긴 털의 아프가니스탄 사냥개! 귀족적이고 독립적이에요. 도도하고 우아한 견종이랍니다. 👑',
  },
  {
    korean: '보르조이', english: 'Borzoi',
    apiPath: 'borzoi', wikiTitle: 'Borzoi',
    description: '러시아 귀족의 늑대 사냥개! 우아하고 빠른 사이트하운드예요. 조용하고 품위 있는 견종이랍니다. 🇷🇺',
  },
  {
    korean: '그레이트 데인', english: 'Great Dane',
    apiPath: 'dane/great', wikiTitle: 'Great Dane',
    description: '독일 출신의 초대형 견종! 온순한 거인이라 불려요. 다정하고 위엄 있는 견종이랍니다. 🦒',
  },
  {
    korean: '세인트 버나드', english: 'Saint Bernard',
    apiPath: 'stbernard', wikiTitle: 'Saint Bernard',
    description: '스위스 알프스 구조견! 눈 속에서 사람을 구했어요. 온순하고 충성스러운 거대 견종이랍니다. 🏔️',
  },
  {
    korean: '뉴펀들랜드', english: 'Newfoundland',
    apiPath: 'newfoundland', wikiTitle: 'Newfoundland',
    description: '캐나다 출신의 수영 전문 구조견! 물갈퀴와 방수 털이 있어요. 온순하고 다정한 거대 견종이랍니다. 🌊',
  },
  {
    korean: '레온베르거', english: 'Leonberger',
    apiPath: 'leonberg', wikiTitle: 'Leonberger',
    description: '독일 출신의 사자 같은 거대 견종! 가족견으로 인기예요. 온순하고 다정한 거인이랍니다. 🦁',
  },
  {
    korean: '버니즈 마운틴 독', english: 'Bernese Mountain Dog',
    apiPath: 'mountain/bernese', wikiTitle: 'Bernese Mountain Dog',
    description: '스위스 산악 지대의 농장견! 삼색 털이 아름다워요. 온순하고 충성스러운 대형견이랍니다. 🏔️',
  },
  {
    korean: '그레이터 스위스 마운틴 독', english: 'Greater Swiss Mountain Dog',
    apiPath: 'mountain/swiss', wikiTitle: 'Greater Swiss Mountain Dog',
    description: '스위스 최대 견종! 수레를 끌던 작업견이에요. 충성스럽고 강인한 견종이랍니다. 🚜',
  },
  {
    korean: '엔틀부커 마운틴 독', english: 'Entlebucher Mountain Dog',
    apiPath: 'mountain/entlebucher', wikiTitle: 'Entlebucher Mountain Dog',
    description: '스위스 마운틴독 중 가장 작은 견종! 가축을 몰았어요. 활발하고 충성스러운 견종이랍니다. 🐄',
  },
  {
    korean: '어펜젤러 마운틴 독', english: 'Appenzeller Mountain Dog',
    apiPath: 'mountain/appenzeller', wikiTitle: 'Appenzeller Sennenhund',
    description: '스위스 산악 지대의 목양견! 에너지가 넘쳐요. 활발하고 충성스러운 작업견이랍니다. 🔔',
  },
  {
    korean: '로트와일러', english: 'Rottweiler',
    apiPath: 'rottweiler', wikiTitle: 'Rottweiler',
    description: '독일 출신의 강력한 경비견! 충성스럽고 용감해요. 가족을 지키는 든든한 견종이랍니다. 💪',
  },
  {
    korean: '도베르만 핀셔', english: 'Doberman Pinscher',
    apiPath: 'doberman', wikiTitle: 'Doberman Pinscher',
    description: '독일 출신의 우아한 경비견! 지능이 높고 충성스러워요. 날렵하고 용감한 견종이랍니다. 🎖️',
  },
  {
    korean: '복서', english: 'Boxer',
    apiPath: 'boxer', wikiTitle: 'Boxer (dog)',
    description: '독일 출신의 활발한 견종! 장난기 많고 에너지 넘쳐요. 가족을 사랑하는 충성스러운 견종이랍니다. 🥊',
  },
  {
    korean: '그레이트 피레니즈', english: 'Great Pyrenees',
    apiPath: 'pyrenees', wikiTitle: 'Great Pyrenees',
    description: '피레네 산맥의 순백색 목양견! 양 떼를 지켰어요. 온순하고 보호 본능이 강한 거대 견종이랍니다. ⛰️',
  },
  {
    korean: '알래스칸 말라뮤트', english: 'Alaskan Malamute',
    apiPath: 'malamute', wikiTitle: 'Alaskan Malamute',
    description: '알래스카 썰매견! 강력하고 지구력이 뛰어나요. 친근하고 충성스러운 북극 견종이랍니다. 🛷',
  },
  {
    korean: '시베리안 허스키', english: 'Siberian Husky',
    apiPath: 'husky', wikiTitle: 'Siberian Husky',
    description: '시베리아 썰매견! 파란 눈이 아름다워요. 활발하고 장난기 많은 견종이랍니다. 🐺',
  },
  {
    korean: '사모예드', english: 'Samoyed',
    apiPath: 'samoyed', wikiTitle: 'Samoyed (dog)',
    description: '러시아 출신의 순백색 스피츠! 항상 웃는 표정이에요. 명랑하고 다정한 북극 견종이랍니다. 😊',
  },
  {
    korean: '아키타', english: 'Akita',
    apiPath: 'akita', wikiTitle: 'Akita (dog)',
    description: '일본 국견으로 충성심이 강해요! 하치코로 유명해졌어요. 위엄 있고 용감한 견종이랍니다. 🇯🇵',
  },
  {
    korean: '시바 이누', english: 'Shiba Inu',
    apiPath: 'shibainu', wikiTitle: 'Shiba Inu',
    description: '일본 소형 스피츠! 여우 같은 외모예요. 독립적이고 충성스러운 견종이랍니다. 🦊',
  },
  {
    korean: '차우차우', english: 'Chow Chow',
    apiPath: 'chow', wikiTitle: 'Chow Chow',
    description: '중국 출신의 사자 같은 견종! 파란 혀가 특징이에요. 독립적이고 위엄 있는 견종이랍니다. 👅',
  },
  {
    korean: '샤페이', english: 'Shar Pei',
    apiPath: 'sharpei', wikiTitle: 'Shar Pei',
    description: '중국 출신의 주름진 피부 견종! 독특한 외모예요. 충성스럽고 독립적인 견종이랍니다. 🥟',
  },
  {
    korean: '시츄', english: 'Shih Tzu',
    apiPath: 'shihtzu', wikiTitle: 'Shih Tzu',
    description: '중국 황실의 애완견! 긴 털이 우아해요. 다정하고 명랑한 소형견이랍니다. 👑',
  },
  {
    korean: '라사 압소', english: 'Lhasa Apso',
    apiPath: 'lhasa', wikiTitle: 'Lhasa Apso',
    description: '티베트 사원의 파수견! 긴 털로 덮여 있어요. 독립적이고 충성스러운 소형견이랍니다. 🏯',
  },
  {
    korean: '페키니즈', english: 'Pekingese',
    apiPath: 'pekinese', wikiTitle: 'Pekingese',
    description: '중국 황실 전용 애완견! 사자 같은 외모예요. 자존심 강하고 용감한 소형견이랍니다. 🦁',
  },
  {
    korean: '티베탄 마스티프', english: 'Tibetan Mastiff',
    apiPath: 'mastiff/tibetan', wikiTitle: 'Tibetan Mastiff',
    description: '티베트 고산 지대의 거대 견종! 사자 같은 갈기가 특징이에요. 독립적이고 보호 본능이 강한 견종이랍니다. 🦁',
  },
  {
    korean: '달마시안', english: 'Dalmatian',
    apiPath: 'dalmatian', wikiTitle: 'Dalmatian (dog)',
    description: '점박이 무늬의 크로아티아 견종! 마차 경호견이었어요. 활발하고 에너지 넘치는 견종이랍니다. 🚒',
  },
  {
    korean: '웨이머라너', english: 'Weimaraner',
    apiPath: 'weimaraner', wikiTitle: 'Weimaraner',
    description: '독일 출신의 회색 사냥개! 귀족의 사냥 동반자였어요. 지능이 높고 활발한 견종이랍니다. 🌫️',
  },
  {
    korean: '비즐라', english: 'Vizsla',
    apiPath: 'vizsla', wikiTitle: 'Vizsla',
    description: '헝가리 출신의 황금빛 사냥개! 다정하고 애정 넘쳐요. 활발하고 충성스러운 견종이랍니다. 🇭🇺',
  },
  {
    korean: '로디지안 리지백', english: 'Rhodesian Ridgeback',
    apiPath: 'ridgeback/rhodesian', wikiTitle: 'Rhodesian Ridgeback',
    description: '남아공 출신의 사자 사냥개! 등에 털이 거꾸로 자라요. 용감하고 충성스러운 견종이랍니다. 🦁',
  },
  {
    korean: '불 테리어', english: 'Bull Terrier',
    apiPath: 'terrier/bull', wikiTitle: 'Bull Terrier',
    description: '계란형 머리의 영국 테리어! 장난기 많고 활발해요. 충성스럽고 다정한 견종이랍니다. 🥚',
  },
  {
    korean: '미니어처 불 테리어', english: 'Miniature Bull Terrier',
    apiPath: 'terrier/bull/miniature', wikiTitle: 'Miniature Bull Terrier',
    description: '불 테리어의 소형 버전! 에너지가 넘쳐요. 용감하고 장난기 많은 소형견이랍니다. 🎾',
  },
  {
    korean: '스태퍼드셔 불 테리어', english: 'Staffordshire Bull Terrier',
    apiPath: 'terrier/staffordshire', wikiTitle: 'Staffordshire Bull Terrier',
    description: '영국 출신의 근육질 테리어! 아이들을 사랑해요. 용감하고 다정한 견종이랍니다. 💪',
  },
  {
    korean: '아메리칸 스태퍼드셔 테리어', english: 'American Staffordshire Terrier',
    apiPath: 'terrier/american', wikiTitle: 'American Staffordshire Terrier',
    description: '미국에서 개량된 강인한 테리어! 충성스럽고 용감해요. 가족을 사랑하는 견종이랍니다. 🇺🇸',
  },
  {
    korean: '아메리칸 핏불 테리어', english: 'American Pit Bull Terrier',
    apiPath: 'pitbull', wikiTitle: 'American Pit Bull Terrier',
    description: '미국 출신의 강인한 견종! 충성스럽고 용감해요. 오해 많지만 다정한 가족견이랍니다. 💕',
  },
  {
    korean: '보더 테리어', english: 'Border Terrier',
    apiPath: 'terrier/border', wikiTitle: 'Border Terrier',
    description: '영국 국경 지대 출신 테리어! 여우 사냥에 쓰였어요. 활발하고 다정한 소형견이랍니다. 🦊',
  },
  {
    korean: '케언 테리어', english: 'Cairn Terrier',
    apiPath: 'terrier/cairn', wikiTitle: 'Cairn Terrier',
    description: '스코틀랜드 출신 테리어! 오즈의 마법사 토토로 유명해요. 명랑하고 용감한 소형견이랍니다. 🐾',
  },
  {
    korean: '웨스트 하이랜드 화이트 테리어', english: 'West Highland White Terrier',
    apiPath: 'terrier/westhighland', wikiTitle: 'West Highland White Terrier',
    description: '새하얀 스코틀랜드 테리어! 자신감 넘쳐요. 활발하고 다정한 소형견이랍니다. ⚪',
  },
  {
    korean: '스코티시 테리어', english: 'Scottish Terrier',
    apiPath: 'terrier/scottish', wikiTitle: 'Scottish Terrier',
    description: '스코틀랜드 출신의 검은 테리어! 위엄 있고 독립적이에요. 충성스럽고 용감한 소형견이랍니다. 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    korean: '실리햄 테리어', english: 'Sealyham Terrier',
    apiPath: 'terrier/sealyham', wikiTitle: 'Sealyham Terrier',
    description: '웨일스 출신의 흰색 테리어! 턱수염이 귀여워요. 차분하고 다정한 희귀 견종이랍니다. 🏴󠁧󠁢󠁷󠁬󠁳󠁿',
  },
  {
    korean: '댄디 딘몬트 테리어', english: 'Dandie Dinmont Terrier',
    apiPath: 'terrier/dandie', wikiTitle: 'Dandie Dinmont Terrier',
    description: '스코틀랜드 출신의 독특한 테리어! 긴 몸과 짧은 다리예요. 독립적이고 다정한 희귀 견종이랍니다. 🎩',
  },
  {
    korean: '스카이 테리어', english: 'Skye Terrier',
    apiPath: 'terrier/skye', wikiTitle: 'Skye Terrier',
    description: '스코틀랜드 스카이섬 출신! 긴 털로 덮여 있어요. 충성스럽고 용감한 희귀 견종이랍니다. 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    korean: '오스트레일리안 테리어', english: 'Australian Terrier',
    apiPath: 'terrier/australian', wikiTitle: 'Australian Terrier',
    description: '호주 최초의 토종 테리어! 뱀 퇴치에 쓰였어요. 용감하고 다정한 소형견이랍니다. 🦘',
  },
  {
    korean: '실키 테리어', english: 'Silky Terrier',
    apiPath: 'terrier/silky', wikiTitle: 'Australian Silky Terrier',
    description: '호주 출신의 실크 같은 털 테리어! 요크셔와 비슷해요. 명랑하고 활발한 소형견이랍니다. ✨',
  },
  {
    korean: '글렌 오브 이말 테리어', english: 'Glen of Imaal Terrier',
    apiPath: 'terrier/glen', wikiTitle: 'Glen of Imaal Terrier',
    description: '아일랜드 출신의 다리 짧은 테리어! 오소리 사냥에 쓰였어요. 용감하고 차분한 희귀 견종이랍니다. 🍀',
  },
  {
    korean: '아이리시 테리어', english: 'Irish Terrier',
    apiPath: 'terrier/irish', wikiTitle: 'Irish Terrier',
    description: '아일랜드 출신의 빨간 테리어! 용감하고 충성스러워요. 활발하고 다정한 견종이랍니다. 🔥',
  },
  {
    korean: '케리 블루 테리어', english: 'Kerry Blue Terrier',
    apiPath: 'terrier/kerry', wikiTitle: 'Kerry Blue Terrier',
    description: '아일랜드 국견! 파란빛 회색 털이 특징이에요. 다재다능하고 충성스러운 견종이랍니다. 💙',
  },
  {
    korean: '소프트코티드 휘튼 테리어', english: 'Soft-Coated Wheaten Terrier',
    apiPath: 'terrier/wheaten', wikiTitle: 'Soft-Coated Wheaten Terrier',
    description: '아일랜드 출신의 밀색 테리어! 부드러운 털이 특징이에요. 명랑하고 다정한 견종이랍니다. 🌾',
  },
  {
    korean: '베들링턴 테리어', english: 'Bedlington Terrier',
    apiPath: 'terrier/bedlington', wikiTitle: 'Bedlington Terrier',
    description: '양처럼 생긴 영국 테리어! 우아하고 용감해요. 다정하고 활발한 견종이랍니다. 🐑',
  },
  {
    korean: '에어데일 테리어', english: 'Airedale Terrier',
    apiPath: 'airedale', wikiTitle: 'Airedale Terrier',
    description: '테리어의 왕! 가장 큰 테리어예요. 용감하고 지능이 높은 견종이랍니다. 👑',
  },
  {
    korean: '잉글리시 코커 스패니얼', english: 'English Cocker Spaniel',
    apiPath: 'spaniel/cocker', wikiTitle: 'English Cocker Spaniel',
    description: '영국 출신의 사냥 스패니얼! 명랑하고 활발해요. 다정하고 충성스러운 견종이랍니다. 🦆',
  },
  {
    korean: '아메리칸 코커 스패니얼', english: 'American Cocker Spaniel',
    apiPath: 'spaniel/cocker', wikiTitle: 'American Cocker Spaniel',
    description: '미국에서 개량된 코커 스패니얼! 귀엽고 명랑해요. 가족을 사랑하는 견종이랍니다. 🎀',
  },
  {
    korean: '잉글리시 스프링어 스패니얼', english: 'English Springer Spaniel',
    apiPath: 'spaniel/springer', wikiTitle: 'English Springer Spaniel',
    description: '영국 출신의 활발한 스패니얼! 에너지가 넘쳐요. 사냥과 가족견으로 훌륭한 견종이랍니다. 🌱',
  },
  {
    korean: '웰시 스프링어 스패니얼', english: 'Welsh Springer Spaniel',
    apiPath: 'spaniel/welsh', wikiTitle: 'Welsh Springer Spaniel',
    description: '웨일스 출신의 붉은 스패니얼! 충성스럽고 다정해요. 에너지 넘치는 사냥개랍니다. 🏴󠁧󠁢󠁷󠁬󠁳󠁿',
  },
  {
    korean: '필드 스패니얼', english: 'Field Spaniel',
    apiPath: 'spaniel/field', wikiTitle: 'Field Spaniel',
    description: '영국 들판의 검은 스패니얼! 차분하고 온순해요. 조용하고 다정한 견종이랍니다. 🌾',
  },
  {
    korean: '서섹스 스패니얼', english: 'Sussex Spaniel',
    apiPath: 'spaniel/sussex', wikiTitle: 'Sussex Spaniel',
    description: '영국 서섹스 출신의 황금빛 스패니얼! 느리지만 끈기 있어요. 차분하고 다정한 희귀 견종이랍니다. 🍂',
  },
  {
    korean: '클럼버 스패니얼', english: 'Clumber Spaniel',
    apiPath: 'spaniel/clumber', wikiTitle: 'Clumber Spaniel',
    description: '가장 큰 스패니얼! 영국 귀족의 사냥개였어요. 온순하고 느긋한 견종이랍니다. 👑',
  },
  {
    korean: '보이킨 스패니얼', english: 'Boykin Spaniel',
    apiPath: 'spaniel/boykin', wikiTitle: 'Boykin Spaniel',
    description: '사우스캐롤라이나 출신의 갈색 스패니얼! 칠면조 사냥에 뛰어나요. 다정하고 열정적인 견종이랍니다. 🦃',
  },
  {
    korean: '아메리칸 워터 스패니얼', english: 'American Water Spaniel',
    apiPath: 'spaniel/water', wikiTitle: 'American Water Spaniel',
    description: '위스콘신 출신의 워터 스패니얼! 물과 육지 모두 능숙해요. 다재다능한 사냥개랍니다. 🦆',
  },
  {
    korean: '아일랜드 워터 스패니얼', english: 'Irish Water Spaniel',
    apiPath: 'spaniel/irish', wikiTitle: 'Irish Water Spaniel',
    description: '가장 큰 스패니얼! 곱슬털과 쥐꼬리가 특징이에요. 물 사냥에 뛰어난 견종이랍니다. 💦',
  },
  {
    korean: '브리타니 스패니얼', english: 'Brittany Spaniel',
    apiPath: 'spaniel/brittany', wikiTitle: 'Brittany (dog)',
    description: '프랑스 출신의 활발한 포인팅독! 에너지가 넘쳐요. 사냥과 가족견으로 훌륭한 견종이랍니다. 🎯',
  },
  {
    korean: '잉글리시 세터', english: 'English Setter',
    apiPath: 'setter/english', wikiTitle: 'English Setter',
    description: '영국 출신의 우아한 세터! 깃털 같은 털이 아름다워요. 온순하고 다정한 사냥개랍니다. 🪶',
  },
  {
    korean: '아이리시 세터', english: 'Irish Setter',
    apiPath: 'setter/irish', wikiTitle: 'Irish Setter',
    description: '빨간 털의 아일랜드 세터! 활발하고 장난기 많아요. 아름답고 에너지 넘치는 견종이랍니다. 🔥',
  },
  {
    korean: '고든 세터', english: 'Gordon Setter',
    apiPath: 'setter/gordon', wikiTitle: 'Gordon Setter',
    description: '스코틀랜드 출신의 검은 세터! 가장 크고 강인해요. 충성스럽고 지능이 높은 견종이랍니다. 🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  },
  {
    korean: '잉글리시 포인터', english: 'English Pointer',
    apiPath: 'pointer', wikiTitle: 'Pointer (dog)',
    description: '영국 출신의 우아한 포인터! 사냥감을 가리켜요. 날렵하고 에너지 넘치는 견종이랍니다. 👉',
  },
  {
    korean: '저먼 쇼트헤어드 포인터', english: 'German Shorthaired Pointer',
    apiPath: 'pointer/german', wikiTitle: 'German Shorthaired Pointer',
    description: '독일 출신의 만능 사냥개! 물과 육지 모두 뛰어나요. 지능이 높고 활발한 견종이랍니다. 🏃',
  },
  {
    korean: '저먼 와이어헤어드 포인터', english: 'German Wirehaired Pointer',
    apiPath: 'pointer/germanwire', wikiTitle: 'German Wirehaired Pointer',
    description: '거친 털의 독일 포인터! 악천후에도 강해요. 충성스럽고 다목적 사냥개랍니다. 🌧️',
  },
  {
    korean: '와이마라너', english: 'Weimaraner',
    apiPath: 'weimaraner', wikiTitle: 'Weimaraner',
    description: '회색 유령이라 불리는 독일 사냥개! 우아하고 지능이 높아요. 활발하고 충성스러운 견종이랍니다. 👻',
  },
  {
    korean: '비즐라', english: 'Vizsla',
    apiPath: 'vizsla', wikiTitle: 'Vizsla',
    description: '헝가리의 황금빛 사냥개! 애정이 넘쳐요. 활발하고 다정한 견종이랍니다. 🇭🇺',
  },
  {
    korean: '브라코 이탈리아노', english: 'Bracco Italiano',
    apiPath: 'bracco', wikiTitle: 'Bracco Italiano',
    description: '이탈리아 최초의 포인터! 온순하고 지능이 높아요. 우아하고 다정한 사냥개랍니다. 🇮🇹',
  },
  {
    korean: '스피노네 이탈리아노', english: 'Spinone Italiano',
    apiPath: 'spinone', wikiTitle: 'Spinone Italiano',
    description: '이탈리아의 거친 털 포인터! 온순하고 차분해요. 다정하고 충성스러운 견종이랍니다. 🧔',
  },
  {
    korean: '와이어헤어드 포인팅 그리펀', english: 'Wirehaired Pointing Griffon',
    apiPath: 'griffon/wirehaired', wikiTitle: 'Wirehaired Pointing Griffon',
    description: '네덜란드 출신의 거친 털 사냥개! 다재다능해요. 충성스럽고 지능이 높은 견종이랍니다. 🦅',
  },
  {
    korean: '푸들', english: 'Poodle',
    apiPath: 'poodle/standard', wikiTitle: 'Poodle',
    description: '프랑스 국견! 스탠다드, 미니어처, 토이가 있어요. 지능이 높고 우아한 견종이랍니다. 🎀',
  },
  {
    korean: '미니어처 푸들', english: 'Miniature Poodle',
    apiPath: 'poodle/miniature', wikiTitle: 'Poodle',
    description: '중형 푸들! 지능이 높고 활발해요. 우아하고 다정한 견종이랍니다. 🎩',
  },
  {
    korean: '토이 푸들', english: 'Toy Poodle',
    apiPath: 'poodle/toy', wikiTitle: 'Poodle',
    description: '소형 푸들! 영리하고 명랑해요. 귀엽고 다정한 반려견이랍니다. 🐩',
  },
  {
    korean: '비숑 프리제', english: 'Bichon Frise',
    apiPath: 'bichon/frise', wikiTitle: 'Bichon Frise',
    description: '프랑스 출신의 솜뭉치 같은 견종! 항상 행복해 보여요. 명랑하고 다정한 소형견이랍니다. ☁️',
  },
  {
    korean: '하바니즈', english: 'Havanese',
    apiPath: 'havanese', wikiTitle: 'Havanese',
    description: '쿠바 출신의 실크 같은 털 견종! 애정이 넘쳐요. 명랑하고 다정한 소형견이랍니다. 🇨🇺',
  },
  {
    korean: '말티즈', english: 'Maltese',
    apiPath: 'maltese', wikiTitle: 'Maltese (dog)',
    description: '몰타 출신의 순백색 소형견! 고대부터 귀족이 사랑했어요. 다정하고 우아한 견종이랍니다. 👑',
  },
  {
    korean: '볼로네즈', english: 'Bolognese',
    apiPath: 'bolognese', wikiTitle: 'Bolognese (dog)',
    description: '이탈리아 볼로냐의 흰 소형견! 귀족의 애완견이었어요. 온순하고 헌신적인 견종이랍니다. 🇮🇹',
  },
  {
    korean: '코튼 드 툴레아', english: 'Coton de Tulear',
    apiPath: 'coton', wikiTitle: 'Coton de Tulear',
    description: '마다가스카르의 솜 같은 견종! 왕실이 사랑했어요. 명랑하고 다정한 희귀 견종이랍니다. 🏝️',
  },
  {
    korean: '로첸', english: 'Lowchen',
    apiPath: 'lowchen', wikiTitle: 'Lowchen',
    description: '작은 사자개! 유럽 귀족의 애완견이었어요. 명랑하고 애정 넘치는 희귀 견종이랍니다. 🦁',
  },
  {
    korean: '치와와', english: 'Chihuahua',
    apiPath: 'chihuahua', wikiTitle: 'Chihuahua (dog)',
    description: '세계에서 가장 작은 견종! 멕시코 출신이에요. 용감하고 충성스러운 초소형견이랍니다. 🌮',
  },
  {
    korean: '요크셔 테리어', english: 'Yorkshire Terrier',
    apiPath: 'terrier/yorkshire', wikiTitle: 'Yorkshire Terrier',
    description: '영국 요크셔 출신의 작은 테리어! 긴 실크 같은 털이 아름다워요. 용감하고 활발한 소형견이랍니다. 🎀',
  },
  {
    korean: '포메라니안', english: 'Pomeranian',
    apiPath: 'pomeranian', wikiTitle: 'Pomeranian',
    description: '폭신한 털을 가진 작은 스피츠! 여우 같은 얼굴이 귀여워요. 명랑하고 활발한 소형견이랍니다. 🦊',
  },
  {
    korean: '시바 이누', english: 'Shiba Inu',
    apiPath: 'shibainu', wikiTitle: 'Shiba Inu',
    description: '일본 소형 스피츠! 여우 같은 외모예요. 독립적이고 충성스러운 견종이랍니다. 🦊',
  },
  {
    korean: '보스턴 테리어', english: 'Boston Terrier',
    apiPath: 'terrier/boston', wikiTitle: 'Boston Terrier',
    description: '미국 보스턴 출신의 턱시도를 입은 견종! 젠틀맨 같아요. 다정하고 명랑한 소형견이랍니다. 🎩',
  },
  {
    korean: '미니어처 슈나우저', english: 'Miniature Schnauzer',
    apiPath: 'schnauzer/miniature', wikiTitle: 'Miniature Schnauzer',
    description: '독일 출신의 턱수염 난 소형견! 지능이 높고 활발해요. 경비견 본능이 강한 견종이랍니다. 🧔',
  },
  {
    korean: '카발리에 킹 찰스 스패니얼', english: 'Cavalier King Charles Spaniel',
    apiPath: 'spaniel/cavalier', wikiTitle: 'Cavalier King Charles Spaniel',
    description: '영국 왕실이 사랑한 스패니얼! 온순하고 다정해요. 무릎 위의 귀족 견종이랍니다. 👑',
  },
  {
    korean: '시츄', english: 'Shih Tzu',
    apiPath: 'shihtzu', wikiTitle: 'Shih Tzu',
    description: '중국 황실의 애완견! 긴 털이 우아해요. 다정하고 명랑한 소형견이랍니다. 👑',
  },
  {
    korean: '미니어처 핀셔', english: 'Miniature Pinscher',
    apiPath: 'pinscher/miniature', wikiTitle: 'Miniature Pinscher',
    description: '작은 도베르만 같은 견종! 자신감 넘쳐요. 활발하고 용감한 소형견이랍니다. 🐎',
  },
  {
    korean: '파피용', english: 'Papillon',
    apiPath: 'papillon', wikiTitle: 'Papillon',
    description: '나비 귀를 가진 견종! 우아하고 지능이 높아요. 명랑하고 사교적인 소형견이랍니다. 🦋',
  },
  {
    korean: '퍼그', english: 'Pug',
    apiPath: 'pug', wikiTitle: 'Pug',
    description: '주름진 얼굴의 중국 견종! 짧은 주둥이가 특징이에요. 장난기 많고 다정한 소형견이랍니다. 😊',
  },
  {
    korean: '잭 러셀 테리어', english: 'Jack Russell Terrier',
    apiPath: 'terrier/jackrussell', wikiTitle: 'Jack Russell Terrier',
    description: '영국 출신의 활발한 사냥 테리어! 에너지가 넘쳐요. 지능이 높고 용감한 소형견이랍니다. ⚡',
  },
  {
    korean: '샤페이', english: 'Shar Pei',
    apiPath: 'sharpei', wikiTitle: 'Shar Pei',
    description: '중국 출신의 주름진 피부 견종! 독특한 외모예요. 충성스럽고 독립적인 견종이랍니다. 🥟',
  },
  {
    korean: '차우차우', english: 'Chow Chow',
    apiPath: 'chow', wikiTitle: 'Chow Chow',
    description: '중국 출신의 사자 같은 견종! 파란 혀가 특징이에요. 독립적이고 위엄 있는 견종이랍니다. 👅',
  },
  {
    korean: '래브라두들', english: 'Labradoodle',
    apiPath: 'labradoodle', wikiTitle: 'Labradoodle',
    description: '래브라도와 푸들의 믹스! 저알레르기성 털을 가졌어요. 다정하고 지능이 높은 견종이랍니다. 🐩',
  },
  {
    korean: '골든두들', english: 'Goldendoodle',
    apiPath: 'goldendoodle', wikiTitle: 'Goldendoodle',
    description: '골든 리트리버와 푸들의 믹스! 곱슬곱슬한 털이 귀여워요. 친근하고 사교적인 견종이랍니다. 🎀',
  },
  {
    korean: '코카푸', english: 'Cockapoo',
    apiPath: 'cockapoo', wikiTitle: 'Cockapoo',
    description: '코커 스패니얼과 푸들의 믹스! 애정이 넘쳐요. 명랑하고 다정한 견종이랍니다. 💕',
  },
  {
    korean: '말티푸', english: 'Maltipoo',
    apiPath: 'maltipoo', wikiTitle: 'Maltipoo',
    description: '말티즈와 푸들의 믹스! 작고 귀여워요. 애정 넘치고 장난기 많은 소형견이랍니다. ☁️',
  },
  {
    korean: '슈나우저 푸들 믹스', english: 'Schnoodle',
    apiPath: 'schnoodle', wikiTitle: 'Schnoodle',
    description: '슈나우저와 푸들의 믹스! 지능이 매우 높아요. 활발하고 충성스러운 견종이랍니다. 🧠',
  },
  {
    korean: '퍼그들', english: 'Puggle',
    apiPath: 'puggle', wikiTitle: 'Puggle',
    description: '퍼그와 비글의 믹스! 사냥개 본능과 애교를 모두 가졌어요. 명랑하고 호기심 많은 견종이랍니다. 🐾',
  },
  {
    korean: '치와푸', english: 'Chipoo',
    apiPath: 'chipoo', wikiTitle: 'Chipoo',
    description: '치와와와 푸들의 믹스! 초소형견이에요. 활발하고 애정 넘치는 견종이랍니다. 💖',
  },
  {
    korean: '요키푸', english: 'Yorkipoo',
    apiPath: 'yorkipoo', wikiTitle: 'Yorkipoo',
    description: '요크셔 테리어와 푸들의 믹스! 저알레르기성이에요. 명랑하고 애교 많은 소형견이랍니다. 🎭',
  },
  {
    korean: '포메푸', english: 'Pomapoo',
    apiPath: 'pomapoo', wikiTitle: 'Pomapoo',
    description: '포메라니안과 푸들의 믹스! 폭신한 털이 사랑스러워요. 활발하고 다정한 초소형견이랍니다. 🌟',
  },
];
