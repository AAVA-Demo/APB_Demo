(function(){
'use strict';
angular.module('app.categoryAnalysis').service('TransactionCategorizationService',['$q','TransactionDataFactory','CategorizationEngineService',function($q,TransactionDataFactory,CategorizationEngineService){
const self=this;
self.getCategorizedSpending=function(filters){
const deferred=$q.defer();
TransactionDataFactory.fetchTransactions().then(function(transactions){
let filtered=transactions;
if(filters){
if(filters.cardId){
filtered=filtered.filter(function(t){return t.cardId===filters.cardId;});
}
if(filters.category){
filtered=filtered.filter(function(t){return t.category===filters.category;});
}
if(filters.startDate){
filtered=filtered.filter(function(t){return t.date>=filters.startDate;});
}
if(filters.endDate){
filtered=filtered.filter(function(t){return t.date<=filters.endDate;});
}
}
const categoryMap={};
const totalSpend=filtered.reduce(function(sum,t){return sum+t.amount;},0);
filtered.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
});
const categorySpend=Object.keys(categoryMap).map(function(k){
const c=categoryMap[k];
c.percentage=totalSpend>0?((c.totalSpend/totalSpend)*100).toFixed(2):0;
return c;
});
deferred.resolve({categorySpend:categorySpend,transactions:filtered});
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();