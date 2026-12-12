(function(){
'use strict';
angular.module('creditCardApp')
.service('KPIService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.getKPIs=function(){
var deferred=$q.defer();
CreditCardDataFactory.fetchAllCards().then(function(cards){
var kpis=self.aggregateKPIs(cards);
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.aggregateKPIs=function(cards){
var totalCreditLimit=0;
var totalAvailableCredit=0;
var totalOutstanding=0;
var monthlySpend=0;
angular.forEach(cards,function(card){
totalCreditLimit+=(card.creditLimit||0);
totalAvailableCredit+=(card.availableCredit||0);
totalOutstanding+=(card.outstandingAmount||card.currentBalance||0);
monthlySpend+=(card.monthlySpend||0);
});
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
totalAvailableCredit:totalAvailableCredit,
totalOutstanding:totalOutstanding,
lastUpdated:new Date()
};
};
}]);
})();