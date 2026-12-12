(function(){
'use strict';
angular.module('creditCardApp').controller('MultiCardController',['$scope','$q','CreditCardFactory','TransactionHistoryService','CardComparisonService',function($scope,$q,CreditCardFactory,TransactionHistoryService,CardComparisonService){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.comparison=null;
vm.loading=true;
vm.loadCards=function(){
vm.loading=true;
CreditCardFactory.fetchAllCards().then(function(data){
vm.cards=data;
vm.loading=false;
},function(error){
vm.loading=false;
});
};
vm.toggleCardSelection=function(card){
var idx=vm.selectedCards.indexOf(card);
if(idx>-1){
vm.selectedCards.splice(idx,1);
}else{
vm.selectedCards.push(card);
}
};
vm.compareCards=function(){
if(vm.selectedCards.length<2){
alert('Please select at least 2 cards to compare.');
return;
}
var promises=vm.selectedCards.map(function(card){
return TransactionHistoryService.getMonthlyTrends(card.cardId);
});
$q.all(promises).then(function(trendsArray){
vm.comparison=CardComparisonService.compareCards(vm.selectedCards,trendsArray);
});
};
vm.loadCards();
}]);
})();