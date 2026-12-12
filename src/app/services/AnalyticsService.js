(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsService',['TransactionDataService','DataAggregationService','$q',function(TransactionDataService,DataAggregationService,$q){
return{
getCategorySpend:function(userId){
const deferred=$q.defer();
TransactionDataService.getTransactions(userId,'12months')
.then(function(transactions){
const categoryData=DataAggregationService.aggregateByCategory(transactions);
deferred.resolve(categoryData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getMonthlyTrends:function(userId){
const deferred=$q.defer();
TransactionDataService.getTransactions(userId,'12months')
.then(function(transactions){
const monthlyData=DataAggregationService.aggregateByMonth(transactions);
deferred.resolve(monthlyData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCardWiseSpend:function(userId){
const deferred=$q.defer();
TransactionDataService.getTransactions(userId,'12months')
.then(function(transactions){
const cardData=DataAggregationService.aggregateByCard(transactions);
deferred.resolve(cardData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();