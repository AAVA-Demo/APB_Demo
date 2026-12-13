(function(){
'use strict';
angular.module('creditCardApp').service('CardSpendAnalysisService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
var vm=this;
vm.cachedAnalysis={};
vm.getCardSpendAnalysis=function(cardId,userId){
var deferred=$q.defer();
if(vm.cachedAnalysis[cardId]){
deferred.resolve(vm.cachedAnalysis[cardId]);
return deferred.promise;
}
TransactionDataFactory.fetchTransactions(userId,{cardId:cardId,months:3}).then(function(transactions){
var analysis=vm.analyzeTransactions(transactions,cardId);
vm.cachedAnalysis[cardId]=analysis;
deferred.resolve(analysis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.analyzeTransactions=function(transactions,cardId){
var totalSpend=0;
var transactionCount=transactions.length;
var categoryBreakdown={};
angular.forEach(transactions,function(txn){
totalSpend+=txn.amount||0;
var cat=txn.category||'Miscellaneous';
if(!categoryBreakdown[cat]){
categoryBreakdown[cat]=0;
}
categoryBreakdown[cat]+=txn.amount||0;
});
return{cardId:cardId,totalSpend:totalSpend,transactionCount:transactionCount,categoryBreakdown:categoryBreakdown};
};
}]);
})();