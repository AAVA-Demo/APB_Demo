(function(){
'use strict';
angular.module('creditCardApp').factory('creditCardDataService',['$http','$q',function($http,$q){
var apiBase='/api';
var cache=null;
function getCardsSummary(){
if(cache){return $q.resolve(cache);}
return $http.get(apiBase+'/dashboard/kpis').then(function(response){
cache=response.data;
return cache;
}).catch(function(error){
if(cache){return cache;}
return getMockData();
});
}
function getMockData(){
var mockData={
userId:'user123',
kpis:{
monthlySpend:12500,
totalCreditLimit:50000,
availableCredit:32500,
outstandingAmount:17500,
lastUpdated:new Date().toISOString()
},
cards:[{
cardId:'card1',
cardType:'Visa',
cardNumber:'**** **** **** 1234',
creditLimit:20000,
currentBalance:7000,
availableCredit:13000,
monthlySpend:5000,
cardHolderName:'John Doe',
expiryDate:'12/25',
isActive:true
},{
cardId:'card2',
cardType:'Mastercard',
cardNumber:'**** **** **** 5678',
creditLimit:15000,
currentBalance:5500,
availableCredit:9500,
monthlySpend:4000,
cardHolderName:'John Doe',
expiryDate:'06/26',
isActive:true
},{
cardId:'card3',
cardType:'Amex',
cardNumber:'**** **** **** 9012',
creditLimit:15000,
currentBalance:5000,
availableCredit:10000,
monthlySpend:3500,
cardHolderName:'John Doe',
expiryDate:'09/27',
isActive:true
}]
};
cache=mockData;
return $q.resolve(mockData);
}
function clearCache(){
cache=null;
}
return{
getCardsSummary:getCardsSummary,
clearCache:clearCache
};
}]);
})();