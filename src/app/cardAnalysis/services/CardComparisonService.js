(function(){
'use strict';
angular.module('creditCardApp.cardAnalysis').service('CardComparisonService',CardComparisonService);
CardComparisonService.$inject=['CardAPIFactory','TransactionAPIFactory','$q'];
function CardComparisonService(CardAPIFactory,TransactionAPIFactory,$q){
var vm=this;
vm.compareCards=compareCards;
function compareCards(cardIds){
var deferred=$q.defer();
var promises=cardIds.map(function(id){
return $q.all({card:CardAPIFactory.getCardDetails(id),transactions:TransactionAPIFactory.getTransactionsByCard(id)});
});
$q.all(promises).then(function(results){
var cards=[];
var spendComparison=[];
results.forEach(function(result){
if(result.card){
cards.push(result.card);
var totalSpend=result.transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
spendComparison.push({cardId:result.card.cardId,cardNumber:result.card.cardNumber,totalSpend:totalSpend,transactionCount:result.transactions.length});
}
});
deferred.resolve({cards:cards,spendComparison:spendComparison});
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
}
})();