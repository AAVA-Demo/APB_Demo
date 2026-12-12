(function(){
'use strict';
angular.module('creditCardApp').factory('KPIService',['CreditCardDataService','$q',function(CreditCardDataService,$q){
var service={getKPIs:getKPIs};
return service;
function getKPIs(userId){
var deferred=$q.defer();
CreditCardDataService.getAllCardData(userId).then(function(cardData){
var kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date()
};
if(cardData&&cardData.cards){
cardData.cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.availableCredit+=card.availableCredit||0;
kpis.outstandingAmount+=card.currentBalance||0;
});
kpis.monthlySpend=cardData.monthlySpend||0;
}
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
}]);
})();