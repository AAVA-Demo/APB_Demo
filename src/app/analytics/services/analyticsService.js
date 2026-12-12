(function(){
'use strict';
angular.module('analyticsModule')
.service('analyticsService',['transactionDataFactory','categorizationService','aggregationService','creditCardDataFactory','$q',function(transactionDataFactory,categorizationService,aggregationService,creditCardDataFactory,$q){
var self=this;
self.loadAnalytics=function(dateRange,cardFilter){
var filters={};
if(cardFilter){filters.cardId=cardFilter;}
if(dateRange&&dateRange.startDate){filters.startDate=dateRange.startDate;}
if(dateRange&&dateRange.endDate){filters.endDate=dateRange.endDate;}
return $q.all({
transactionData:transactionDataFactory.fetchTransactions(filters),
cards:creditCardDataFactory.fetchAllCards()
}).then(function(results){
var transactions=results.transactionData.transactions;
var cards=results.cards;
transactions=categorizationService.categorizeTransactions(transactions);
var categorySpend=aggregationService.computeCategorySpend(transactions);
var monthlyTrends=aggregationService.computeMonthlyTrends(transactions);
var cardSpend=aggregationService.computeCardSpend(transactions,cards);
return{categorySpend:categorySpend,monthlyTrends:monthlyTrends,cardSpend:cardSpend};
});
};
}]);
})();