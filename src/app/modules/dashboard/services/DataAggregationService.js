(function(){
'use strict';
angular.module('dashboardModule').service('DataAggregationService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
var vm=this;
vm.aggregateCardData=function(userId){
var deferred=$q.defer();
CreditCardDataService.fetchAllCards(userId).then(function(cards){
if(!cards||cards.length===0){
deferred.resolve({monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
return;
}
var aggregated=cards.reduce(function(acc,card){
acc.monthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.availableCredit+=(card.availableCredit||0);
acc.outstandingAmount+=(card.outstandingAmount||0);
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
deferred.resolve(aggregated);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();