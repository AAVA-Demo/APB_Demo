(function(){
'use strict';
angular.module('dashboardModule').factory('kpiAggregationService',['creditCardDataService','kpiCalculatorService','$q',function(creditCardDataService,kpiCalculatorService,$q){
function fetchKPIs(){
return creditCardDataService.getAllCards().then(function(cards){
return kpiCalculatorService.calculateKPIs(cards);}).catch(function(error){
return $q.reject(error);});}
return{fetchKPIs:fetchKPIs};
}]);
})();