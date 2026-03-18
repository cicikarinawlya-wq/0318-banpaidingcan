import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  Store,
  Phone,
  CheckCircle2,
  Clock,
  XCircle,
  Truck,
  Map,
  ArrowLeft,
  ChevronRight,
  Bike
} from 'lucide-react';

type OrderStatus = 'preparing' | 'accepted' | 'delivering' | 'completed' | 'cancelled';

interface Order {
  id: string;
  restaurantName: string;
  restaurantPhone: string;
  items: { name: string; quantity: number; price: number }[];
  totalPrice: number;
  status: OrderStatus;
  orderTime: string;
  expectedTime: string;
  deliveryTime?: string;
  cancelTime?: string;
  paymentTime?: string;
  createTime?: string;
  userAccount?: string;
  userName: string;
  userPhone: string;
  paymentMethod: string;
}

const mockOrders: Order[] = [
  {
    id: '36843874938794273478936',
    restaurantName: '清真餐厅 (2号楼餐厅)',
    restaurantPhone: '13811112222',
    items: [
      { name: '大盘鸡拌面', quantity: 1, price: 18.00 }
    ],
    totalPrice: 18.00,
    status: 'accepted',
    orderTime: '2026-03-16 11:30:00',
    expectedTime: '2026-03-16 12:15:00',
    createTime: '2026-03-16 11:29:50',
    paymentTime: '2026-03-16 11:30:15',
    userAccount: '73487389479',
    userName: '李子涵',
    userPhone: '13678009867',
    paymentMethod: '校园卡支付'
  },
  {
    id: '36843874938794273478937',
    restaurantName: '川香面馆 (5号楼餐厅)',
    restaurantPhone: '1367986791',
    items: [
      { name: '鸡肉卷套餐', quantity: 1, price: 13.22 }
    ],
    totalPrice: 13.22,
    status: 'preparing',
    orderTime: '2026-03-16 10:24:10',
    expectedTime: '2026-03-16 12:00:00',
    createTime: '2026-03-16 10:24:09',
    paymentTime: '2026-03-16 10:25:10',
    userAccount: '73487389479',
    userName: '李子涵',
    userPhone: '13678009867',
    paymentMethod: '校园卡支付'
  },
  {
    id: '36843874938794273478938',
    restaurantName: '特色烤肉饭 (3号楼餐厅)',
    restaurantPhone: '13800138000',
    items: [
      { name: '招牌烤肉饭', quantity: 1, price: 16.00 },
      { name: '卤蛋', quantity: 1, price: 2.00 }
    ],
    totalPrice: 18.00,
    status: 'delivering',
    orderTime: '2026-03-16 09:30:00',
    expectedTime: '2026-03-16 11:45:00',
    createTime: '2026-03-16 09:29:50',
    paymentTime: '2026-03-16 09:30:15',
    userAccount: '73487389479',
    userName: '李子涵',
    userPhone: '13678009867',
    paymentMethod: '微信支付'
  },
  {
    id: '36843874938794273478939',
    restaurantName: '营养快餐 (1号楼餐厅)',
    restaurantPhone: '13912345678',
    items: [
      { name: '两荤一素套餐', quantity: 1, price: 15.00 }
    ],
    totalPrice: 15.00,
    status: 'completed',
    orderTime: '2026-03-15 11:20:00',
    expectedTime: '2026-03-15 12:00:00',
    deliveryTime: '2026-03-15 11:55:00',
    createTime: '2026-03-15 11:19:00',
    paymentTime: '2026-03-15 11:20:10',
    userAccount: '73487389479',
    userName: '李子涵',
    userPhone: '13678009867',
    paymentMethod: '校园卡支付'
  },
  {
    id: '36843874938794273478940',
    restaurantName: '川香面馆 (5号楼餐厅)',
    restaurantPhone: '1367986791',
    items: [
      { name: '麻辣烫', quantity: 1, price: 22.00 }
    ],
    totalPrice: 22.00,
    status: 'cancelled',
    orderTime: '2026-03-14 17:10:00',
    expectedTime: '2026-03-14 18:00:00',
    cancelTime: '2026-03-14 17:15:00',
    createTime: '2026-03-14 17:09:00',
    paymentTime: '2026-03-14 17:10:10',
    userAccount: '73487389479',
    userName: '李子涵',
    userPhone: '13678009867',
    paymentMethod: '校园卡支付'
  }
];

const getStatusText = (status: OrderStatus) => {
  switch (status) {
    case 'preparing': return '备餐中';
    case 'accepted': return '骑手已接单';
    case 'delivering': return '送餐中';
    case 'completed': return '已完成';
    case 'cancelled': return '已取消';
  }
};

const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case 'preparing':
    case 'accepted': return 'text-orange-500';
    case 'delivering': return 'text-blue-500';
    case 'completed': return 'text-emerald-500';
    case 'cancelled': return 'text-gray-400';
  }
};

const getStatusIcon = (status: OrderStatus, size = 24) => {
  switch (status) {
    case 'preparing': return <Clock size={size} className="text-orange-500" />;
    case 'accepted': return <Bike size={size} className="text-orange-500" />;
    case 'delivering': return <Truck size={size} className="text-blue-500" />;
    case 'completed': return <CheckCircle2 size={size} className="text-emerald-500" />;
    case 'cancelled': return <XCircle size={size} className="text-gray-400" />;
  }
};

const getImageForOrder = (itemName: string) => {
  if (itemName.includes('大盘鸡拌面')) return '/大盘鸡拌面.png';
  if (itemName.includes('鸡肉卷套餐')) return '/鸡肉卷套餐.png';
  if (itemName.includes('麻辣烫')) return '/麻辣烫.png';
  if (itemName.includes('两荤一素套餐')) return '/两荤一素套餐.png';
  return '/默认食物头像.png';
};

const getRestaurantAvatarUrl = (restaurantName: string) => {
  if (restaurantName.includes('清真餐厅')) return '/清真餐厅.png';
  if (restaurantName.includes('特色烤肉饭')) return '/特色烤肉饭.png';
  if (restaurantName.includes('营养快餐')) return '/营养快餐.png';
  return null;
};

export default function App() {
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [cancelModalVisible, setCancelModalVisible] = useState(false);
  const [orderToCancel, setOrderToCancel] = useState<string | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const scaleX = window.innerWidth / 1080;
      const scaleY = window.innerHeight / 1920;
      setScale(Math.min(scaleX, scaleY));
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCancelClick = (id: string) => {
    setOrderToCancel(id);
    setCancelModalVisible(true);
  };

  const confirmCancel = () => {
    const now = new Date();
    const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
    
    setOrders(orders.map(o => o.id === orderToCancel ? { ...o, status: 'cancelled', cancelTime: formattedTime } : o));
    setCancelModalVisible(false);
    setOrderToCancel(null);
  };

  const renderList = () => (
    <div className="flex flex-col h-full rounded-[20px] overflow-hidden">
      <div className="p-8 pb-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">我的订餐列表</h2>
        <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-lg font-medium">
          共 {orders.length} 笔订单
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-gray-50/50">
        {orders.map(order => (
          <div
            key={order.id}
            className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => { setSelectedOrderId(order.id); setCurrentView('detail'); }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-gray-50 pb-6">
              <div className="flex items-center gap-4 text-2xl font-bold text-gray-800">
                {getRestaurantAvatarUrl(order.restaurantName) ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <img src={getRestaurantAvatarUrl(order.restaurantName)!} alt={order.restaurantName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <Store className="text-blue-500" size={24} />
                  </div>
                )}
                {order.restaurantName}
                <ChevronRight className="text-gray-300" size={28} />
              </div>
              <div className={`text-2xl font-bold ${getStatusColor(order.status)} bg-gray-50 px-5 py-2 rounded-full flex items-center gap-2`}>
                {getStatusIcon(order.status, 24)}
                {getStatusText(order.status)}
              </div>
            </div>

            {/* Body */}
            <div className="flex justify-between items-center mb-8 px-2">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={getImageForOrder(order.items[0].name)} alt="食物" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="text-gray-600 text-2xl font-medium">
                  {order.items[0].name} {order.items.length > 1 ? `等${order.items.length}件商品` : ''}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-800">
                <span className="text-xl mr-1">¥</span>{order.totalPrice.toFixed(2)}
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center px-2">
              <div className="text-gray-400 text-xl">
                下单时间: {order.orderTime}
              </div>
              {(order.status === 'preparing' || order.status === 'accepted' || order.status === 'delivering') && (
                <button
                  onClick={(e) => { e.stopPropagation(); handleCancelClick(order.id); }}
                  className="px-8 py-3 rounded-full border-2 border-gray-200 text-gray-600 text-xl font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors"
                >
                  取消订单
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDetail = () => {
    const order = orders.find(o => o.id === selectedOrderId);
    if (!order) return null;

    return (
      <div className="flex flex-col h-full bg-gray-50/30 rounded-[20px] overflow-hidden">
        {/* Header */}
        <div className="flex items-center p-6 border-b border-gray-100 bg-white">
          <button onClick={() => setCurrentView('list')} className="p-3 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft size={36} className="text-gray-600" />
          </button>
          <h1 className="text-3xl font-bold text-gray-800 ml-4">订单详情</h1>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {/* Status Banner */}
          <div className="bg-white rounded-[32px] p-12 mb-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            <div className="mb-6">
              {getStatusIcon(order.status, 80)}
            </div>
            <h2 className={`text-4xl font-bold mb-3 ${getStatusColor(order.status)}`}>
              {getStatusText(order.status)}
            </h2>
            {order.status === 'completed' && <p className="text-gray-500 text-xl mt-2">感谢您的订餐，期待再次光临</p>}
            {order.status === 'delivering' && <p className="text-gray-500 text-xl mt-2">骑手正在快马加鞭赶来，请耐心等待</p>}
            {order.status === 'preparing' && <p className="text-gray-500 text-xl mt-2">商家正在努力准备您的美食</p>}
            {order.status === 'accepted' && <p className="text-gray-500 text-xl mt-2">骑手已接单，正前往餐厅取餐</p>}
          </div>

          {/* Order Content */}
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 mb-6">
            {/* Restaurant */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-6">
              <div className="flex items-center gap-4 text-2xl font-bold text-gray-800">
                {getRestaurantAvatarUrl(order.restaurantName) ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <img src={getRestaurantAvatarUrl(order.restaurantName)!} alt={order.restaurantName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ) : (
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0">
                    <Store className="text-blue-500" size={24} />
                  </div>
                )}
                {order.restaurantName}
              </div>
              <button className="p-4 rounded-full bg-blue-50 text-blue-500 hover:bg-blue-100 transition-colors">
                <Phone size={28} />
              </button>
            </div>

            {/* Items */}
            <div className="space-y-6 mb-8 border-b border-gray-100 pb-8">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-2xl">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={getImageForOrder(item.name)} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="text-gray-800">{item.name}</div>
                  </div>
                  <div className="flex gap-8 items-center">
                    <span className="text-gray-400 text-xl">x{item.quantity}</span>
                    <span className="text-gray-800 font-medium w-28 text-right">¥{item.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex justify-between items-center text-3xl">
              <span className="text-gray-600 font-medium">实付</span>
              <span className="font-bold text-gray-800">¥{order.totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {/* Order Info */}
          <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-blue-500 pl-4">订单详情</h3>
            <div className="space-y-6 text-xl">
              <div className="flex justify-between">
                <span className="text-gray-500">订单号</span>
                <span className="text-gray-800 font-medium">{order.id}</span>
              </div>
              {order.status === 'cancelled' && order.cancelTime && (
                <div className="flex justify-between">
                  <span className="text-gray-500">取消时间</span>
                  <span className="text-gray-800 font-medium">{order.cancelTime}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">下单时间</span>
                <span className="text-gray-800 font-medium">{order.orderTime}</span>
              </div>
              {order.paymentTime && (
                <div className="flex justify-between">
                  <span className="text-gray-500">付款时间</span>
                  <span className="text-gray-800 font-medium">{order.paymentTime}</span>
                </div>
              )}
              {order.createTime && (
                <div className="flex justify-between">
                  <span className="text-gray-500">创建时间</span>
                  <span className="text-gray-800 font-medium">{order.createTime}</span>
                </div>
              )}
              {order.userAccount && (
                <div className="flex justify-between">
                  <span className="text-gray-500">下单账户</span>
                  <span className="text-gray-800 font-medium">{order.userAccount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-500">下单人</span>
                <span className="text-gray-800 font-medium">{order.userName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">手机号</span>
                <span className="text-gray-800 font-medium">{order.userPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">付款方式</span>
                <span className="text-gray-800 font-medium">{order.paymentMethod}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {(order.status === 'preparing' || order.status === 'accepted' || order.status === 'delivering') && (
            <div className="mt-8 mb-4">
              <button
                onClick={() => handleCancelClick(order.id)}
                className="w-full py-5 rounded-full border-2 border-gray-200 text-gray-600 text-2xl font-medium hover:bg-gray-50 active:bg-gray-100 transition-colors bg-white shadow-sm"
              >
                取消订单
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderCancelModal = () => (
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white rounded-[40px] p-12 w-[600px] text-center shadow-2xl transform transition-all">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <XCircle size={48} className="text-red-500" />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-4">是否取消订单？</h3>
        <p className="text-xl text-gray-500 mb-12 leading-relaxed">
          点击“确定”后订单将被取消，<br/>如需用餐请重新下单。
        </p>
        <div className="flex gap-6">
          <button
            onClick={() => setCancelModalVisible(false)}
            className="flex-1 py-5 rounded-full border-2 border-gray-200 text-2xl font-medium text-gray-600 hover:bg-gray-50 active:bg-gray-100 transition-colors"
          >
            取消
          </button>
          <button
            onClick={confirmCancel}
            className="flex-1 py-5 rounded-full bg-blue-500 text-white text-2xl font-medium hover:bg-blue-600 active:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full h-full flex justify-center items-center bg-black overflow-hidden">
      <div 
        className="w-[1080px] h-[1920px] relative overflow-hidden font-sans select-none flex justify-center items-center shrink-0 origin-center"
        style={{ 
          transform: `scale(${scale})`,
          backgroundImage: `url('/bg.png')`, 
          backgroundSize: '100% 100%', 
          backgroundRepeat: 'no-repeat' 
        }}
      >
        {/* Top Header Image */}
        <img 
          src="/二级top@1x.png" 
          alt="Top Header" 
          className="absolute top-0 left-1/2 -translate-x-1/2 z-40"
          referrerPolicy="no-referrer"
        />

        {/* Main Card */}
        <div 
          className="relative w-[960px] h-[1620px] flex flex-col z-20 py-[46px] px-[40px]"
          style={{ 
            backgroundImage: `url('/内容bg.png')`, 
            backgroundSize: '100% 100%', 
            backgroundRepeat: 'no-repeat' 
          }}
        >
          {currentView === 'list' ? renderList() : renderDetail()}
        </div>

        {/* Bottom Nav */}
        <div className="absolute bottom-[60px] left-[60px] flex gap-6 z-30">
          <button
            className="bg-black/20 backdrop-blur-md text-white px-10 py-4 rounded-full text-2xl flex items-center gap-3 hover:bg-black/30 transition-colors shadow-lg"
            onClick={() => currentView === 'detail' ? setCurrentView('list') : console.log('exit app')}
          >
            <ArrowLeft size={28} />
            返回
          </button>
          <button className="bg-black/20 backdrop-blur-md text-white px-10 py-4 rounded-full text-2xl flex items-center gap-3 hover:bg-black/30 transition-colors shadow-lg">
            <Map size={28} />
            导航
          </button>
        </div>

        {cancelModalVisible && renderCancelModal()}
      </div>
    </div>
  );
}
