import { useState } from "react";

function ProfileCard() {
    const [show, setShow] = useState(false);

    return (
     <div className="bg-slate-800 p-6 round-xl text-white">
        <img src="profile.jpg" className="rounded-full w-21" />
        <h2 className="text-xl font-bold">山田太郎</h2>
        <button onClick={() => setShow(!show)} className="bg-bkue-500 p-2 mt-4">
            {show ? '閉じる' : '詳細を見る'}
        </button>
        {/* showがtrueの時だけ表示 */}
        {show && <p className="mt-4">趣味：旅行、プログラミング</p>}
     </div>
    );
}

