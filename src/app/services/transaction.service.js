(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
this.fetchCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
ApiGatewayService.getTransactions({cardId:cardId}).then(function(response){
var transactions=response.data;
var analysis={cardId:cardId,monthlySpend:0,categoryBreakdown:{},trendData:[],comparisonMetrics:{}};
transactions.forEach(function(t){
analysis.monthlySpend+=t.amount;
if(!analysis.categoryBreakdown[t.category]){
analysis.categoryBreakdown[t.category]=0;
}
analysis.categoryBreakdown[t.category]+=t.amount;
});
deferred.resolve(analysis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.fetchAllTransactions=function(){
return ApiGatewayService.getTransactions({});
};
}]);
})();