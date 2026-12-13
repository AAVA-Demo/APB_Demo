(function(){
'use strict';
angular.module('cardTrackingModule').service('SpendAnalysisService',['TransactionServiceFactory','$q',function(TransactionServiceFactory,$q){
const self=this;
self.analyzeCardSpend=function(cardId){
return TransactionServiceFactory.getTransactionsByCard(cardId).then(function(transactions){
let monthlySpend=0;
const categoryBreakdown={};
transactions.forEach(function(t){
monthlySpend+=t.amount;
if(!categoryBreakdown[t.category]){
categoryBreakdown[t.category]=0;
}
categoryBreakdown[t.category]+=t.amount;
});
const breakdown=Object.keys(categoryBreakdown).map(function(cat){
return{category:cat,amount:categoryBreakdown[cat]};
});
return{cardId:cardId,monthlySpend:monthlySpend,categoryBreakdown:breakdown,transactionCount:transactions.length};
});
};
}]);
})();