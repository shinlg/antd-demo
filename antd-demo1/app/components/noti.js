'use client'

export default function Noti ({tatBat}) {

     return (
        <div className="relative shadow-xl rounded-xl p-10 bg-yellow-500">
            <h1 className="text-center font-bold text-4xl">Thông tin liên hệ</h1>
            <div className="flex flex-col mt-5 gap-2 italic">
                <p>Bộ phận IT</p>
                <p>Họ tên: <span className="font-bold">thailg</span></p>
                <p>IT helpdesk</p>
                <p>thailg@marsamc.com.vn</p>
            </div>
        </div>
     )      
}