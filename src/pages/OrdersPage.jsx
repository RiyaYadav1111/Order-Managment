import React from "react";

function OrdersPage() {
  return (
    <div className="w-full min-h-screen bg-[#fff4d6] p-4">

      {/* Main Container */}
      <div className="w-full min-h-screen bg-white rounded-[30px] border border-[#e7dcc8] flex overflow-hidden">

        {/* Empty Sidebar */}
        <div className="w-[240px] border-r border-[#eeeeee]"></div>

        {/* Main Content */}
        <div className="flex-1 p-8">

          {/* Top Heading */}
          <div className="flex justify-center">

            <div className="bg-[#fff4d6] px-10 py-3 rounded-xl text-[#D4A017] font-bold text-2xl">
               ORDERS MANAGEMENT
            </div>

          </div>

          {/* Orders Heading */}
          <h1 className="text-4xl font-bold mt-10">
            Orders
          </h1>

          {/* Filter Section */}
          <div className="flex gap-5 mt-8">

            {/* Status Dropdown */}
            <select className="w-[220px] h-[60px] border border-[#ececec] rounded-xl px-5 outline-none font-semibold">

              <option>All Status</option>
              <option>Pending</option>
              <option>Completed</option>
              <option>Cancelled</option>

            </select>

            {/* Tables Dropdown */}
            <select className="w-[220px] h-[60px] border border-[#ececec] rounded-xl px-5 outline-none font-semibold">

              <option>All Tables</option>
              <option>Table 1</option>
              <option>Table 2</option>
              <option>Table 3</option>
              <option>Table 4</option>

            </select>

            {/* Date Picker */}
            <input
              type="date"
              className="w-[220px] h-[60px] border border-[#ececec] rounded-xl px-5 outline-none font-semibold"
            />

            {/* Search Input */}
            <input
              type="text"
              placeholder="Search Order..."
              className="flex-1 h-[60px] border border-[#ececec] rounded-xl px-5 outline-none"
            />

          </div>

          {/* Orders Table */}
          <div className="mt-10 bg-white border border-[#ececec] rounded-2xl overflow-hidden">

            {/* Table Title */}
            <div className="px-6 py-5 border-b border-[#eeeeee]">

              <h2 className="text-2xl font-semibold">
                Recent Orders
              </h2>

            </div>

            {/* Table Headings */}
            <div className="grid grid-cols-6 bg-[#fff4d6] px-6 py-4 font-bold text-[#D4A017] text-center">

              <p>Order ID</p>
              <p>Table</p>
              <p>Items</p>
              <p>Status</p>
              <p>Amount</p>
              <p>Time</p>

            </div>

            {/* Row 1 */}
            <div className="grid grid-cols-6 items-center px-6 py-5 border-b border-[#eeeeee] text-center">

              <p>#15478</p>

              <p>Table 1</p>

              <p>4 Items</p>

              <div>
                <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm">
                  Pending
                </span>
              </div>

              <p>₹1250</p>

              <p>12:45 PM</p>

            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-6 items-center px-6 py-5 border-b border-[#eeeeee] text-center">

              <p>#15479</p>

              <p>Table 2</p>

              <p>2 Items</p>

              <div>
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm">
                  Completed
                </span>
              </div>

              <p>₹890</p>

              <p>1:10 PM</p>

            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-6 items-center px-6 py-5 border-b border-[#eeeeee] text-center">

              <p>#15480</p>

              <p>Table 4</p>

              <p>5 Items</p>

              <div>
                <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm">
                  Cancelled
                </span>
              </div>

              <p>₹1750</p>

              <p>1:35 PM</p>

            </div>

            {/* Row 4 */}
            <div className="grid grid-cols-6 items-center px-6 py-5 border-b border-[#eeeeee] text-center">

              <p>#15481</p>

              <p>Table 3</p>

              <p>3 Items</p>

              <div>
                <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                  Preparing
                </span>
              </div>

              <p>₹980</p>

              <p>2:00 PM</p>

            </div>

            {/* Bottom Button */}
            <div className="flex justify-end px-6 py-5">

              <button className="bg-[#fff4d6] text-[#D4A017] px-6 py-3 rounded-lg font-semibold hover:bg-[#D4A017]/30">

                View All Orders

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default OrdersPage;