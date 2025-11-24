'use client'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { redirect, useRouter } from 'next/navigation'
import Noti from './noti';
import { useState } from 'react'




export default function MenuTop() {

    const router = useRouter()
    function ChuyenTrang() {
        router.push('https://marsamc.com.vn/')
        // redirect('https://marsamc.com.vn/')
    }

    const [tatBat, setTatBat] = useState()

    const batLienHe = () => {
        setTatBat(pre => !pre)
        // alert('ALO')
    }

    return (
        <div className='shadow-lg w-[100%] h-[50px] flex justify-between items-center pl-20 pr-20 '>

            <Link href="http://localhost:3000/">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0qCreqkTZL0F0bF9kZctFE1XVFocO__70kw&s" alt="picmenu1" width="46" height="46"></img>
            </Link>

            <ul className="flex w-[70%] justify-between text-black text-base font-bold">
                <Link href="http://localhost:3000/"><li className='hover:text-yellow-500 cursor-pointer'>TRANG CHỦ</li> </Link>
                <li className='dropdown'><Link href="http://localhost:3000/lvhd"><span className='hover:text-yellow-500 cursor-pointer'>LĨNH VỰC HOẠT ĐỘNG</span></Link>
                    <div className="dropdown-content">
                        <Link href="http://localhost:3000/lvhd/mbn"><div className='hover:text-yellow-500 cursor-pointer'>MUA BÁN NỢ</div></Link>
                        <div className='mt-[10] mb-[10] hover:text-yellow-500 cursor-pointer'>THU HỒI NỢ</div>
                        <div className='hover:text-yellow-500 cursor-pointer'>QUẢN LÝ VÀ KHAI THÁC TÀI SẢN</div>
                    </div>
                </li>
                <li className='hover:text-yellow-500 cursor-pointer'>
                    TÀI SẢN RAO BÁN
                </li>
                <li className='hover:text-yellow-500 cursor-pointer'>TIN TỨC</li>
                <li className='hover:text-yellow-500 cursor-pointer'>TUYỂN DỤNG</li>
                <button onClick={batLienHe}>
                    <li className='hover:text-yellow-500 cursor-pointer'>LIÊN HỆ</li>
                </button>
            </ul>
            <div className='relative border rounded-md h-[35] w-[180] border-yellow-500'>
                <input className=" h-[32] w-[150] focus:outline-0 px-2 " type="text" id="search" name="search"></input>
                <button onClick={ChuyenTrang}><FontAwesomeIcon icon={faMagnifyingGlass} className='text-yellow-500 absolute top-[50%] right-2 translate-y-[-50%] cursor-pointer' /></button>
            </div>

            {tatBat &&
                <div className='absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2'>
                    <Noti />
                </div>
            }
        </div>
    )
}



















