(function(){
'use strict';
angular.module('creditCardApp.cardAnalysis').service('CardAnalysisService',CardAnalysisService);
CardAnalysisService.$inject=['TransactionAPIFactory','CardAPIFactory','$q'];
function CardAnalysisService(TransactionAPIFactory,CardAPIFactory,$q){
var vm=this;
vm.getCardAnalysis=getCardAnalysis;
function getCardAnalysis(cardId){
var deferred=$q.defer();
var cardDetail=null;
CardAPIFactory.getCardDetails(cardId).then(function(card){
cardDetail=card;
return TransactionAPIFactory.getTransactionsByCard(cardId);
}).then(function(transactions){
var summary=aggregateCardSpend(cardId,transactions);
summary.cardDetail=cardDetail;
deferred.resolve(summary);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
function aggregateCardSpend(cardId,transactions){
var totalSpend=0;
var categoryMap={};
transactions.forEach(function(txn){
totalSpend+=txn.amount;
if(!categoryMap[txn.category]){
categoryMap[txn.category]=0;
}
categoryMap[txn.category]+=txn.amount;
});
var topCategory='N/A';
var maxSpend=0;
for(var cat in categoryMap){
if(categoryMap[cat]>maxSpend){
maxSpend=categoryMap[cat];
topCategory=cat;
}
}
return{cardId:cardId,totalSpend:totalSpend,transactionCount:transactions.length,topCategory:topCategory,transactions:transactions};
}
}
})();