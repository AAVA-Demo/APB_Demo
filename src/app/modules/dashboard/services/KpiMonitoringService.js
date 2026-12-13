(function(){
'use strict';
angular.module('dashboardModule').service('KpiMonitoringService',['CreditCardDataFactory','KpiCalculationService','$q',function(CreditCardDataFactory,KpiCalculationService,$q){
this.fetchKPIs=function(){
return CreditCardDataFactory.getAllCards().then(function(cards){
return KpiCalculationService.calculateAggregatedKPIs(cards);
});
};
}]);
})();