(function(){
'use strict';
angular.module('creditCardApp').service('analyticsService',['transactionService','dataAggregationService','$q',function(transactionService,dataAggregationService,$q){
this.getSpendingInsights=function(){
return transactionService.getAllTransactions().then(function(transactions){
const categoryWise=dataAggregationService.aggregateByCategory(transactions);
const monthlyTrend=dataAggregationService.aggregateByMonth(transactions);
const cardWise=dataAggregationService.aggregateByCard(transactions);
return{categoryWise:categoryWise,monthlyTrend:monthlyTrend,cardWise:cardWise};
});
};
}]);
})();