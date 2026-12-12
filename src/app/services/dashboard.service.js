(function(){
'use strict';
angular.module('creditCardApp').service('DashboardService',['CreditCardDataFactory','KPICalculationService','$q',function(CreditCardDataFactory,KPICalculationService,$q){
this.fetchKPIs=function(userId){
const deferred=$q.defer();
CreditCardDataFactory.getCardSummary(userId).then(function(cardSummary){
const kpis=KPICalculationService.calculateKPIs(cardSummary);
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();