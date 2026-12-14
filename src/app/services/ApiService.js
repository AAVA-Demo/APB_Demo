(function(){
'use strict';
angular.module('creditCardApp')
.factory('ApiService',['$http','$q',function($http,$q){
const baseUrl='/api';
const mockMode=true;
const mockData={
kpis:{monthlySpend:12450,totalCreditLimit:50000,availableCredit:37550,outstandingAmount:12450,lastUpdated:new Date()},
cards:[{cardId:'1',cardNumber:'4532123456789012',cardHolderName:'John Doe',cardType:'Visa',creditLimit:20000,availableCredit:15000,outstandingBalance:5000,expiryDate:'12/25',isActive:true},{cardId:'2',cardNumber:'5425233430109903',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:15000,availableCredit:12550,outstandingBalance:2450,expiryDate:'06/26',isActive:true},{cardId:'3',cardNumber:'378282246310005',cardHolderName:'John Doe',cardType:'Amex',creditLimit:15000,availableCredit:10000,outstandingBalance:5000,expiryDate:'09/24',isActive:true}],
transactions:[{transactionId:'t1',cardId:'1',amount:450,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant',merchantName:'The Grill House'},{transactionId:'t2',cardId:'1',amount:1200,category:'Shopping',date:new Date('2024-01-18'),description:'Electronics',merchantName:'Tech Store'},{transactionId:'t3',cardId:'2',amount:80,category:'Fuel',date:new Date('2024-01-20'),description:'Gas Station',merchantName:'Shell'},{transactionId:'t4',cardId:'1',amount:2500,category:'Travel',date:new Date('2024-01-22'),description:'Flight Booking',merchantName:'Airlines'},{transactionId:'t5',cardId:'3',amount:300,category:'Entertainment',date:new Date('2024-01-25'),description:'Concert Tickets',merchantName:'EventHub'},{transactionId:'t6',cardId:'2',amount:150,category:'Utilities',date:new Date('2024-01-28'),description:'Electric Bill',merchantName:'Power Co'},{transactionId:'t7',cardId:'1',amount:600,category:'Healthcare',date:new Date('2024-02-02'),description:'Medical Checkup',merchantName:'City Hospital'},{transactionId:'t8',cardId:'3',amount:1800,category:'Education',date:new Date('2024-02-05'),description:'Course Fee',merchantName:'Online Academy'},{transactionId:'t9',cardId:'2',amount:200,category:'Miscellaneous',date:new Date('2024-02-10'),description:'Subscription',merchantName:'Streaming Service'},{transactionId:'t10',cardId:'1',amount:550,category:'Food & Dining',date:new Date('2024-02-12'),description:'Groceries',merchantName:'SuperMart'},{transactionId:'t11',cardId:'1',amount:400,category:'Food & Dining',date:new Date('2024-03-05'),description:'Cafe',merchantName:'Coffee Shop'},{transactionId:'t12',cardId:'2',amount:90,category:'Fuel',date:new Date('2024-03-08'),description:'Gas',merchantName:'BP'},{transactionId:'t13',cardId:'3',amount:3200,category:'Shopping',date:new Date('2024-03-12'),description:'Furniture',merchantName:'Home Depot'},{transactionId:'t14',cardId:'1',amount:180,category:'Entertainment',date:new Date('2024-03-15'),description:'Movie Tickets',merchantName:'Cinema'},{transactionId:'t15',cardId:'2',amount:120,category:'Utilities',date:new Date('2024-03-20'),description:'Internet Bill',merchantName:'ISP'}]
};
function get(endpoint){
if(mockMode){
const deferred=$q.defer();
setTimeout(()=>{
if(endpoint.includes('/dashboard/kpis'))deferred.resolve({data:mockData.kpis});
else if(endpoint.includes('/cards'))deferred.resolve({data:mockData.cards});
else if(endpoint.includes('/transactions'))deferred.resolve({data:mockData.transactions});
else deferred.reject({status:404,data:{message:'Endpoint not found'}});
},300);
return deferred.promise;
}
return $http.get(baseUrl+endpoint).then(response=>response).catch(error=>{throw error;});
}
return{get:get};
}]);
})();