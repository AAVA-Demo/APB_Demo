(function(){
'use strict';
angular.module('analyticsModule').factory('analyticsService',['transactionDataService','dataAggregationService','$q',function(transactionDataService,dataAggregationService,$q){
function fetchAnalytics(){
return transactionDataService.getTransactions({months:12}).then(function(transactions){
var categoryData=dataAggregationService.aggregateByCategory(transactions);
var monthlyData=dataAggregationService.aggregateByMonth(transactions);
var cardData=dataAggregationService.aggregateByCard(transactions);
return{categoryData:categoryData,monthlyData:monthlyData,cardData:cardData};}).catch(function(error){
return $q.reject(error);});}
return{fetchAnalytics:fetchAnalytics};
}]);
})();