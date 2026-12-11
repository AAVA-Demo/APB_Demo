(function(){
'use strict';
angular.module('dashboard')
.service('KPIService',['CreditCardService','TransactionService','$q',function(CreditCardService,TransactionService,$q){
var self=this;
self.getKPIs=function(){
var deferred=$q.defer();
$q.all({
cards:CreditCardService.getAllCards(),
monthlySpend:TransactionService.getMonthlySpend()
}).then(function(results){
var cards=results.cards;
var monthlySpend=results.monthlySpend;
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.outstandingAmount||0;
});
var kpis={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date().toISOString()
};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();