(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',CreditCardService);
CreditCardService.$inject=['$http','$q','AuthService'];
function CreditCardService($http,$q,AuthService){
var vm=this;
var mockData={
aggregatedKPIs:{userId:'demo_user_123',monthlySpend:4850.75,totalCreditLimit:50000,availableCredit:38200,outstandingAmount:11800,lastUpdated:new Date()},
cards:[{cardId:'card_001',cardNumber:'**** **** **** 1234',cardType:'Visa',creditLimit:20000,availableCredit:15000,outstandingAmount:5000,monthlySpend:2300},{cardId:'card_002',cardNumber:'**** **** **** 5678',cardType:'MasterCard',creditLimit:15000,availableCredit:12000,outstandingAmount:3000,monthlySpend:1500},{cardId:'card_003',cardNumber:'**** **** **** 9012',cardType:'Amex',creditLimit:15000,availableCredit:11200,outstandingAmount:3800,monthlySpend:1050.75}]
};
vm.getConsolidatedData=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve({userId:userId,cards:mockData.cards,aggregatedKPIs:mockData.aggregatedKPIs});
},300);
return deferred.promise;
};
}
})();