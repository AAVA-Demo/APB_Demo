(function(){
'use strict';
angular.module('creditCardApp').service('transactionDataService',['$q','apiService',function($q,apiService){
let cachedTransactions=null;
this.getTransactions=function(cardId){
if(cachedTransactions){
return $q.resolve(cachedTransactions);
}
const endpoint=cardId?'/transactions?cardId='+cardId:'/transactions';
return apiService.get(endpoint).then(function(txns){
cachedTransactions=txns;
return txns;
}).catch(function(){
return[{
transactionId:'t1',cardId:'c1',amount:1200,category:'Food & Dining',date:new Date('2026-12-01'),description:'Restaurant',merchantName:'Olive Garden'
},{
transactionId:'t2',cardId:'c1',amount:3500,category:'Fuel',date:new Date('2026-12-03'),description:'Gas Station',merchantName:'Shell'
},{
transactionId:'t3',cardId:'c1',amount:8500,category:'Shopping',date:new Date('2026-12-05'),description:'Electronics',merchantName:'Best Buy'
},{
transactionId:'t4',cardId:'c2',amount:2200,category:'Travel',date:new Date('2026-12-07'),description:'Flight Booking',merchantName:'Delta'
},{
transactionId:'t5',cardId:'c2',amount:1500,category:'Entertainment',date:new Date('2026-12-08'),description:'Movie Tickets',merchantName:'AMC'
},{
transactionId:'t6',cardId:'c1',amount:950,category:'Utilities',date:new Date('2026-11-15'),description:'Electric Bill',merchantName:'Power Co'
},{
transactionId:'t7',cardId:'c1',amount:1800,category:'Healthcare',date:new Date('2026-11-20'),description:'Medical',merchantName:'City Hospital'
},{
transactionId:'t8',cardId:'c2',amount:4500,category:'Education',date:new Date('2026-11-25'),description:'Course Fee',merchantName:'Udemy'
},{
transactionId:'t9',cardId:'c1',amount:650,category:'Miscellaneous',date:new Date('2026-11-28'),description:'Misc',merchantName:'Store'
},{
transactionId:'t10',cardId:'c1',amount:2100,category:'Food & Dining',date:new Date('2026-11-05'),description:'Groceries',merchantName:'Walmart'
},{
transactionId:'t11',cardId:'c2',amount:3200,category:'Fuel',date:new Date('2026-10-10'),description:'Gas',merchantName:'BP'
},{
transactionId:'t12',cardId:'c1',amount:5500,category:'Shopping',date:new Date('2026-10-15'),description:'Clothing',merchantName:'Macys'
}];
});
};
this.clearCache=function(){
cachedTransactions=null;
};
}]);
})();