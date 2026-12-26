// Projede kullanılan tüm SVG ikonları burada tutulur
const icons = {
  optionA: (
    <path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2L2 6H4L4 18ZM9 11H15V8H17V18H15V13H9V18H7L7 8H9V11ZM22 18H20V6H22V18ZM15 8H9V6L15 6V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4L6 4V2L18 2V4Z" />
  ),
  optionB: (
    <path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2L2 6H4L4 18ZM16 8H9V11H16V13H9V16H16V18H7L7 6L16 6V8ZM22 18H20V6H22V18ZM18 16H16V13H18V16ZM18 11H16V8H18V11ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4L6 4V2L18 2V4Z" />
  ),
  optionC: (
    <path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2L2 6H4L4 18ZM15 18H9V16H15V18ZM22 18H20V6H22V18ZM9 16H7L7 8H9V16ZM17 16H15V14H17V16ZM17 10H15V8H17V10ZM15 8H9V6L15 6V8ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4L6 4V2L18 2V4Z" />
  ),
  optionD: (
    <path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2L2 6H4L4 18ZM15 8H10V16H15V18H8L8 6L15 6V8ZM22 18H20V6H22V18ZM17 16H15V8H17V16ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4L6 4V2L18 2V4Z" />
  ),
  close: (
    <path d="M18 22H6V20H18V22ZM6 20H4V18H6V20ZM20 20H18V18H20V20ZM4 18H2L2 6H4L4 18ZM22 18H20V6H22V18ZM9 17H7V15H9V17ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM6 6H4V4H6V6ZM20 6H18V4H20V6ZM18 4L6 4V2L18 2V4Z" />
  ),
  selected: (
    <path d="M19 21H5v-2h14v2ZM5 19H3v-4H1v-2h2V9h2v10Zm16-6h2v2h-2v4h-2V9h2v4Zm-11 3H8v-4h2v4Zm6 0h-2v-4h2v4Zm-3-9h6v2H5V7h6V5h2v2Zm-2-2H7V3h4v2Z" />
  ),
  menu: (
    <>
      <path d="M3 5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M3 19H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  history: (
    <path d="M8 20h8v-2h4v2h-2v2H6v-2H4v-2h4v2Zm-4-2H2V6h2v12Zm12 0H8v-2h8v2Zm6 0h-2V6h2v12Zm-8-4h-4v-2h4v2Zm-4-2H8V8h2v4Zm6 0h-2V8h2v4Zm-2-4h-4V6h4v2ZM6 6H4V4h2v2Zm14 0h-2V4h2v2Zm-2-2H6V2h12v2Z" />
  ),
  delete: (
    <path d="M9 2h6v2H9zM3 4h18v2H3zM5 6h2v14H5zM17 6h2v14h-2zM7 20h10v2H7zM9 9h2v8H9zM13 9h2v8h-2z" />
  ),
  random: (
    <>
      <path d="M22 6.99999C19 6.99999 13.5 6.99999 11.5 12.5C9.5 18 5 18 2 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 5C20 5 21.219 6.21895 22 7C21.219 7.78105 20 9 20 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 18C19 18 13.5 18 11.5 12.5C9.5 6.99999 5 7.00001 2 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 20C20 20 21.219 18.781 22 18C21.219 17.219 20 16 20 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  tv: (
    <path d="M11 17v2h2v-2h-2Zm-7-2H2V5h2v10Zm18 0h-2V5h2v10ZM20 5H4V3h16v2Zm-5 14h3v2H6v-2h3v-2H4v-2h16v2h-5v2Z" />
  ),
  heart: (
    <path d="M13 22h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 16H5v-2h2v2Zm12 0h-2v-2h2v2ZM5 14H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 12H1V6h2v6Zm20 0h-2V6h2v6ZM13 8h-2V6h2v2ZM5 6H3V4h2v2Zm6 0H9V4h2v2Zm4 0h-2V4h2v2Zm6 0h-2V4h2v2ZM9 4H5V2h4v2Zm10 0h-4V2h4v2Z" />
  ),
  world: (
    <path d="M12 20h2v-4h2v4h2v2H6v-2h4v-4h2v4Zm-6 0H4v-2h2v2Zm14 0h-2v-2h2v2ZM4 12h2v2H4v4H2V6h2v6Zm18 6h-2v-2h-4v-2h4v-4h-2V8h2V6h2v12Zm-12-2H6v-2h4v2Zm8-4h-4v-2h4v2Zm-4-2h-4V8h4v2Zm4-6h-8v4H8V4H6V2h12v2ZM6 6H4V4h2v2Zm14 0h-2V4h2v2Z" />
  ),
  pizza: (
    <path d="M18 19h-6v-2h6v2ZM4 9h2v2H4v2h2v2H4v2H2V7h2v2Zm8 8h-2v-2h2v2Zm8 0h-2v-2h2v2ZM6 15H8v-2H6v2Zm12 0h-2V9h2v6ZM8 13H6v-2h2v2Zm9-1h-2v-2h2v2Zm-7-1H8V9h2v2Zm2-2h-2V7h2v2Zm8 0h-2V7h2v2Zm-2-2h-6V5h6v2Z" />
  ),
  darkSide: (
    <path d="M2 15h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 13h4v2H4zm0 8h4v-2H4zm16-8h-4v2h4zm0 8h-4v-2h4zM8 11h8v2H8zm0 12h8v-2H8zm2-8h4v4h-4zm1-6V5h2v4zM3 7V5h2v2zm2 2V7h2v2zm14-2V5h2v2zm-2 2V7h2v2zM9 5V3h2v2zM1 5V3h2v2zm16 0V3h2v2zm-6-2V1h2v2zM3 3V1h2v2zm16 0V1h2v2zm-6 2V3h2v2zM5 5V3h2v2zm16 0V3h2v2z" />
  ),
  gameIcon: (
    <path d="M9 11h2v2H9zm4 0h2v2h-2zM7 7h10v2H7zM5 9h2v6H5zm2 6h10v2H7zm10-6h2v6h-2zm-6-4h2v2h-2zM4 2h4v2H4zm0 18h4v2H4zM16 2h4v2h-4zm0 18h4v2h-4zM2 4h2v4H2zm0 12h2v4H2zM20 4h2v4h-2zm0 12h2v4h-2z" />
  ),
  dice: (
    <path d="M0 0h24v2h-24zM0 2h2v2h-2zM22 2h2v2h-2zM0 4h2v2h-2zM4 4h4v2h-4zM16 4h4v2h-4zM22 4h2v2h-2zM0 6h2v2h-2zM4 6h4v2h-4zM16 6h4v2h-4zM22 6h2v2h-2zM0 8h2v2h-2zM22 8h2v2h-2zM0 10h2v2h-2zM10 10h4v2h-4zM22 10h2v2h-2zM0 12h2v2h-2zM10 12h4v2h-4zM22 12h2v2h-2zM0 14h2v2h-2zM22 14h2v2h-2zM0 16h2v2h-2zM4 16h4v2h-4zM16 16h4v2h-4zM22 16h2v2h-2zM0 18h2v2h-2zM4 18h4v2h-4zM16 18h4v2h-4zM22 18h2v2h-2zM0 20h2v2h-2zM22 20h2v2h-2zM0 22h24v2h-24z" />
  ),
  film: (
    <path d="M0 0h24v2h-24zM0 2h2v2h-2zM4 2h2v2h-2zM10 2h4v2h-4zM18 2h2v2h-2zM22 2h2v2h-2zM0 4h2v2h-2zM4 4h2v2h-2zM10 4h4v2h-4zM18 4h2v2h-2zM22 4h2v2h-2zM0 6h24v2h-24zM0 8h2v2h-2zM22 8h2v2h-2zM0 10h2v2h-2zM8 10h4v2h-4zM22 10h2v2h-2zM0 12h2v2h-2zM8 12h8v2h-8zM22 12h2v2h-2zM0 14h2v2h-2zM8 14h8v2h-8zM22 14h2v2h-2zM0 16h2v2h-2zM8 16h4v2h-4zM22 16h2v2h-2zM0 18h2v2h-2zM22 18h2v2h-2zM0 20h24v2h-24z" />
  ),
  tea: (
    <path d="M6 0h2v2h-2zM14 0h2v2h-2zM8 2h2v2h-2zM16 2h2v2h-2zM6 4h2v2h-2zM14 4h2v2h-2zM2 8h18v2h-18zM2 10h2v2h-2zM18 10h6v2h-6zM2 12h2v2h-2zM18 12h2v2h-2zM22 12h2v2h-2zM2 14h2v2h-2zM18 14h2v2h-2zM22 14h2v2h-2zM2 16h2v2h-2zM18 16h6v2h-6zM4 18h2v2h-2zM16 18h2v2h-2zM6 20h10v2h-10zM0 22h22v2h-22z" />
  ),
  plug: (
    <path d="M6 0h4v2h-4zM14 0h4v2h-4zM6 2h4v2h-4zM14 2h4v2h-4zM6 4h4v2h-4zM14 4h4v2h-4zM2 6h20v2h-20zM2 8h2v2h-2zM20 8h2v2h-2zM2 10h2v2h-2zM20 10h2v2h-2zM2 12h2v2h-2zM20 12h2v2h-2zM4 14h2v2h-2zM18 14h2v2h-2zM6 16h12v2h-12zM10 18h4v2h-4zM10 20h4v2h-4zM10 22h4v2h-4z" />
  ),
  basket: (
    <path d="M8 0h8v2h-8zM6 2h2v2h-2zM16 2h2v2h-2zM4 4h2v2h-2zM18 4h2v2h-2zM2 6h2v2h-2zM20 6h2v2h-2zM0 8h24v2h-24zM0 10h2v2h-2zM22 10h2v2h-2zM2 12h2v2h-2zM6 12h2v2h-2zM10 12h4v2h-4zM16 12h2v2h-2zM20 12h2v2h-2zM2 14h2v2h-2zM6 14h2v2h-2zM10 14h4v2h-4zM16 14h2v2h-2zM20 14h2v2h-2zM2 16h2v2h-2zM6 16h2v2h-2zM10 16h4v2h-4zM16 16h2v2h-2zM20 16h2v2h-2zM2 18h2v2h-2zM20 18h2v2h-2zM4 20h16v2h-16z" />
  ),
  key: (
    <path d="M4 2h8v2h-8zM2 4h2v2h-2zM12 4h2v2h-2zM0 6h2v2h-2zM14 6h2v2h-2zM0 8h2v2h-2zM6 8h4v2h-4zM14 8h10v2h-10zM0 10h2v2h-2zM6 10h4v2h-4zM22 10h2v2h-2zM0 12h2v2h-2zM14 12h4v2h-4zM20 12h4v2h-4zM2 14h2v2h-2zM12 14h2v2h-2zM16 14h2v2h-2zM20 14h2v2h-2zM4 16h8v2h-8zM16 16h6v2h-6z" />
  ),
  fire: (
    <path d="M10 0h2v2h-2zM10 2h4v2h-4zM8 4h8v2h-8zM6 6h4v2h-4zM12 6h4v2h-4zM20 6h2v2h-2zM4 8h4v2h-4zM14 8h4v2h-4zM20 8h2v2h-2zM2 10h4v2h-4zM16 10h6v2h-6zM2 12h2v2h-2zM10 12h2v2h-2zM18 12h4v2h-4zM0 14h4v2h-4zM8 14h6v2h-6zM20 14h2v2h-2zM0 16h4v2h-4zM8 16h2v2h-2zM12 16h4v2h-4zM20 16h2v2h-2zM2 18h2v2h-2zM8 18h2v2h-2zM14 18h2v2h-2zM18 18h4v2h-4zM2 20h4v2h-4zM14 20h6v2h-6zM4 22h16v2h-16z" />
  ),
  ufo: (
    <path d="M8 0h8v2h-8zM6 2h2v2h-2zM16 2h2v2h-2zM4 4h2v2h-2zM18 4h2v2h-2zM2 6h20v2h-20zM0 8h2v2h-2zM22 8h2v2h-2zM0 10h2v2h-2zM4 10h4v2h-4zM10 10h4v2h-4zM16 10h4v2h-4zM22 10h2v2h-2zM2 12h20v2h-20zM6 14h2v2h-2zM16 14h2v2h-2zM4 16h2v2h-2zM18 16h2v2h-2zM4 18h2v2h-2zM18 18h2v2h-2zM2 20h2v2h-2zM20 20h2v2h-2z" />
  ),
  back: (
    <>
      <path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z" />
      <path d="M10 15V7H8v8zm2 2V5h-2v12z" />
    </>
  ),
};

export default function Icon({ name, size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ color }}
    >
      <g fill="currentColor">
        {icons[name]}
      </g>
    </svg>
  );
}