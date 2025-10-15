import React,{useState} from 'react'


const Drawer = () => {
    const[isOpenVechicle,setIsOpenVehicle]=useState(false)
    const[isOpenTool,setIsOpenTool]=useState(false)
    const[isOpenInspec,setIsOpenInspec]=useState(false)
    const[isOpenIssue,setIsOpenIssue]=useState(false)
    const[isOpenRem,setIsOpenRem]=useState(false)
  return (
<div className="w-[240px] h-[100vh] bg-[#1e3a2e] text-[#ffffff] flex flex-col fixed left-0 top-0">
<div className='flex flex-col border-b border-[rgba(255,255,255,0.1)]'>
<div className='flex items-center gap-[10px] mb-[16px] ml-4 mt-8'>
<svg _ngcontent-ng-c1505972="" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='w-[32px] h-[32px] text-[#10b981]'><path _ngcontent-ng-c1505972="" d="M19 17H5C3.89543 17 3 16.1046 3 15V9C3 7.89543 3.89543 7 5 7H19C20.1046 7 21 7.89543 21 9V15C21 16.1046 20.1046 17 19 17Z" stroke="currentColor" stroke-width="2"></path><circle _ngcontent-ng-c1505972="" cx="7" cy="12" r="2" fill="currentColor"></circle><circle _ngcontent-ng-c1505972="" cx="17" cy="12" r="2" fill="currentColor"></circle></svg>
<span className='text-xl font-semibold text-[#ffffff]'>Fleetio</span>
</div>
<div className='flex item-center justify-between py-6   cursor-pointer ml-4'>
<div className='rounded-full h-[30px] w-[50px] bg-[#10b981] flex text-sm font-semibold text-[#ffffff] justify-center items-center '>M</div>
<div className='flex flex-col w-[208px] h-[60px] justify-start items-center'>
<div className='text-[11px] text-[rgba(255,255,255,0.6)] uppercase mb-[2px] '>
TEST
</div>
<div className='text-sm overflow-hidden text-ellipsis text-[#ffffff]'>
Madhulika Edara
</div>
</div>
<button className='p-[4px] flex items-center justify-center text-[rgba(255,255,255,0.6)] cursor-pointer'>
<svg _ngcontent-ng-c1505972="" width="16" height="16" viewBox="0 0 16 16" fill="none"><path _ngcontent-ng-c1505972="" d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
</button>
</div>
</div>
<nav className=' h-[682px] pt-[8px] grow-1 shrink-1 basis-0'>
<ul className='h-[412px] list-none'>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative' >
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>🚀</span>
<span className='flex-1 text-sm'>Get Started</span>
<span className='bg-[#10b981] text-[#ffffff] text-sm text-semibold py-[2px] px-[6px] rounded-full min-w-[10px] text-center'>6</span>
</div>
</li>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] bg-[#10b981] font-medium text-[#ffffff] cursor-pointer relative'>
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>📊</span>
<span className='flex-1 text-sm'>Dashboard</span>
</div>
</li>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative' >
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>🚗</span>
<span className='flex-1 text-sm'>Vehicles</span>
<span onMouseEnter={()=>setIsOpenVehicle(true)} onMouseLeave={()=>setIsOpenVehicle(false)} className='flex items-center justify-center text-[rgba(255,255,255,0.6)]'>
<svg _ngcontent-ng-c1505972="" width="12" height="12" viewBox="0 0 12 12" fill="none"><path _ngcontent-ng-c1505972="" d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
</span>
</div>
{isOpenVechicle && (
<ul className='list-none p-0 m-0 bg-[rgba(30,58,46,0.2)] '>
<li className='m-0'>
<a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Vehicle List</a>
</li>
<li className='m-0'>
  <a className='block py-[10px] pr-[16px] pl-[48px]  text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Vehicle Assignment</a>

</li>
<li className='m-0'>
  <a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Meter History</a>

</li>
<li className='m-0'>
  <a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Expense History</a>

</li>
<li className='m-0'>
  <a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Replacement Analysis</a>

</li>
</ul>
)}
</li>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative'>
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>🔧</span>
<span className='flex-1 text-sm'>Tools</span>
<span className='bg-[#10b981] text-[#ffffff] text-sm text-semibold py-[2px] px-[6px] rounded-[10px] min-w-[10px] text-center'>117</span>
<span onMouseEnter={()=>setIsOpenTool(true)} onMouseLeave={()=>setIsOpenTool(false)} className='flex items-center justify-center text-[rgba(255,255,255,0.6)]'>
  <svg _ngcontent-ng-c1505972="" width="12" height="12" viewBox="0 0 12 12" fill="none"><path _ngcontent-ng-c1505972="" d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
</span>
</div>
{isOpenTool && <ul className='list-none p-0 m-0 bg-[rgba(30,58,46,0.2)]'>
<li className='m-0'>
<a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Tool list</a>
</li>
<li className='m-0'>
<a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Service Enteries</a>
</li>
</ul>}
</li>
<li
  className="mb-[2px]"
  onMouseEnter={() => setIsOpenInspec(true)}
  onMouseLeave={() => setIsOpenInspec(false)}
>
  <div className="flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer">
    <span className="h-[20px] w-[20px] flex items-center justify-center text-base shrink-0">📋</span>
    <span className="flex-1 text-sm">Inspections</span>
    <span className="flex items-center justify-center text-[rgba(255,255,255,0.6)]">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  </div>

  {isOpenInspec && (
    <ul className="list-none p-0 m-0 bg-[rgba(30,58,46,0.2)]">
      <li className="m-0">
        <a href="/inspections/history" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Inspection History
        </a>
      </li>
      <li className="m-0">
        <a href="/inspections/failures" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Item Failures
        </a>
      </li>
      <li className="m-0">
        <a href="/inspections/schedules" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Schedules
        </a>
      </li>
      <li className="m-0">
        <a href="/inspections/forms" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Forms
        </a>
      </li>
    </ul>
  )}
</li>
<li
  className="mb-[2px]"
  onMouseEnter={() => setIsOpenIssue(true)}
  onMouseLeave={() => setIsOpenIssue(false)}
>
  <div className="flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer">
    <span className="h-[20px] w-[20px] flex items-center justify-center text-base shrink-0">⚠️</span>
    <span className="flex-1 text-sm">Issues</span>
    <span className="flex items-center justify-center text-[rgba(255,255,255,0.6)]">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
  </div>

  {isOpenIssue && (
    <ul className="list-none p-0 m-0 bg-[rgba(30,58,46,0.2)]">
      <li className="m-0">
        <a href="/inspections/history" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
      Issues
        </a>
      </li>
      <li className="m-0">
        <a href="/inspections/failures" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Faults
        </a>
      </li>
      <li className="m-0">
        <a href="/inspections/schedules" className="block py-[10px] pr-[16px] pl-[48px] text-sm text-[rgba(255,255,255,0.6)] cursor-pointer">
          Recalls
        </a>
      </li>
    </ul>
  )}
</li><li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative'>
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>🔔</span>
<span className='flex-1 text-sm'>Reminders</span>
<span onMouseEnter={()=>setIsOpenRem(true)} onMouseLeave={()=>setIsOpenRem(false)} className='flex items-center justify-center text-[rgba(255,255,255,0.6)]'>
<svg _ngcontent-ng-c1505972="" width="12" height="12" viewBox="0 0 12 12" fill="none"><path _ngcontent-ng-c1505972="" d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path></svg>
</span>
{isOpenRem && <ul className='list-none p-0 m-0 bg-[rgba(30,58,46,0.2)]'>
<li className='m-0'>
<a className='block py-[10px] pr-[16px] pl-[48px] text-[rgba(255,255,255,0.6)] text-sm cursor-pointer'>Service Reminders</a>
</li>
</ul>}
</div>
</li>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative' >
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>⚙️</span>
<span className='flex-1 text-sm'>Settings</span>
</div>
</li>
<li className='mb-[2px]'>
<div className='flex items-center gap-[12px] py-[12px] px-[16px] text-[rgba(255,255,255,0.6)] cursor-pointer relative'>
<span className='h-[20px] w-[20px] flex items-center justify-center text-base shrink-0'>❓</span>
<span className='flex-1 text-sm'>Help & Support</span>
</div>
</li>
</ul>
</nav>
</div>
  )
}

export default Drawer