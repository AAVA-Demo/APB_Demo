(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardDataService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.fetchAllCardsAndComputeKpis=function(){
var deferred=$q.defer();
ApiGatewayService.getAllCards().then(function(response){
var cards=response.data;
var kpis={totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,totalMonthlySpend:0,cardCount:cards.length,lastRefreshed:new Date()};
cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit;
kpis.totalAvailableCredit+=card.availableCredit;
kpis.totalOutstandingAmount+=card.outstandingAmount;
kpis.totalMonthlySpend+=card.monthlySpend;
});
deferred.resolve({cards:cards,kpis:kpis});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();