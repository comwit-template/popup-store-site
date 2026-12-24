# 사진 기록

사진은 모두 Codex 내장 이미지 생성으로 만들었습니다. 사람, 가게, 물건은 실제로 없습니다.

- 포스터 물건 세 장(`fri`, `sat`, `sun`)을 먼저 만들고, 나머지는 그 사진을 붙여 빛의 방향과 벽돌색을 맞췄습니다. 새 사진을 더할 때도 세 장을 붙이고 아래 글을 본떠 쓰면 이어집니다.
- 색은 벽돌색(#A9412C 안팎), 흰색, 검은색 셋뿐이고 빛은 왼쪽 위에서 오는 센 빛 하나입니다.
- 포스터 물건은 단색 배경에서 찍은 다음 배경을 투명하게 바꿨습니다. 바닥의 그림자는 반투명하게 남겼습니다.
- 들어갈 자리의 비율로 만들었습니다. 포스터 물건은 세로, 브랜드는 1:1, 공간과 안내는 3:2, 휴대폰의 가게 앞은 4:5입니다.
- `node scripts/photos.mjs <사진 폴더>`가 본 사진(긴 변 1440)과 작은 사진(`-s`, 긴 변 720)을 만들고, `content.ts`에 적을 크기를 알려 줍니다.
- 공유 이미지는 `docs/brand/og.html`, 아이콘은 `docs/brand/icon.html`을 찍은 것입니다.
- 만든 뒤에는 손과 얼굴, 물건 모양, 글자가 없는지 열어서 확인합니다.

## fri

첫날 포스터

> Portrait 2:3. One single object, complete and uncropped, centred, filling about 86% of the frame height, seen almost straight on from very slightly above so that it stands upright and has a strong readable silhouette. Perfectly flat, even, seamless single-colour background without gradient, without horizon line, so the object can be cut out cleanly; only a small tight contact shadow at its foot. Background: flat matte brick red (#A9412C). The object: a tall modern hand-thrown WHITE porcelain pitcher with a long narrow neck, a sharp pouring lip and one generous looping handle on the right, satin glaze, very slight irregularity of the hand. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people.

## sat

둘째 날 포스터

> Portrait 2:3. One single object, complete and uncropped, centred, filling about 86% of the frame height, seen almost straight on from very slightly above so that it stands upright and has a strong readable silhouette. Perfectly flat, even, seamless single-colour background without gradient, without horizon line, so the object can be cut out cleanly; only a small tight contact shadow at its foot. Background: flat pure white (#FFFFFF). The object: ONE single tall BLACK leather Chelsea boot standing upright, side view with the toe pointing left, sleek rounded toe, stacked black heel, black elastic, a fabric pull loop at the top, polished leather with one clean highlight. Only one boot, not a pair. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people.

## sun

셋째 날 포스터

> Portrait 2:3. One single object, complete and uncropped, centred, filling about 86% of the frame height, seen almost straight on from very slightly above so that it stands upright and has a strong readable silhouette. Perfectly flat, even, seamless single-colour background without gradient, without horizon line, so the object can be cut out cleanly; only a small tight contact shadow at its foot. Background: flat pure white (#FFFFFF). The object: a tall table lamp in matte BRICK RED (#A9412C) powder-coated steel, wide half-dome shade on a slim straight stem and a thick round foot, everything the same brick red, switched off, no cable visible. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people.

## pour

Ordinary Pour

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: brick red. Three WHITE porcelain cups stacked slightly crooked on top of each other next to a low white porcelain creamer. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## salt

Salt & Later

> Edit the attached picture: keep exactly the same black pepper mill, black lidded cellar and little pile of coarse salt, same size, same positions, same light and shadow direction, but change the whole brick red set into a flat seamless pure WHITE set (#FFFFFF) with a clean grey shadow. The white salt must still be visible as fine grey-edged crystals. Square 1:1. No other change, no text.

## slice

Third Slice

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: black. A tall square loaf of WHITE milk bread with a thin dark crust, one thick slice cut and leaning against it, soft crumb texture. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## walk

Walk Late

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: white. A pair of BLACK leather loafers, one standing on its sole, the other balanced upright on its toe behind it, soles black. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## brim

Low Brim

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: brick red. One WHITE heavy cotton six-panel cap floating slightly tilted, brim to the lower left, clean stitching, no embroidery. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## pocket

Side Errand

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: black. One BRICK RED waxed canvas shoulder pouch with a flap, hanging straight down from its taut strap that leaves the frame at the top. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## watt

Nine Watt

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: black. Two small dome table lamps in matte BRICK RED steel, one large and one small, standing close together, the small one switched on and throwing a warm white pool of light on the ground. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## wick

Long Wick

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: brick red. Three thick BLACK pillar candles of different heights in a tight group, the tallest one just blown out with one thin line of white smoke rising. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## nap

Nap Dept.

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: white. A thick BRICK RED wool blanket folded into a neat tall stack with a short fringe, one corner falling loose. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## press

Blank Press

> Square 1:1. Object large, about 70% of the frame, with calm empty space around it. Seamless paper set in one flat colour, horizon invisible. Set: white. Three large blank sheets of heavy poster paper, one brick red, one white, one black, loosely rolled into tubes and standing upright close together like a small group, curled paper edges. The sheets are completely blank. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## front

오시는 길

> Landscape 3:2 photograph, architectural, medium format, natural overcast daylight, quiet and real, straight verticals. A small raw ground-floor shop in Seoul rented for a three-day pop-up: white painted brick walls, polished concrete floor, black steel window frames, one long white table. Only white, black, concrete grey and matte brick red (#A9412C) appear. No readable text, no letters, no logo. Outside view straight on from across a narrow street: the shop front with a wide black-framed window completely covered by three tall blank paper sheets pasted edge to edge, from left to right brick red, white and black, the paper slightly wrinkled from the paste, the glass door on the right standing open. Nobody. The sheets are completely blank. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## table

공간

> Landscape 3:2 photograph, architectural, medium format, natural overcast daylight, quiet and real, straight verticals. A small raw ground-floor shop in Seoul rented for a three-day pop-up: white painted brick walls, polished concrete floor, black steel window frames, one long white table. Only white, black, concrete grey and matte brick red (#A9412C) appear. No readable text, no letters, no logo. Inside: one very long white table runs away from us in the middle of the room, on it with lots of space between them a white porcelain pitcher, a tall black pepper mill, a brick red dome table lamp, white cups and a black boot. Daylight from the big front window. Nobody. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## door

공간

> Landscape 3:2 photograph, architectural, medium format, natural overcast daylight, quiet and real, straight verticals. A small raw ground-floor shop in Seoul rented for a three-day pop-up: white painted brick walls, polished concrete floor, black steel window frames, one long white table. Only white, black, concrete grey and matte brick red (#A9412C) appear. No readable text, no letters, no logo. Inside, by the entrance: a young Korean woman (fictional adult, black hair tied back, plain black T-shirt) seen from the side at a small white counter hands a small blank brick-red paper ticket to a visitor whose arm in a white shirt reaches in from the right. Hands anatomically correct. The ticket is blank. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## peel

공간

> Landscape 3:2 photograph, architectural, medium format, natural overcast daylight, quiet and real, straight verticals. A small raw ground-floor shop in Seoul rented for a three-day pop-up: white painted brick walls, polished concrete floor, black steel window frames, one long white table. Only white, black, concrete grey and matte brick red (#A9412C) appear. No readable text, no letters, no logo. Evening of the last day, seen from the street: a man in a black coat, from behind, on a small black step ladder, peels the tall brick red paper sheet off the shop window; it folds down in one big curl and the lit empty white room appears behind the glass; the white and black sheets are already rolled up on the ground. Quiet, a little melancholic. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## bags

알아둘 것

> Landscape 3:2. Three plain paper shopping bags with flat black handles stand in one tight row, edges touching: brick red, white and black, straight on, on a seamless white set. The bags are completely blank. Premium still-life campaign photograph for a design pop-up store, shot on medium format, razor sharp, real materials with visible texture, one hard key light from the upper left, crisp defined shadow falling to the lower right, calm and expensive, like a gallery poster. The WHOLE picture uses only three colours: matte brick red (#A9412C), pure white and deep black. No other colour, no wood, no plants, no gold. No text, no letters, no logo, no label, no people. Match the attached pictures exactly in light direction, shadow hardness, contrast and in the hue of the brick red.

## front-tall

오시는 길(휴대폰)

> Portrait 4:5 version of the attached photograph for phone screens: the same white painted brick shop front, the same three blank paper sheets pasted edge to edge on the black-framed window (brick red, white, black from left to right), the same open black glass door at the right with the white table inside, same daylight and same colours. The camera stands closer and the frame is taller: the sheets are taller and fill about 65% of the picture height, some white brick wall above, pavement below. Straight verticals. All three sheets and the open door completely visible. Nobody, no text, no letters.
