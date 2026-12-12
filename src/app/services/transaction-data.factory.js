(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var cache={};
var cacheTTL=300000;
function getCacheKey(key){
return 'txn_'+key;
}
function isCacheValid(cacheEntry){
return cacheEntry&&(Date.now()-cacheEntry.timestamp)<cacheTTL;
}
function getTransactions(dateRange){
var cacheKey=getCacheKey(dateRange.from+'_'+dateRange.to);
if(isCacheValid(cache[cacheKey])){
return $q.resolve(cache[cacheKey].data);
}
return $http({
method:'GET',
url:'/api/transactions',
params:{from:dateRange.from,to:dateRange.to},
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
var mockData=generateMockTransactions(dateRange);
cache[cacheKey]={data:mockData,timestamp:Date.now()};
return mockData;
},function(error){
if(cache[cacheKey]){
return cache[cacheKey].data;
}
return $q.reject(error);
});
}
function generateMockTransactions(dateRange){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Airline D','Cinema E','Electric Co','Hospital F','University G','Misc H'];
var transactions=[];
var startDate=new Date(dateRange.from);
var endDate=new Date(dateRange.to);
var daysDiff=Math.floor((endDate-startDate)/(1000*60*60*24));
for(var i=0;i<daysDiff;i++){
var txnDate=new Date(startDate.getTime()+i*86400000);
for(var j=0;j<3;j++){
transactions.push({
transactionId:'txn_'+i+'_'+j,
cardId:['1','2','3'][Math.floor(Math.random()*3)],
amount:Math.floor(Math.random()*5000)+500,
category:categories[Math.floor(Math.random()*categories.length)],
merchantName:merchants[Math.floor(Math.random()*merchants.length)],
transactionDate:txnDate,
description:'Transaction '+j,
status:'Posted'
});
}
}
return transactions;
}
return{
getTransactions:getTransactions
};
}]);
})();