(function(){
'use strict';
angular.module('creditCardApp').service('analyticsService',['transactionCategorizationFactory','$q',function(transactionCategorizationFactory,$q){
const self=this;
self.getCategorySpending=function(userId,period){
const deferred=$q.defer();
transactionCategorizationFactory.getTransactions(userId,period).then(function(transactions){
const categoryMap={};
let totalSpending=0;
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={categoryName:cat,totalSpent:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalSpent+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpending+=txn.amount;
});
const categories=Object.values(categoryMap);
categories.forEach(function(c){
c.percentage=totalSpending>0?(c.totalSpent/totalSpending*100):0;
});
deferred.resolve({userId:userId,period:period,categories:categories,totalSpending:totalSpending});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();