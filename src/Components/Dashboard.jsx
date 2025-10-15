import React,{useState,useEffect} from 'react'
const Dashboard = () => {
  const[toggle,setToggle]=useState(false)


useEffect(() => {
  const root = document.documentElement
  if (toggle) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}, [toggle])
  return (
    <div className={`h-screen gap-0 ml-[240px] mt-0 w-full`}>
<header className="fixed top-0 left-[240px] right-0 z-50 h-16 px-4 flex items-center justify-between border-b border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-700">
  {/* Search Bar */}
  <div className="flex items-center gap-3 w-full max-w-xl">
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 w-full">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" className="text-gray-400 dark:text-gray-500">
        <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="currentColor" strokeWidth="2" />
        <path d="M19 19L14.65 14.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input
        type="text"
        placeholder="Search Fleetio"
        className="flex-1 bg-transparent h-8 w-8 border-none outline-none text-
        sm text-gray-800 dark:text-gray-200"
      />
      <select className="text-sm text-gray-500 dark:text-gray-400 bg-transparent outline-none">
        <option>All</option>
      </select>
    </div>
  </div>

  {/* Actions */}
  <div className="flex items-center gap-3">
    <button onClick={()=>setToggle(!toggle)} className="px-2.5 py-1 h-8 w-10 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
     <svg _ngcontent-ng-c1505972="" width="20" height="20" viewBox="0 0 20 20" fill="none"><path _ngcontent-ng-c1505972="" d="M10 2V4M10 16V18M4 10H2M6.31412 6.31412L4.8999 4.8999M13.6859 6.31412L15.1001 4.8999M6.31412 13.6859L4.8999 15.1001M13.6859 13.6859L15.1001 15.1001M18 10H16M13 10C13 11.6569 11.6569 13 10 13C8.34315 13 7 11.6569 7 10C7 8.34315 8.34315 7 10 7C11.6569 7 13 8.34315 13 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>
    </button>

    <button className=" h-8 w-16 flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300">
      ⏱️
    </button>
    <button className="h-8 w-16 flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300 relative">
      🔔
      <span className="absolute top-[-4px] right-[-4px] bg-red-500 text-white text-[10px] font-semibold py-[1px] px-[4px] rounded-full min-w-[16px] text-center">
        4
      </span>
    </button>
    <button className="h-8 w-16 flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md text-gray-600 dark:text-gray-300">
      👤
    </button>
  </div>
</header>
<div className='w-[1220px] p-0 box-border'>
<div className='pt-[64px] mt-10 pb-[24px] w-full bg-[#f5f5f5]  dark:bg-[#1a1a1a] min-h-[100vh]'>
<div className='flex justify-between px-[20px] items-center mb-[24px]'>
<h1 className='text-2xl font-semibold text-[#1a1a1a]  dark:text-[#f5f5f5] m-0'>
My Dashboard
</h1>
<div className='flex items-center gap-[12px]'>
<span className='text-sm text-[#666666]'>
1 minute ago
</span>
<button className='py-[8px] px-[16px] rounded-[4px] border-[1px] border-[#d1d5db] bg-[#ffffff] dark:bg-[#2a2a2a] cursor-pointer text-sm text-[#1a1a1a]  dark:text-[#f5f5f5] '>All Groups</button>
<button className='py-[8px] px-[12px] rounded-[4px] border-[1px] border-[#d1d5db] bg-[#ffffff] dark:bg-[#2a2a2a] cursor-pointer text-sm text-[#1a1a1a]  dark:text-[#f5f5f5] '>Compact</button>
<button className='py-[8px] px-[12px] rounded-[4px] border-[1px] border-[#d1d5db] bg-[#ffffff] dark:bg-[#2a2a2a] cursor-pointer text-sm text-[#1a1a1a]  dark:text-[#f5f5f5] '>Manage Widgets</button>
</div>
</div>
<div className='grid grid-cols-1 gap-[20px] mx-[20px]'>
<div className='col-span-1 bg-[#ffffff] dark:bg-[#2a2a2a] rounded-[8px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-hidden'>
<div className='py-[16px] px-[20px] border-[1px] border-solid border-[#e5e5e5]'>
<h3 className='m-0 text-base  text-left font-semibold text-[#1a1a1a]  dark:text-[#f5f5f5]'>
Onboarding Tasks
</h3>
</div>
<div className='p-[20px]'>
<div className='w-[100%] h-[8px] bg-[#e5e7eb] rounded-[4px] overflow-hidden mb-[8px] '>
<div className='h-[100%] w-1/12 bg-[#10b981] '>
</div>
</div>
<p className='text-sm text-[#666666] dark:text-[#cccccc]  mx-0 text-left mt-0 mb-[16px]'>Estimated Time to Complete:10 mins</p>
<ul className='list-none p-0 m-0'>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
  <span className='bg-[#10b981] border-[#10b981] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  <span className='text-[#ffffff] text-sm font-bold'>✓</span>
  </span>
    <span className='text-sm text-[#10b981]'>Navigating fleetio</span>
</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className=' border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Add your first vehicle</span>

</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className='border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Create an inspection form</span>

</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className=' border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Perform an inspection</span>

</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className=' border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Manage inspection failures</span>

</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className=' border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Invite team members</span>

</li>
<li className='flex items-center py-[12px] px-0 border-b-[1px] border-solid border-[#f3f4f6] cursor-pointer'>
    <span className=' border-[#d1d5db] w-[20px] h-[20px] border-[2px] border-solid rounded-[50%] mr-[12px] flex items-center justify-center shrink-0 '>
  </span>
    <span className='text-sm text-[#4b5563]'>Connect an Integration</span>

</li>

</ul>
</div>
</div>
<div className='bg-[#ffffff]  dark:bg-[#2a2a2a] rounded-[8px] w-1/2  shadow-[0_1px_3px_rgba(0,0,0,0.1)] overflow-visible'>
<div className='py-[16px] px-[20px] border-b-[1px] border-solid border-[#e5e5e5]'>
<h3 className='m-0 text-base  text-left font-semibold text-[#1a1a1a]  dark:text-[#f5f5f5]'>
Service Reminders
</h3>
</div>
<div className='p-[20px]'>
<div className='grid grid-cols-2 gap-[24px] '>
<div className='text-center'>
<div className='text-[48px] font-light text-[#f59e0b] mb-[8px]'>
2
</div>
<div className='text-sm text-[#6b7280]'>
Vehicles Overdue
</div>
</div>
<div className='text-center'>
<div className='text-[48px] font-light text-[#f59e0b] mb-[8px]'>
2
</div>
<div className='text-sm text-[#6b7280]'>
Vehicles Overdue
</div>
</div>
</div>
</div>
</div>
</div>

</div>
</div>
    </div>
  )
}

export default Dashboard
