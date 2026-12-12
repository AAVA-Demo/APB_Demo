(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionDataService','DataAggregatorFactory'];
function AnalyticsService(TransactionDataService,DataAggregatorFactory){
this.getSpendingInsights=function(dateRange){
const filters={startDate:dateRange.startDate,endDate:dateRange.endDate};
const pagination={currentPage:1,pageSize:10000};
return TransactionDataService.fetchTransactions(filters,pagination).then(function(response){
const transactions=response.transactions;
const monthlyTrends=DataAggregatorFactory.aggregateByMonth(transactions);
const cardSpends=DataAggregatorFactory.aggregateByCard(transactions);
const categorySpends=DataAggregatorFactory.aggregateByCategory(transactions);
return{monthlyTrends:monthlyTrends,cardSpends:cardSpends,categorySpends:categorySpends};
});
};
}
})();