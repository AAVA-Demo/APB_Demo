(function(){
'use strict';
angular.module('creditCardModule').controller('MultiCardController',['UserProfileService','CreditCardFactory','TransactionService','CardComparisonService','$scope','$q',function(UserProfileService,CreditCardFactory,TransactionService,CardComparisonService,$scope,$q){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.filterText='';
function loadCards(){
vm.loading=true;
vm.error=null;
var userId='user123';
UserProfileService.getUserProfile(userId).then(function(profile){
return $q.all({cards:CreditCardFactory.getCardsByIds(profile.cardIds),summaries:TransactionService.getCardSpendSummaries(profile.cardIds)});
}).then(function(data){
vm.cards=CardComparisonService.calculatePortfolioMetrics(data.cards,data.summaries);
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.clearSelection=function(){
vm.selectedCard=null;
};
vm.getFilteredCards=function(){
if(!vm.filterText){return vm.cards;}
var filter=vm.filterText.toLowerCase();
return vm.cards.filter(function(card){
return card.cardType.toLowerCase().indexOf(filter)!==-1||card.bankName.toLowerCase().indexOf(filter)!==-1||card.cardNumber.indexOf(filter)!==-1;
});
};
loadCards();
}]);
})();