(function(){
'use strict';
angular.module('dashboard').factory('DashboardService',['$q','CreditCardDataService',function($q,CreditCardDataService){
function getKpiData(){
var deferred=$q.defer();
CreditCardDataService.fetchAllCards().then(function(cards){
var monthlySpend=0;
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
cards.forEach(function(card){
monthlySpend+=card.monthlySpend||0;
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.currentBalance||0;
});
var kpiData={
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
deferred.resolve(kpiData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
return{getKpiData:getKpiData};
}]);
})();