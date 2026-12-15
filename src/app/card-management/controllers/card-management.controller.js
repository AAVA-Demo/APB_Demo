(function(){
'use strict';
angular.module('app.cardManagement').controller('CardManagementController',['$scope','$routeParams','CreditCardService','UserProfileService','SpendAnalysisFactory',function($scope,$routeParams,CreditCardService,UserProfileService,SpendAnalysisFactory){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.cardTransactions=[];
vm.spendSummary=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
if($routeParams.cardId){
vm.loadCardDetail($routeParams.cardId);
}else{
vm.loadCards();
}
};
vm.loadCards=function(){
UserProfileService.getUserId().then(function(userId){
CreditCardService.getCards(userId).then(function(cards){
vm.cards=cards;
vm.spendSummaries=SpendAnalysisFactory.analyzeSpendByCard(cards);
vm.loading=false;
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
},function(error){
vm.error='Failed to get user profile';
vm.loading=false;
});
};
vm.loadCardDetail=function(cardId){
CreditCardService.getCards('user123').then(function(cards){
vm.selectedCard=cards.find(function(c){return c.cardId===cardId;});
if(vm.selectedCard){
CreditCardService.getTransactions(cardId).then(function(transactions){
vm.cardTransactions=transactions;
vm.spendSummary=SpendAnalysisFactory.analyzeCardSpend(vm.selectedCard,transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}else{
vm.error='Card not found';
vm.loading=false;
}
},function(error){
vm.error='Failed to load card details';
vm.loading=false;
});
};
vm.init();
}]);
})();