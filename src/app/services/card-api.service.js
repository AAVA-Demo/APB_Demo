(function(){
'use strict';
angular.module('creditCardApp').service('CardAPIService',['$http','$q','AuthService',function($http,$q,AuthService){
const self=this;
self.fetchCardDetails=function(cardIds){
const deferred=$q.defer();
const headers={Authorization:'Bearer '+AuthService.getToken()};
setTimeout(()=>{
const mockCards=[
{cardId:'CC001',userId:'U001',cardNumber:'**** **** **** 1234',cardType:'Visa',cardLimit:50000,availableCredit:35000,outstandingBalance:15000,expiryDate:'12/25',cardholderName:'John Doe'},
{cardId:'CC002',userId:'U001',cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardLimit:30000,availableCredit:22000,outstandingBalance:8000,expiryDate:'06/26',cardholderName:'John Doe'},
{cardId:'CC003',userId:'U001',cardNumber:'**** **** **** 9012',cardType:'Amex',cardLimit:75000,availableCredit:60000,outstandingBalance:15000,expiryDate:'09/27',cardholderName:'John Doe'}
];
const filtered=cardIds?mockCards.filter(c=>cardIds.includes(c.cardId)):mockCards;
deferred.resolve({data:filtered});
},300);
return deferred.promise;
};
self.fetchCardSpend=function(cardId){
const deferred=$q.defer();
setTimeout(()=>{
const mockSpend={
CC001:{cardId:'CC001',monthlySpend:8500,categoryBreakdown:[{category:'Food & Dining',amount:2500},{category:'Fuel',amount:1500},{category:'Shopping',amount:3000},{category:'Entertainment',amount:1500}]},
CC002:{cardId:'CC002',monthlySpend:4200,categoryBreakdown:[{category:'Utilities',amount:1200},{category:'Healthcare',amount:1500},{category:'Shopping',amount:1500}]},
CC003:{cardId:'CC003',monthlySpend:12000,categoryBreakdown:[{category:'Travel',amount:7000},{category:'Food & Dining',amount:3000},{category:'Shopping',amount:2000}]}
};
deferred.resolve({data:mockSpend[cardId]||{cardId:cardId,monthlySpend:0,categoryBreakdown:[]}});
},300);
return deferred.promise;
};
}]);
})();