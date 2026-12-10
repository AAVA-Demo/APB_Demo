(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardComparisonController',['$scope','CardManagementService','TransactionService',function($scope,CardManagementService,TransactionService){
var vm=this;
vm.cards=[];
vm.comparisonData=[];
vm.loading=true;
vm.error=null;
function init(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
var promises=cards.map(function(card){
return TransactionService.getCardSpending(card.cardId).then(function(spending){
return{cardId:card.cardId,cardNumber:card.cardNumber,cardType:card.cardType,monthlySpend:spending.monthlySpend||0,transactionCount:spending.transactionCount||0,creditLimit:card.creditLimit,utilization:((spending.monthlySpend||0)/card.creditLimit*100).toFixed(2)};
});
});
return Promise.all(promises);
}).then(function(data){
vm.comparisonData=data;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load comparison data.';
vm.loading=false;
});
}
init();
}]);
})();