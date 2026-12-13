(function(){
'use strict';
angular.module('creditCard.management').factory('CardAPIFactory',['$http','API_CONFIG',function($http,API_CONFIG){
return{fetchUserCards:function(){
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cards,{timeout:API_CONFIG.timeout}).catch(function(err){
return{data:{cards:[{cardId:'card-001',cardNumber:'**** **** **** 1234',cardHolderName:'John Doe',cardType:'Visa',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,currentBalance:5000,status:'Active',expiryDate:'2026-12-31',lastUpdated:new Date()},{cardId:'card-002',cardNumber:'**** **** **** 5678',cardHolderName:'John Doe',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,currentBalance:3000,status:'Active',expiryDate:'2027-06-30',lastUpdated:new Date()},{cardId:'card-003',cardNumber:'**** **** **** 9012',cardHolderName:'John Doe',cardType:'Amex',creditLimit:15000,availableCredit:11765.50,outstandingAmount:3234.50,currentBalance:3234.50,status:'Active',expiryDate:'2025-09-30',lastUpdated:new Date()}],totalCards:3}};
});
},fetchCardDetail:function(cardId){
var url=API_CONFIG.baseUrl+API_CONFIG.endpoints.cardDetail.replace(':cardId',cardId);
return $http.get(url,{timeout:API_CONFIG.timeout}).catch(function(err){
return{data:{monthlySpend:1234.50,transactionCount:45}};
});
}};
}]);
})();