import styled from 'styled-components';

/* Lightweight SVG world map placeholder with continent blobs */
const WorldMap = () => (
  <Wrapper>
    <Title>Sales Mapping by Country</Title>
    <MapContainer>
      <svg viewBox="0 0 900 450" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        {/* Ocean background */}
        <rect width="900" height="450" fill="#EEF2FF" rx="12" />

        {/* North America */}
        <path
          d="M120 80 Q160 60 200 70 Q230 65 250 85 Q270 100 265 130 Q260 160 240 175 Q220 190 200 185 Q175 195 160 210 Q145 225 130 215 Q110 205 100 185 Q85 165 90 140 Q95 115 120 80Z"
          fill="#3B82F6"
          opacity="0.75"
        />

        {/* South America */}
        <path
          d="M210 240 Q240 230 260 245 Q275 260 270 285 Q268 315 255 340 Q240 365 220 370 Q200 372 190 355 Q178 335 182 310 Q184 280 195 258 Q202 245 210 240Z"
          fill="#8B5CF6"
          opacity="0.75"
        />

        {/* Europe */}
        <path
          d="M400 70 Q430 62 455 72 Q470 80 465 100 Q460 118 445 125 Q425 132 408 125 Q392 116 392 98 Q392 80 400 70Z"
          fill="#10B981"
          opacity="0.75"
        />

        {/* Africa */}
        <path
          d="M415 145 Q445 138 465 150 Q480 162 478 190 Q476 220 470 248 Q462 275 448 295 Q432 310 415 308 Q398 306 390 285 Q380 260 382 232 Q384 202 390 175 Q398 155 415 145Z"
          fill="#F59E0B"
          opacity="0.75"
        />

        {/* Asia */}
        <path
          d="M490 60 Q540 48 600 55 Q650 60 690 75 Q720 88 730 110 Q738 132 720 150 Q700 168 670 172 Q640 176 610 168 Q575 158 548 140 Q520 122 505 100 Q492 82 490 60Z"
          fill="#EF4444"
          opacity="0.65"
        />

        {/* China/East Asia highlight */}
        <path
          d="M640 110 Q670 102 700 112 Q720 120 718 140 Q715 158 698 165 Q678 170 658 162 Q638 153 635 134 Q633 118 640 110Z"
          fill="#EC4899"
          opacity="0.8"
        />

        {/* Australia */}
        <path
          d="M680 270 Q720 260 748 272 Q768 282 765 302 Q762 322 745 332 Q726 340 706 336 Q686 330 678 312 Q670 294 680 270Z"
          fill="#06B6D4"
          opacity="0.75"
        />

        {/* Decorative dots for cities */}
        {[
          [190, 140], [230, 270], [440, 100], [450, 200], [670, 135], [710, 300],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="5" fill="#fff" opacity="0.9" />
        ))}
      </svg>
    </MapContainer>
  </Wrapper>
);

export default WorldMap;

const Wrapper = styled.div`
  background: ${({ theme }) => theme.colors.background.card};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: 22px 20px;
  box-shadow: ${({ theme }) => theme.shadows.card};
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.fonts.size.lg};
  font-weight: ${({ theme }) => theme.fonts.weight.bold};
  color: ${({ theme }) => theme.colors.text.primary};
  margin-bottom: 16px;
`;

const MapContainer = styled.div`
  flex: 1;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
