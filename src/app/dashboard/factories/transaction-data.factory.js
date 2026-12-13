(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionDataFactory',['$http','$q','$cacheFactory','API_CONFIG',function($http,$q,$cacheFactory,API_CONFIG){
const cache=$cacheFactory('transactionCache');
const CACHE_KEY='current_month_transactions';
const CACHE_TTL=120000;
return{
fetchCurrentMonthTransactions:function(){
const cachedData=cache.get(CACHE_KEY);
if(cachedData&&(Date.now()-cachedData.timestamp<CACHE_TTL)){
return $q.resolve(cachedData.data);
}
const mockTransactions=[{transactionId:'txn1',cardId:'card1',amount:45.50,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-12-05'),description:'Dinner'},{transactionId:'txn2',cardId:'card1',amount:60.00,category:'Fuel',merchantName:'Gas Station XYZ',transactionDate:new Date('2024-12-08'),description:'Fuel'},{transactionId:'txn3',cardId:'card2',amount:120.00,category:'Shopping',merchantName:'Store 123',transactionDate:new Date('2024-12-10'),description:'Clothing'},{transactionId:'txn4',cardId:'card3',amount:500.00,category:'Travel',merchantName:'Airline ABC',transactionDate:new Date('2024-12-12'),description:'Flight ticket'},{transactionId:'txn5',cardId:'card1',amount:25.00,category:'Entertainment',merchantName:'Cinema',transactionDate:new Date('2024-12-13'),description:'Movie tickets'}];
cache.put(CACHE_KEY,{data:mockTransactions,timestamp:Date.now()});
return $q.resolve(mockTransactions);
}
};
}]);
})();