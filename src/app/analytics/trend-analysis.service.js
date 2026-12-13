(function(){
'use strict';
angular.module('creditCardApp').service('TrendAnalysisService',['$q','TransactionService',function($q,TransactionService){
var self=this;
self.calculateTrends=function(categorizedData){
var deferred=$q.defer();
var monthlyMap={};
var cardMap={};
angular.forEach(categorizedData.transactions||[],function(txn){
var monthKey=txn.transactionDate?txn.transactionDate.substring(0,7):'Unknown';
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthlyMap[monthKey].totalSpend+=txn.amount||0;
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Unknown',totalSpend:0,categoryBreakdown:[]};
}
cardMap[txn.cardId].totalSpend+=txn.amount||0;
});
var monthlyTrends=[];
angular.forEach(monthlyMap,function(val){
monthlyTrends.push(val);
});
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
var cardWiseSpending=[];
angular.forEach(cardMap,function(val){
cardWiseSpending.push(val);
});
deferred.resolve({monthlyTrends:monthlyTrends,cardWiseSpending:cardWiseSpending});
return deferred.promise;
};
}]);
})();