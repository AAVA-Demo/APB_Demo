(function(){
'use strict';
angular.module('creditCardManagementModule').factory('CardApiFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
var mockCards=[{cardId:'card001',cardType:'Visa Platinum',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',creditLimit:20000,currentBalance:5200,availableCredit:14800,outstandingAmount:5200,monthlySpend:1523.45,isActive:true,expiryDate:'12/25',userId:'user123'},{cardId:'card002',cardType:'MasterCard Gold',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',creditLimit:15000,currentBalance:3600,availableCredit:11400,outstandingAmount:3600,monthlySpend:1800.22,isActive:true,expiryDate:'08/26',userId:'user123'},{cardId:'card003',cardType:'Amex Blue',cardNumber:'**** ****** *9012',cardHolderName:'John Doe',creditLimit:15000,currentBalance:3000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1200.00,isActive:true,expiryDate:'03/27',userId:'user123'}];
var mockSpending={card001:{cardId:'card001',totalSpend:1523.45,categoryBreakdown:[{category:'Food & Dining',amount:450.20},{category:'Fuel',amount:280.50},{category:'Shopping',amount:520.75},{category:'Travel',amount:272.00}],transactionCount:28,lastUpdated:new Date()},card002:{cardId:'card002',totalSpend:1800.22,categoryBreakdown:[{category:'Shopping',amount:980.00},{category:'Entertainment',amount:420.22},{category:'Utilities',amount:400.00}],transactionCount:18,lastUpdated:new Date()},card003:{cardId:'card003',totalSpend:1200.00,categoryBreakdown:[{category:'Travel',amount:650.00},{category:'Food & Dining',amount:350.00},{category:'Healthcare',amount:200.00}],transactionCount:15,lastUpdated:new Date()}};
factory.fetchUserCards=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCards);
},400);
return deferred.promise;
};
factory.fetchCardById=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var card=mockCards.find(function(c){return c.cardId===cardId;});
if(card){
deferred.resolve(card);
}else{
deferred.reject({status:404,message:'Card not found'});
}
},300);
return deferred.promise;
};
factory.fetchCardSpending=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var spending=mockSpending[cardId];
if(spending){
deferred.resolve(spending);
}else{
deferred.reject({status:404,message:'Spending data not found'});
}
},350);
return deferred.promise;
};
return factory;
}]);
})();