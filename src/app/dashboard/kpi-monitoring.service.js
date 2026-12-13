(function(){
'use strict';
angular.module('dashboardModule').service('KpiMonitoringService',['CreditCardDataFactory','KpiCalculationService','$q',function(CreditCardDataFactory,KpiCalculationService,$q){
const self=this;
self.fetchKPIs=function(){
return CreditCardDataFactory.getAllCards().then(function(cards){
return KpiCalculationService.calculateKPIs(cards);
});
};
}]);
})();