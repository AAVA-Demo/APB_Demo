(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['TransactionDataFactory','DataAnalyticsEngine','CategoryService','$q','$cacheFactory',function(TransactionDataFactory,DataAnalyticsEngine,CategoryService,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('analyticsCache');
vm.getInsights=function(userId,cardId){
var cacheKey='insights_'+userId+'_'+(cardId||'all');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var filters=cardId?{cardId:cardId}:null;
var pagination={pageSize:1000,currentPage:1};
return TransactionDataFactory.fetchTransactions(userId,filters,pagination).then(function(result){
var transactions=result.transactions;
var categorized=CategoryService.categorize(transactions);
var insights=DataAnalyticsEngine.aggregate(categorized);
insights.userId=userId;
insights.cardId=cardId||'all';
insights.lastUpdated=new Date();
cache.put(cacheKey,insights);
return insights;
});
};
}]);
})();