(function(){
'use strict';
angular.module('creditCardApp').factory('DataAggregationService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
return{
getConsolidatedKPIs:function(userId){
const deferred=$q.defer();
const authToken=sessionStorage.getItem('authToken');
if(!authToken){
deferred.reject({error:'Not authenticated'});
return deferred.promise;
}
const mockCardIds=['card1','card2','card3'];
const promises=mockCardIds.map(cardId=>CreditCardDataService.getCardData(cardId));
$q.all(promises).then(function(cards){
const kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0
};
cards.forEach(card=>{
kpis.monthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.availableCredit+=card.availableCredit||0;
kpis.outstandingAmount+=card.outstandingAmount||0;
});
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();