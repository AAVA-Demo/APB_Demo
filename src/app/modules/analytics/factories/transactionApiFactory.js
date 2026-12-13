(function(){
'use strict';
angular.module('creditCardApp').factory('transactionApiFactory',['$http','$q','authService',function($http,$q,authService){
const mockTransactions=[
{transactionId:'t1',cardId:'c1',amount:1500,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-12-01'),description:'Dinner'},
{transactionId:'t2',cardId:'c1',amount:3000,category:'Fuel',merchantName:'Gas Station XYZ',transactionDate:new Date('2024-12-05'),description:'Fuel'},
{transactionId:'t3',cardId:'c1',amount:4000,category:'Shopping',merchantName:'Mall Store',transactionDate:new Date('2024-12-10'),description:'Shopping'},
{transactionId:'t4',cardId:'c2',amount:2200,category:'Travel',merchantName:'Airline',transactionDate:new Date('2024-12-02'),description:'Flight'},
{transactionId:'t5',cardId:'c2',amount:2000,category:'Entertainment',merchantName:'Cinema',transactionDate:new Date('2024-12-08'),description:'Movie'},
{transactionId:'t6',cardId:'c3',amount:1800,category:'Utilities',merchantName:'Electric Company',transactionDate:new Date('2024-12-03'),description:'Bill'},
{transactionId:'t7',cardId:'c3',amount:2000,category:'Healthcare',merchantName:'Hospital',transactionDate:new Date('2024-12-07'),description:'Checkup'},
{transactionId:'t8',cardId:'c1',amount:2500,category:'Food & Dining',merchantName:'Cafe DEF',transactionDate:new Date('2024-11-15'),description:'Lunch'},
{transactionId:'t9',cardId:'c2',amount:1500,category:'Shopping',merchantName:'Online Store',transactionDate:new Date('2024-11-20'),description:'Shopping'},
{transactionId:'t10',cardId:'c3',amount:3000,category:'Education',merchantName:'University',transactionDate:new Date('2024-11-25'),description:'Course Fee'},
{transactionId:'t11',cardId:'c1',amount:800,category:'Miscellaneous',merchantName:'Store ABC',transactionDate:new Date('2024-12-12'),description:'Misc'},
{transactionId:'t12',cardId:'c2',amount:1200,category:'Food & Dining',merchantName:'Restaurant XYZ',transactionDate:new Date('2024-12-14'),description:'Dinner'},
{transactionId:'t13',cardId:'c3',amount:2500,category:'Travel',merchantName:'Hotel',transactionDate:new Date('2024-12-16'),description:'Stay'}
];
return{
getTransactions:function(filters){
let filtered=angular.copy(mockTransactions);
if(filters&&filters.cardIds&&filters.cardIds.length>0){
filtered=filtered.filter(t=>filters.cardIds.includes(t.cardId));
}
if(filters&&filters.startDate){
filtered=filtered.filter(t=>new Date(t.transactionDate)>=new Date(filters.startDate));
}
if(filters&&filters.endDate){
filtered=filtered.filter(t=>new Date(t.transactionDate)<=new Date(filters.endDate));
}
return $q.resolve(filtered);
}
};
}]);
})();