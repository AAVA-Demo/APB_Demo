(function(){
'use strict';
angular.module('creditCardApp').controller('CardDetailController',['CardManagementService','TransactionService','$routeParams',function(CardManagementService,TransactionService,$routeParams){
var vm=this;vm.card=null;vm.transactions=[];vm.loading=true;vm.error=null;var cardId=$routeParams.cardId;
CardManagementService.getCardDetails(cardId).then(function(card){vm.card=card;return TransactionService.fetchCardTransactions(cardId);}).then(function(transactions){vm.transactions=transactions;var categoryMap={};transactions.forEach(function(txn){if(!categoryMap[txn.category]){categoryMap[txn.category]=0;}
categoryMap[txn.category]+=txn.amount;});
vm.categoryBreakdown=Object.keys(categoryMap).map(function(cat){return{category:cat,amount:categoryMap[cat]};});vm.loading=false;}).catch(function(err){vm.error='Failed to load card details';vm.loading=false;});
}]);
})();