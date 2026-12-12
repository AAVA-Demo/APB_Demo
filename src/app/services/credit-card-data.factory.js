(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var cache={};
var cacheTTL=120000;
function getCacheKey(key){
return 'cc_'+key;
}
function isCacheValid(cacheEntry){
return cacheEntry&&(Date.now()-cacheEntry.timestamp)<cacheTTL;
}
function getAllCards(){
var cacheKey=getCacheKey('allCards');
if(isCacheValid(cache[cacheKey])){
return $q.resolve(cache[cacheKey].data);
}
return $http({
method:'GET',
url:'/api/cards',
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
var mockData=[
{cardId:'1',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',totalLimit:50000,availableCredit:35000,outstandingAmount:15000,status:'Active',expiryDate:'12/25',lastUpdated:new Date()},
{cardId:'2',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',totalLimit:30000,availableCredit:20000,outstandingAmount:10000,status:'Active',expiryDate:'06/26',lastUpdated:new Date()},
{cardId:'3',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',totalLimit:70000,availableCredit:50000,outstandingAmount:20000,status:'Active',expiryDate:'03/27',lastUpdated:new Date()}
];
cache[cacheKey]={data:mockData,timestamp:Date.now()};
return mockData;
},function(error){
if(cache[cacheKey]){
return cache[cacheKey].data;
}
return $q.reject(error);
});
}
function getAllCardBalances(){
var cacheKey=getCacheKey('balances');
if(isCacheValid(cache[cacheKey])){
return $q.resolve(cache[cacheKey].data);
}
return $http({
method:'GET',
url:'/api/cards/balances',
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
var mockData=[
{cardId:'1',creditLimit:50000,currentBalance:15000,monthlySpend:8500},
{cardId:'2',creditLimit:30000,currentBalance:10000,monthlySpend:5200},
{cardId:'3',creditLimit:70000,currentBalance:20000,monthlySpend:12300}
];
cache[cacheKey]={data:mockData,timestamp:Date.now()};
return mockData;
},function(error){
if(cache[cacheKey]){
return cache[cacheKey].data;
}
return $q.reject(error);
});
}
function getCards(cardIds){
var cacheKey=getCacheKey('cards_'+cardIds.join('_'));
if(isCacheValid(cache[cacheKey])){
return $q.resolve(cache[cacheKey].data);
}
return getAllCards().then(function(allCards){
var filtered=allCards.filter(function(card){
return cardIds.indexOf(card.cardId)!==-1;
});
cache[cacheKey]={data:filtered,timestamp:Date.now()};
return filtered;
});
}
function getCardTransactions(cardId){
var cacheKey=getCacheKey('trans_'+cardId);
if(isCacheValid(cache[cacheKey])){
return $q.resolve(cache[cacheKey].data);
}
return $http({
method:'GET',
url:'/api/cards/'+cardId+'/transactions',
headers:{'Authorization':'Bearer '+AuthService.getToken()}
}).then(function(response){
var mockData=generateMockTransactions(cardId);
cache[cacheKey]={data:mockData,timestamp:Date.now()};
return mockData;
},function(error){
if(cache[cacheKey]){
return cache[cacheKey].data;
}
return $q.reject(error);
});
}
function generateMockTransactions(cardId){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var merchants=['Restaurant A','Gas Station B','Store C','Airline D','Cinema E','Electric Co','Hospital F','University G','Misc H'];
var transactions=[];
for(var i=0;i<12;i++){
var date=new Date();
date.setMonth(date.getMonth()-i);
for(var j=0;j<10;j++){
transactions.push({
transactionId:'txn_'+cardId+'_'+i+'_'+j,
cardId:cardId,
amount:Math.floor(Math.random()*5000)+500,
category:categories[Math.floor(Math.random()*categories.length)],
merchantName:merchants[Math.floor(Math.random()*merchants.length)],
transactionDate:new Date(date.getTime()-j*86400000),
description:'Transaction '+j,
status:'Posted'
});
}
}
return transactions;
}
return{
getAllCards:getAllCards,
getAllCardBalances:getAllCardBalances,
getCards:getCards,
getCardTransactions:getCardTransactions
};
}]);
})();