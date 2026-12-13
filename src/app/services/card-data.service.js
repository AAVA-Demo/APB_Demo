(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$http','$q',function($http,$q){
this.getUserCards=function(userId){
const mockCards=[{cardId:'1',userId:userId,cardNumber:'**** **** **** 1234',cardType:'Visa',cardName:'Visa Platinum',creditLimit:50000,availableCredit:35000,outstandingAmount:15000,monthlySpend:8500,lastTransactionDate:new Date(),status:'Active'},{cardId:'2',userId:userId,cardNumber:'**** **** **** 5678',cardType:'MasterCard',cardName:'MasterCard Gold',creditLimit:30000,availableCredit:22000,outstandingAmount:8000,monthlySpend:4200,lastTransactionDate:new Date(),status:'Active'},{cardId:'3',userId:userId,cardNumber:'**** **** **** 9012',cardType:'Amex',cardName:'American Express',creditLimit:75000,availableCredit:60000,outstandingAmount:15000,monthlySpend:12000,lastTransactionDate:new Date(),status:'Active'}];
return $q.resolve(mockCards);
};
this.getCardSpendAnalysis=function(cardId){
const mockAnalysis={cardId:cardId,monthlySpend:8500,categoryBreakdown:[{category:'Food & Dining',amount:2500},{category:'Fuel',amount:1500},{category:'Shopping',amount:3000},{category:'Travel',amount:1500}],transactionCount:45,averageTransactionValue:188.89};
return $q.resolve(mockAnalysis);
};
}]);
})();